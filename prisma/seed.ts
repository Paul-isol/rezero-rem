import { prisma } from "../src/lib/prisma";

interface SeedUser {
  email: string;
  name: string;
  password: string;
  contacts: Array<{
    email: string;
    firstname: string;
    lastname: string;
    phone?: string;
    address?: string;
  }>;
}

const seedUsers: SeedUser[] = [
  {
    email: "alice@example.com",
    name: "Alice Johnson",
    password: "password123",
    contacts: [
      {
        email: "rem@example.com",
        firstname: "Rem",
        lastname: "Natsuki",
        phone: "+1-555-0101",
        address: "123 Roswaal Manor, Lugunica",
      },
      {
        email: "emilia@example.com",
        firstname: "Emilia",
        lastname: "Silver",
        phone: "+1-555-0102",
        address: "456 Elior Forest Way",
      },
    ],
  },
  {
    email: "bob@example.com",
    name: "Bob Smith",
    password: "password456",
    contacts: [
      {
        email: "subaru@example.com",
        firstname: "Subaru",
        lastname: "Natsuki",
        phone: "+1-555-0103",
        address: "789 Capital Ave",
      },
    ],
  },
];

async function main(): Promise<void> {
  for (const userData of seedUsers) {
    const user = await prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        email: userData.email,
        name: userData.name,
        password: userData.password,
      },
    });

    const existingContacts = await prisma.contact.count({
      where: { userId: user.id },
    });

    if (existingContacts === 0) {
      await prisma.contact.createMany({
        data: userData.contacts.map((contact) => ({
          ...contact,
          userId: user.id,
        })),
      });
    }
  }

  const totalUsers = await prisma.user.count();
  const totalContacts = await prisma.contact.count();
  console.log(`Seed complete: ${totalUsers} users, ${totalContacts} contacts.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Seed failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  });
