// const { PrismaClient } = require("../generated/prisma");
// const { PrismaPg } = require("@prisma/adapter-pg");
// const { Pool } = require("pg");

// const { config } = require(".");

// const globalForPrisma = global;

// // 

// // defineDmmfProperty;kdkld

// // const connectionString = process.env.DATABASE_URL;

// // const pool = new Pool({
// //   connectionString,
// // });

// // const adapter = new PrismaPg(pool);

// /**
//  * @type {import('../generated/prisma').PrismaClient}
//  */
// const prisma =
//   globalForPrisma.prisma ??
//   new PrismaClient({
//     adapter,
//   });

// if (config.NODE_ENV !== "production") {
//   globalForPrisma.prisma = prisma;
// }

// module.exports = prisma;