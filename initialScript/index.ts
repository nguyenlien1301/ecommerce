import { error } from 'console';
import envConfig from 'src/shared/config';
import { RoleName } from 'src/shared/constants/role.constant';
import { HashingService } from 'src/shared/services/hashing.service';
import { PrismaService } from 'src/shared/services/prisma.service';

// Tạo dữ liệu mặc định ban đầu cho database
const prisma = new PrismaService();
const hashingService = new HashingService();
const main = async () => {
  const roleCount = await prisma.role.count();
  if (roleCount > 0) {
    throw new Error('Roles already exit');
  }
  const roles = await prisma.role.createMany({
    data: [
      {
        name: RoleName.Admin,
        description: `${RoleName.Admin} Role`,
      },
      {
        name: RoleName.Client,
        description: `${RoleName.Client} Role`,
      },
      {
        name: RoleName.Seller,
        description: `${RoleName.Seller} Role`,
      },
    ],
  });

  const adminRole = await prisma.role.findFirstOrThrow({
    where: {
      name: RoleName.Admin,
    },
  });

  const hashedPassword = await hashingService.has(envConfig.ADMIN_PASSWORD);
  const adminUsers = await prisma.user.create({
    data: {
      email: envConfig.ADMIN_EMAIL,
      name: envConfig.ADMIN_NAME,
      password: hashedPassword,
      phoneNumber: envConfig.ADMIN_PHONE_NUMBER,
      roleId: adminRole.id,
    },
  });

  return {
    createdRoleCount: roles.count,
    adminUsers,
  };
};

main()
  .then(({ createdRoleCount, adminUsers }) => {
    console.log(`Create ${createdRoleCount} Role`);
    console.log(`Create admin user ${adminUsers.email} email`);
  })
  .catch(error);
