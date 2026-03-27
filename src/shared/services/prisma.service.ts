// import { Injectable } from '@nestjs/common';
// import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
// import 'dotenv/config';
// import { PrismaClient } from 'src/generated/prisma/client';

// @Injectable()
// export class PrismaService extends PrismaClient {
//   constructor() {
//     const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
//     super({ adapter });
//   }
// }

import { Injectable } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';

import { PrismaClient } from 'src/generated/prisma/client';
import envConfig from 'src/shared/config';

@Injectable()
export class PrismaService extends PrismaClient {
  constructor() {
    const adapter = new PrismaPg({
      connectionString: envConfig.DATABASE_URL,
    });
    super({ adapter, log: ['info'] });
  }
}
