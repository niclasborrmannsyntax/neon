import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaNeon } from "@prisma/adapter-neon";
import { Pool } from "pg";

const isVercel = !!process.env.VERCEL;

const adapter = isVercel
  ? new PrismaNeon({ connectionString: process.env.DATABASE_URL })
  : new PrismaPg(new Pool({ connectionString: process.env.DATABASE_URL }));

const prisma = new PrismaClient({ adapter });

// const isProdEnv = process.env.VERCEL_ENV === "production";

// if (isProdEnv) {
//   console.log("Auto-seed disabled for this environment.");
//   process.exit(0);
// }

// const count = await prisma.author.count();

// if (count > 0) {
//   console.log("Seed already applied. Skipping.");
//   process.exit(0);
// }

async function main() {
  const seedEntries = [
    {
      id: "seed-welcome",
      name: "Neon Bot",
      message:
        "Welcome to the guestbook. This row was created by the seed script.",
    },
    {
      id: "seed-tip",
      name: "Prisma",
      message:
        "Use npm run db:seed anytime to reapply deterministic seed records.",
    },
    {
      id: "seed-hello",
      name: "Niclas",
      message: "Testing database seeding on a feature branch.",
    },
  ];

  for (const entry of seedEntries) {
    await prisma.entry.upsert({
      where: { id: entry.id },
      update: {
        name: entry.name,
        message: entry.message,
      },
      create: entry,
    });
  }

  console.log(`Seeded ${seedEntries.length} entries.`);
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

// TEST
