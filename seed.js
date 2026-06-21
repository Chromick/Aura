const bcrypt = require('bcryptjs');
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function seed() {
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await prisma.user.upsert({
      where: { email: 'admin@aura.com' },
      update: {},
      create: {
        name: 'Administrador Aura',
        email: 'admin@aura.com',
        password: hashedPassword,
        role: 'admin'
      }
    });
    console.log('✅ Usuário admin criado com sucesso.');
  } catch (error) {
    console.error('Erro ao criar usuário admin:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
