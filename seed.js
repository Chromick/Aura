require('dotenv').config();
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const { PrismaClient } = require('@prisma/client');
const Car = require('./src/models/Car');
const Motorcycle = require('./src/models/Motorcycle');
const ClothingBrand = require('./src/models/ClothingBrand');

const prisma = new PrismaClient();

const localImg = (path) => `/catalog/${path}`;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function connectMongo(maxAttempts = 30) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('✅ MongoDB conectado para seed.');
      return;
    } catch (error) {
      if (attempt === maxAttempts) throw error;
      console.log(`MongoDB indisponível, tentando novamente (${attempt}/${maxAttempts})...`);
      await sleep(2000);
    }
  }
}

async function seedAdmin() {
  const hashedPassword = await bcrypt.hash('admin123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@aura.com' },
    update: {},
    create: {
      name: 'Administrador Aura',
      email: 'admin@aura.com',
      password: hashedPassword,
      role: 'admin',
    },
  });
  console.log('✅ Usuário admin criado com sucesso.');
}

const limitedCars = [
  { brand: 'Bugatti', model: 'Chiron Super Sport 300+ "Édition Aura"', year: 2024, price: 42000000, isArmored: false, edition: '1/3', unitsTotal: 3, imageUrl: localImg('cars/01-bugatti.png'), description: 'Hypercar homologada com acabamento exclusivo AURA. Apenas três unidades no mundo.' },
  { brand: 'Ferrari', model: 'Daytona SP3', year: 2023, price: 12500000, isArmored: false, edition: '1/599', unitsTotal: 599, imageUrl: localImg('cars/02-ferrari.png'), description: 'Icona Series inspirada nos protótipos dos anos 60. Produção global extremamente restrita.' },
  { brand: 'Lamborghini', model: 'Countach LPI 800-4', year: 2024, price: 9800000, isArmored: false, edition: '1/112', unitsTotal: 112, imageUrl: localImg('cars/03-lamborghini.png'), description: 'Releitura futurista com híbrido V12. Série numerada para colecionadores.' },
  { brand: 'McLaren', model: 'Speedtail', year: 2023, price: 11500000, isArmored: false, edition: '1/106', unitsTotal: 106, imageUrl: localImg('cars/04-mclaren.png'), description: 'GT híbrida de três lugares com velocidade máxima acima de 400 km/h.' },
  { brand: 'Pagani', model: 'Huayra R', year: 2024, price: 28000000, isArmored: false, edition: '1/30', unitsTotal: 30, imageUrl: localImg('cars/05-pagani.png'), description: 'Obra de arte mecânica track-only com motor AMG V12 atmosférico.' },
  { brand: 'Rolls-Royce', model: 'Boat Tail', year: 2023, price: 140000000, isArmored: true, edition: '1/3', unitsTotal: 3, imageUrl: localImg('cars/06-rolls-royce.png'), description: 'Coachbuild único com pílula retrátil e champagne cooler integrado.' },
  { brand: 'Porsche', model: '911 GT3 RS Weissach Package', year: 2024, price: 2100000, isArmored: false, edition: '1/25', unitsTotal: 25, imageUrl: localImg('cars/07-porsche.png'), description: 'Lote AURA com fibra de carbono exposta e entrega prioritária.' },
  { brand: 'Aston Martin', model: 'Valkyrie AMR Pro', year: 2024, price: 18000000, isArmored: false, edition: '1/40', unitsTotal: 40, imageUrl: localImg('cars/08-aston-martin.png'), description: 'Aero de F1 aplicada à rua. Unidades reservadas a membros AURA.' },
  { brand: 'Mercedes-AMG', model: 'ONE', year: 2024, price: 14000000, isArmored: false, edition: '1/275', unitsTotal: 275, imageUrl: localImg('cars/09-mercedes-amg.png'), description: 'Powertrain derivado da F1 W06. Hypercar híbrida de raríssima disponibilidade.' },
  { brand: 'Koenigsegg', model: 'Jesko Absolut', year: 2024, price: 32000000, isArmored: false, edition: '1/125', unitsTotal: 125, imageUrl: localImg('cars/10-koenigsegg.png'), description: 'Projeto de recorde de velocidade com aerodinâmica de arrasto mínimo.' },
];

