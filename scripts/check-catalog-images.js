const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'frontend', 'public', 'catalog');

const required = [
  'cars/01-bugatti.png',
  'cars/02-ferrari.png',
  'cars/03-lamborghini.png',
  'cars/04-mclaren.png',
  'cars/05-pagani.png',
  'cars/06-rolls-royce.png',
  'cars/07-porsche.png',
  'cars/08-aston-martin.png',
  'cars/09-mercedes-amg.png',
  'cars/10-koenigsegg.png',
  'motorcycles/01-ducati.png',
  'motorcycles/02-bmw.png',
  'motorcycles/03-mv-agusta.png',
  'motorcycles/04-bimota.png',
  'motorcycles/05-norton.png',
  'motorcycles/06-confederate.png',
  'motorcycles/07-arch.png',
  'motorcycles/08-honda.png',
  'motorcycles/09-kawasaki.png',
  'motorcycles/10-triumph.png',
  'apparel/01-hermes.png',
  'apparel/02-louis-vuitton.png',
  'apparel/03-gucci.png',
  'apparel/04-dior.png',
  'apparel/05-tom-ford.png',
  'apparel/06-brioni.png',
  'apparel/07-kiton.png',
  'apparel/08-zegna.png',
  'apparel/09-balenciaga.png',
  'apparel/10-ralph-lauren.png',
];

const missing = required.filter((file) => !fs.existsSync(path.join(root, file)));

console.log('Verificando imagens em frontend/public/catalog/\n');

if (missing.length === 0) {
  console.log(`✅ Todas as ${required.length} imagens estão presentes.`);
  process.exit(0);
}

console.log(`⚠️  Faltam ${missing.length} de ${required.length} imagens:\n`);
missing.forEach((file) => console.log(`   - ${file}`));
console.log('\nConsulte frontend/public/catalog/LEIA-ME.txt para os nomes corretos.');
process.exit(1);
