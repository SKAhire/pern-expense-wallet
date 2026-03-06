import { prisma } from "../src/lib/prisma";

async function main() {
  const departments = [
    { name: "Sales", users: ["Alice", "Bob", "Charlie"] },
    { name: "Marketing", users: ["David", "Eva", "Frank"] },
    { name: "HR", users: ["Grace", "Henry", "Ivy"] },
    { name: "Engineering", users: ["Jack", "Kate", "Leo"] },
  ];

  for (const dep of departments) {
    const bu = await prisma.businessUnit.create({
      data: { name: dep.name },
    });

    await prisma.wallet.create({
      data: {
        buId: bu.id,
        balance: 50000,
      },
    });

    for (const user of dep.users) {
      await prisma.user.create({
        data: {
          name: user,
          buId: bu.id,
        },
      });
    }
  }
}

main();
