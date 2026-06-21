const fs = require('fs');
const path = require('path');

const assetsDir = path.join(
  process.env.USERPROFILE,
  '.cursor/projects/c-Users-bruno-OneDrive-rea-de-Trabalho-Aura/assets'
);
const destDir = path.join(__dirname, '..', 'frontend', 'public', 'catalog', 'apparel');

const mapping = [
  ['01-hermes.png', 'Herm_s_Birkin_25_Faubourg'],
  ['02-louis-vuitton.png', 'Louis-Vuitton-and-Nike'],
  ['03-gucci.png', 'Gucci_x_North_Face_Vault'],
  ['04-dior.png', 'Dior_B23_Oblique'],
  ['05-tom-ford.png', 'Tom_Ford_Velvet_Tuxedo'],
  ['06-brioni.png', 'Brioni_Aura_Cashmere_Overcoat'],
  ['07-kiton.png', 'Kiton_SU_Misura_Suit'],
  ['08-zegna.png', 'Zegna_Oasi_Cashmere_Set'],
  ['09-balenciaga.png', 'Balenciaga_Hourglass_Metal'],
  ['10-ralph-lauren.png', 'Ralph_Lauren_Purple_Label_Cape'],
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
