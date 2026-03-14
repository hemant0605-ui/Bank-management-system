import { prisma } from './lib/prisma.js';

async function runTest() {
  console.log("Connecting to MongoDB...");
  try {
    const user = await prisma.user.create({
      data: {
        name: "Hemant Test",
        email: 'test-' + Math.random() + '@bms.com',
        balance: 1000,
      },
    });

    console.log("✅ Connection Successful!");
    console.log("Created User:", user);
  } catch (error) {
    console.error("❌ Database connection failed:", error);
  } finally {
    await prisma.$disconnect();
  }
}

runTest();