const limitedMotorcycles = [
  { brand: 'Ducati', model: 'Panigale V4 Lamborghini', engineCapacity: 1103, price: 420000, edition: '1/630', unitsTotal: 630, imageUrl: localImg('motorcycles/01-ducati.png'), description: 'Colaboração Ducati x Lamborghini. Livery exclusiva e escapamento Akrapovič.' },
  { brand: 'BMW', model: 'HP4 Race', engineCapacity: 999, price: 385000, edition: '1/750', unitsTotal: 750, imageUrl: localImg('motorcycles/02-bmw.png'), description: 'Chassi carbono e suspensão Öhlins. Produção limitada homologada para pista.' },
  { brand: 'MV Agusta', model: 'F4 Claudio', engineCapacity: 998, price: 295000, edition: '1/100', unitsTotal: 100, imageUrl: localImg('motorcycles/03-mv-agusta.png'), description: 'Homenagem a Claudio Castiglioni. Série numerada com peças billet.' },
  { brand: 'Bimota', model: 'Tesi H2', engineCapacity: 998, price: 520000, edition: '1/50', unitsTotal: 50, imageUrl: localImg('motorcycles/04-bimota.png'), description: 'Hub-center steering com supercharger Kawasaki. Ultra rara.' },
  { brand: 'Norton', model: 'V4SV Carbon', engineCapacity: 1200, price: 265000, edition: '1/200', unitsTotal: 200, imageUrl: localImg('motorcycles/05-norton.png'), description: 'Quadro artesanal britânico com carenagem carbono exposta.' },
  { brand: 'Confederate', model: 'P120 Fighter', engineCapacity: 1967, price: 890000, edition: '1/12', unitsTotal: 12, imageUrl: localImg('motorcycles/06-confederate.png'), description: 'Escultura mecânica americana. Doze exemplares produzidos manualmente.' },
  { brand: 'Arch Motorcycle', model: 'Method 143', engineCapacity: 2343, price: 780000, edition: '1/23', unitsTotal: 23, imageUrl: localImg('motorcycles/07-arch.png'), description: 'Criada por Keanu Reeves. Chassi monocoque de alumínio usinado.' },
  { brand: 'Honda', model: 'RC213V-S', engineCapacity: 999, price: 950000, edition: '1/250', unitsTotal: 250, imageUrl: localImg('motorcycles/08-honda.png'), description: 'Moto de rua derivada da RC213V de MotoGP. Lote reservado AURA.' },
  { brand: 'Kawasaki', model: 'Ninja H2R Carbon', engineCapacity: 998, price: 310000, edition: '1/200', unitsTotal: 200, imageUrl: localImg('motorcycles/09-kawasaki.png'), description: 'Supercharged com carenagem carbono e entrega concierge AURA.' },
  { brand: 'Triumph', model: 'Rocket 3 GT Chrome Edition', engineCapacity: 2458, price: 178000, edition: '1/150', unitsTotal: 150, imageUrl: localImg('motorcycles/10-triumph.png'), description: 'Tricilindro de torque extremo com acabamento cromado espelhado.' },
];

