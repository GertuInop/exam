import { prisma } from "./lib/prisma.ts";

async function prismaConnection() {}

export default prismaConnection()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });