import { Global, Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { SharedUserRepository } from './repositories/shared-user.repo';
import { EmailService } from './services/email.service';
import { HashingService } from './services/hashing.service';
import { PrismaService } from './services/prisma.service';
import { TokenService } from './services/token.service';

const sharedService = [PrismaService, HashingService, TokenService, EmailService, SharedUserRepository];
const sharedGuard = [];
@Global()
@Module({
  providers: [
    ...sharedService,
    ...sharedGuard,
    // {
    //   provide: APP_GUARD,
    //   useClass: any,
    // },
  ],
  exports: [...sharedService, ...sharedGuard],
  imports: [JwtModule],
})
export class SharedModule {}
