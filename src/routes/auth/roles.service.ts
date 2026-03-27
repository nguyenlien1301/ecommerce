import { Injectable } from '@nestjs/common';
import { RoleName } from 'src/shared/constants/role.constant';
import { PrismaService } from 'src/shared/services/prisma.service';

@Injectable()
export class RolesService {
  private clientRoleId: number | null = null;
  constructor(private readonly prismaService: PrismaService) {}
  // Đoạn bên đây chỉ chạy 1 lần duy nhất những lần sau nó sẽ nhảy vào if và nó sẽ lấy ra
  async getClientRoleId() {
    // Nếu đã có client role id rồi thì return nó về lun
    if (this.clientRoleId) {
      return this.clientRoleId;
    }
    // Nếu chưa có thì query và tìm
    const role = await this.prismaService.role.findUniqueOrThrow({
      where: {
        name: RoleName.Client,
      },
    });
    this.clientRoleId = role.id;
    return role.id;
  }
}
