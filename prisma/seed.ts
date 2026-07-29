import prisma from "../src/config/prisma";
import bcrypt from "bcryptjs";
const users = [
  {
    name: "Admin User",
    email: "admin@test.com",
    password: "admin123",
    role: "ADMIN",
  },
  {
    name: "Sales User",
    email: "sales@test.com",
    password: "sales123",
    role: "SALES",
  },
  {
    name: "Warehouse User",
    email: "warehouse@test.com",
    password: "warehouse123",
    role: "WAREHOUSE",
  },
  {
    name: "Accounts User",
    email: "accounts@test.com",
    password: "accounts123",
    role: "ACCOUNTS",
  },
];

async function main() {
  for (const user of users) {
    const hashedPassword = await bcrypt.hash(user.password, 10);

    await prisma.user.create({
      data: {
        name: user.name,
        email: user.email,
        password: hashedPassword,
        role: user.role as any,
      },
    });
  }

  console.log("Users created successfully");
}

main()
  .catch((error) => {
    console.error(error);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });