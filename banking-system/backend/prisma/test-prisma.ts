import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function runTest() {
  console.log("Connectng to MongoDB...");
  try {
    // Create a test user
    const user = await prisma.user.create({
      data: {
        name: "Hemant Test",
        email: `test-${Math.random()}@bms.com`,
        balance: 1000,
      },
    });

    console.log("✅ Connection Successful!");
    console.log("Created User:", user);

    // Fetch the user back
    const foundUser = await prisma.user.findUnique({
      where: { id: user.id },
    });
    console.log("Fetched User from DB:", foundUser);

  } catch (error) {
    console.error("❌ Database connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

runTest();