const limitedApparel = [
  { name: 'Hermès Birkin 25 Faubourg', countryOfOrigin: 'França', style: 'Hermès', headDesigner: 'Atelier Hermès', price: 890000, edition: '1/20', unitsTotal: 20, imageUrl: localImg('apparel/01-hermes.png'), description: 'Birkin em pele de crocodilo com fachada miniatura da rue Faubourg Saint-Honoré.' },
  { name: 'Louis Vuitton x Nike Air Force 1', countryOfOrigin: 'França', style: 'Louis Vuitton', headDesigner: 'Virgil Abloh Archive', price: 420000, edition: '1/200', unitsTotal: 200, imageUrl: localImg('apparel/02-louis-vuitton.png'), description: 'Par colaborativo mais cobiçado da história do streetwear de luxo.' },
  { name: 'Gucci x North Face Vault', countryOfOrigin: 'Itália', style: 'Gucci', headDesigner: 'Alessandro Michele Era', price: 185000, edition: '1/50', unitsTotal: 50, imageUrl: localImg('apparel/03-gucci.png'), description: 'Coleção vault completa com certificado de autenticidade AURA.' },
  { name: 'Dior B23 Oblique High-Top', countryOfOrigin: 'França', style: 'Dior', headDesigner: 'Kim Jones', price: 78000, edition: '1/100', unitsTotal: 100, imageUrl: localImg('apparel/04-dior.png'), description: 'Sneaker de canvas oblique com bordado tonal e caixa numbered.' },
  { name: 'Tom Ford Velvet Tuxedo', countryOfOrigin: 'Estados Unidos', style: 'Tom Ford', headDesigner: 'Tom Ford', price: 145000, edition: '1/30', unitsTotal: 30, imageUrl: localImg('apparel/05-tom-ford.png'), description: 'Smoking em veludo italiano com lapela de seda. Alfaiataria sob medida.' },
  { name: 'Brioni "Aura" Cashmere Overcoat', countryOfOrigin: 'Itália', style: 'Brioni', headDesigner: 'Norbert Stumpfl', price: 210000, edition: '1/15', unitsTotal: 15, imageUrl: localImg('apparel/06-brioni.png'), description: 'Casaco dupla face em cashmere puro. Edição co-brand AURA x Brioni.' },
  { name: 'Kiton SU Misura Suit', countryOfOrigin: 'Itália', style: 'Kiton', headDesigner: 'Ciro Paone Atelier', price: 320000, edition: '1/25', unitsTotal: 25, imageUrl: localImg('apparel/07-kiton.png'), description: 'Terno 100% hand-stitched com mais de 50 horas de trabalho artesanal.' },
  { name: 'Zegna Oasi Cashmere Set', countryOfOrigin: 'Itália', style: 'Ermenegildo Zegna', headDesigner: 'Oasi Zegna', price: 95000, edition: '1/40', unitsTotal: 40, imageUrl: localImg('apparel/08-zegna.png'), description: 'Conjunto completo em fibra Oasi regenerativa. Lote numerado.' },
  { name: 'Balenciaga Hourglass Metal', countryOfOrigin: 'França', style: 'Balenciaga', headDesigner: 'Demna', price: 112000, edition: '1/60', unitsTotal: 60, imageUrl: localImg('apparel/09-balenciaga.png'), description: 'Bolsa hourglass em metal polido com corrente de joalheria.' },
  { name: 'Ralph Lauren Purple Label Cape', countryOfOrigin: 'Estados Unidos', style: 'Purple Label', headDesigner: 'Ralph Lauren', price: 168000, edition: '1/12', unitsTotal: 12, imageUrl: localImg('apparel/10-ralph-lauren.png'), description: 'Capa em lã escocesa com forro de seda. Apenas doze peças produzidas.' },
];

async function seedCatalog() {
  await Car.deleteMany({});
  await Motorcycle.deleteMany({});
  await ClothingBrand.deleteMany({});

  await Car.insertMany(limitedCars);
  await Motorcycle.insertMany(limitedMotorcycles);
  await ClothingBrand.insertMany(limitedApparel);

  console.log('✅ Catálogo AURA atualizado: 10 carros, 10 motos e 10 peças limitadas.');
}

async function seed() {
  try {
    await seedAdmin();
    await connectMongo();
    await seedCatalog();
  } catch (error) {
    console.error('Erro ao executar seed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
    await mongoose.disconnect();
  }
}

seed();
