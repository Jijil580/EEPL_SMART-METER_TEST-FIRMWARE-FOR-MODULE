import { PrismaClient } from "../src/generated/prisma";

const prisma = new PrismaClient();

async function main() {
  const materialsResult = await prisma.material.createMany({
    data: [
      { name: "Cement", unit: "bag", stock: 50, reorderLevel: 20, sku: "MAT-001" },
      { name: "Sand", unit: "ton", stock: 10, reorderLevel: 5, sku: "MAT-002" },
      { name: "Gravel", unit: "ton", stock: 8, reorderLevel: 4, sku: "MAT-003" },
      { name: "Interlock Block", unit: "pcs", stock: 1000, reorderLevel: 200, sku: "MAT-004" },
    ],
  });

  const [supplier] = await Promise.all([
    prisma.supplier.upsert({
      where: { id: 1 },
      update: {},
      create: { name: "Alpha Supplies", email: "alpha@example.com" },
    }),
  ]);

  const [customer] = await Promise.all([
    prisma.customer.upsert({
      where: { id: 1 },
      update: {},
      create: { name: "Beta Builders", email: "beta@example.com" },
    }),
  ]);

  console.log("Seeded materials count:", materialsResult.count);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
