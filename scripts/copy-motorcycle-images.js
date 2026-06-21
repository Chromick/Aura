const fs = require('fs');
const path = require('path');

const assetsDir = path.join(
  process.env.USERPROFILE,
  '.cursor/projects/c-Users-bruno-OneDrive-rea-de-Trabalho-Aura/assets'
);
const destDir = path.join(__dirname, '..', 'frontend', 'public', 'catalog', 'motorcycles');

const mapping = [
  ['01-ducati.png', 'Panigale_V4_Lamborghini'],
  ['02-bmw.png', 'HP4_Race'],
  ['03-mv-agusta.png', 'F4_Claudio'],
  ['04-bimota.png', 'Tesi_H2'],
  ['05-norton.png', 'V4SV_Carbon'],
  ['06-confederate.png', 'P120_Fighter'],
  ['07-arch.png', 'Method_143'],
  ['08-honda.png', 'RC213V-S'],
  ['09-kawasaki.png', 'Ninja_H2R_Carbon'],
  ['10-triumph.png', 'Rocket_3_GT_Chrome'],
];

fs.mkdirSync(destDir, { recursive: true });
const files = fs.readdirSync(assetsDir);

for (const [destName, needle] of mapping) {
  const source = files.find((file) => file.includes(needle));
  if (!source) {
    console.error(`Não encontrado: ${destName} (${needle})`);
    process.exitCode = 1;
    continue;
  }
  fs.copyFileSync(path.join(assetsDir, source), path.join(destDir, destName));
  console.log(`✓ ${destName}`);
}

console.log('\nConcluído.');
