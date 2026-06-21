const fs = require('fs');
const path = require('path');

const assetsDir = path.join(
  process.env.USERPROFILE,
  '.cursor/projects/c-Users-bruno-OneDrive-rea-de-Trabalho-Aura/assets'
);
const destDir = path.join(__dirname, '..', 'frontend', 'public', 'catalog', 'cars');

const mapping = [
  ['01-bugatti.png', 'bugatti-chiron'],
  ['02-ferrari.png', 'Ferrari-Daytona'],
  ['03-lamborghini.png', 'lamborghini-countach'],
  ['04-mclaren.png', 'mclaren-speedtail'],
  ['05-pagani.png', 'FFS-Oliver'],
  ['06-rolls-royce.png', 'rolls-royce'],
  ['07-porsche.png', 'Porsche-GT3RS'],
  ['08-aston-martin.png', 'Valkyrie_AMR'],
  ['09-mercedes-amg.png', 'Mercedes-AMG'],
  ['10-koenigsegg.png', 'Jesko_Absolut'],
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
