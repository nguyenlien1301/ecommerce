import { HttpException, Injectable, UnauthorizedException, UnprocessableEntityException } from '@nestjs/common';
import { addMilliseconds } from 'date-fns';
import ms from 'ms';
import envConfig from 'src/shared/config';
import { TypeOfVerificationCode } from 'src/shared/constants/auth.constant';
import { generateOTP, isNotFoundPrismaError, isUniqueConstraintPrismaError } from 'src/shared/helpers';
import { SharedUserRepository } from 'src/shared/repositories/shared-user.repo';
import { EmailService } from 'src/shared/services/email.service';
import { HashingService } from 'src/shared/services/hashing.service';
import { PrismaService } from 'src/shared/services/prisma.service';
import { TokenService } from 'src/shared/services/token.service';
import { AccessTokenPayloadCreate } from 'src/shared/types/jwt.type';
import { LoginBodyType, RefreshTokenBodyType, RegisterBodyType, SendOTPBodyType } from './auth.model';
import { AuthRepository } from './auth.repo';
import { RolesService } from './roles.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly hashingService: HashingService,
    private readonly authRepository: AuthRepository,
    private readonly prismaService: PrismaService,
    private readonly tokenService: TokenService,
    private readonly rolesService: RolesService,
    private readonly sharedUserRepository: SharedUserRepository,
    private readonly emailService: EmailService,
  ) {}

  async register(body: RegisterBodyType) {
    try {
      const { email, code, name, password, phoneNumber } = body;
      // Tìm xem trong db có không
      const verificationCode = await this.authRepository.findUniqueVerificationCode({
        email,
        code,
        type: TypeOfVerificationCode.REGISTER,
      });
      if (!verificationCode) {
        throw new UnprocessableEntityException({
          path: 'code',
          message: 'Mã OTP không hợp lệ!',
        });
      }
      if (verificationCode.expiresAt < new Date()) {
        throw new UnprocessableEntityException({
          path: 'code',
          message: 'Mã OTP đã hết hạn',
        });
      }
      const clientRoleId = await this.rolesService.getClientRoleId();
      const hashedPassword = await this.hashingService.has(password);
      return await this.authRepository.createUser({
        email,
        name,
        phoneNumber,
        password: hashedPassword,
        roleId: clientRoleId,
      });
    } catch (error) {
      if (isUniqueConstraintPrismaError(error)) {
        throw new UnprocessableEntityException([
          {
            path: 'email',
            message: 'Email đã tồn tại',
          },
        ]);
      }
      throw error;
    }
  }

  async sendOTP(body: SendOTPBodyType) {
    // Tìm xem email đã tồn tại hay chưa
    // Nếu tồn tại rồi thì phải thông báo cho ng dùng email này đã tồn tại
    // Còn email chưa tồn tại thì mới tạo 1 mã OTP và send đến cho ng dùng

    // B1: Kiểm tra email đã tồn tại trong db hay chưa
    const user = await this.sharedUserRepository.findUnique({
      email: body.email,
    });
    if (user) {
      throw new UnprocessableEntityException([
        {
          path: 'email',
          message: 'Email đã tồn tại',
        },
      ]);
    }
    // B2: Tạo mã OTP
    const code = generateOTP();
    const verificationCode = await this.authRepository.createVerificationCode({
      email: body.email,
      code,
      type: body.type,
      expiresAt: addMilliseconds(new Date(), ms(envConfig.OTP_EXPIRES_IN as ms.StringValue)),
    });

    // Gửi mã OTP
    const { error } = await this.emailService.sendOTP({
      email: body.email,
      code: code,
    });
    if (error) {
      throw new UnprocessableEntityException([{ path: 'code', message: 'Gửi mã OTP thất bại' }]);
    }
    return verificationCode;
  }

  async login(body: LoginBodyType & { userAgent: string; ip: string }) {
    try {
      const { email, password } = body;
      const user = await this.authRepository.findUniqueUserIncludeRole({
        email,
      });
      if (!user) {
        throw new UnprocessableEntityException([
          {
            path: 'email',
            message: 'Email đã tồn tại',
          },
        ]);
      }

      const isPasswordMatch = await this.hashingService.compare(password, user.password);
      if (!isPasswordMatch) {
        throw new UnprocessableEntityException({
          field: 'password',
          error: 'Mật khẩu không đúng',
        });
      }

      // Tạo record device mới
      const device = await this.authRepository.createDevice({
        userId: user.id,
        userAgent: body.userAgent,
        ip: body.ip,
      });
      const tokens = await this.generateTokens({
        userId: user.id,
        deviceId: device.id,
        roleId: user.roleId,
        roleName: user.role.name,
      });
      return tokens;
    } catch (error) {
      console.log(error);
    }
  }

  async generateTokens({ userId, deviceId, roleId, roleName }: AccessTokenPayloadCreate) {
    const [accessToken, refreshToken] = await Promise.all([
      this.tokenService.signAccessToken({
        userId,
        deviceId,
        roleId,
        roleName,
      }),
      this.tokenService.signRefreshToken({ userId }),
    ]);
    const decodedRefreshToken = await this.tokenService.verifyRefreshToken(refreshToken);
    await this.authRepository.createRefreshToken({
      token: refreshToken,
      userId,
      expiresAt: new Date(decodedRefreshToken.exp * 1000),
      deviceId,
    });
    return { accessToken, refreshToken };
  }

  async refreshToken({ refreshToken, userAgent, ip }: RefreshTokenBodyType & { userAgent: string; ip: string }) {
    try {
      // 1. Kiểm tra refreshToken có hợp lệ không
      const { userId } = await this.tokenService.verifyRefreshToken(refreshToken);
      // 2. Kiểm tra refreshToken có tồn tại trong database không
      const refreshTokenInDb = await this.authRepository.findUniqueRefreshTokenIncludeUserRole({
        token: refreshToken,
      });
      if (!refreshTokenInDb) {
        // Trường hợp đã refresh token rồi, hãy thông báo cho user biết
        // refresh token của họ đã bị đánh cắp
        throw new UnauthorizedException('Refresh token đã được sử dụng');
      }
      const {
        deviceId,
        user: { roleId, name: roleName },
      } = refreshTokenInDb;
      // 3. Cập nhật device
      const $updateDevice = this.authRepository.updateDevice(deviceId, { ip, userAgent });
      // 4. Xoá token cũ
      const $deleteRefreshToken = this.authRepository.deleteRefreshToken({
        token: refreshToken,
      });
      // 5. Tạo mới accesstoken và refresh token
      const $tokens = this.generateTokens({ userId, deviceId, roleId, roleName });
      const [, , tokens] = await Promise.all([$updateDevice, $deleteRefreshToken, $tokens]);
      return tokens;
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new UnauthorizedException();
    }
  }

  async logout(refreshToken: string) {
    try {
      // 1. Kiểm tra refreshToken có hợp lệ không
      await this.tokenService.verifyRefreshToken(refreshToken);
      // 2. Xóa refreshToken trong database
      await this.prismaService.refreshToken.delete({
        where: {
          token: refreshToken,
        },
      });
      return { message: 'Logout successfully' };
    } catch (error) {
      // Trường hợp đã refresh token rồi, hãy thông báo cho user biết
      // refresh token của họ đã bị đánh cắp
      if (isNotFoundPrismaError(error)) {
        throw new UnauthorizedException('Refresh token has been revoked');
      }
      throw new UnauthorizedException();
    }
  }
}
