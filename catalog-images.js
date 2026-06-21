/**
 * Mapa central das imagens do catálogo.
 * O usuário coloca os arquivos em frontend/public/catalog/ conforme LEIA-ME.txt
 */
const localImg = (path) => `/catalog/${path}`;

module.exports = {
  cars: [
    { file: 'cars/01-bugatti.jpg', product: 'Bugatti Chiron Super Sport 300+' },
    { file: 'cars/02-ferrari.jpg', product: 'Ferrari Daytona SP3' },
    { file: 'cars/03-lamborghini.jpg', product: 'Lamborghini Countach LPI 800-4' },
    { file: 'cars/04-mclaren.jpg', product: 'McLaren Speedtail' },
    { file: 'cars/05-pagani.jpg', product: 'Pagani Huayra R' },
    { file: 'cars/06-rolls-royce.jpg', product: 'Rolls-Royce Boat Tail' },
    { file: 'cars/07-porsche.jpg', product: 'Porsche 911 GT3 RS Weissach' },
    { file: 'cars/08-aston-martin.jpg', product: 'Aston Martin Valkyrie AMR Pro' },
    { file: 'cars/09-mercedes-amg.jpg', product: 'Mercedes-AMG ONE' },
    { file: 'cars/10-koenigsegg.jpg', product: 'Koenigsegg Jesko Absolut' },
  ],
  motorcycles: [
    { file: 'motorcycles/01-ducati.jpg', product: 'Ducati Panigale V4 Lamborghini' },
    { file: 'motorcycles/02-bmw.jpg', product: 'BMW HP4 Race' },
    { file: 'motorcycles/03-mv-agusta.jpg', product: 'MV Agusta F4 Claudio' },
    { file: 'motorcycles/04-bimota.jpg', product: 'Bimota Tesi H2' },
    { file: 'motorcycles/05-norton.jpg', product: 'Norton V4SV Carbon' },
    { file: 'motorcycles/06-confederate.jpg', product: 'Confederate P120 Fighter' },
    { file: 'motorcycles/07-arch.jpg', product: 'Arch Motorcycle Method 143' },
    { file: 'motorcycles/08-honda.jpg', product: 'Honda RC213V-S' },
    { file: 'motorcycles/09-kawasaki.jpg', product: 'Kawasaki Ninja H2R Carbon' },
    { file: 'motorcycles/10-triumph.jpg', product: 'Triumph Rocket 3 GT Chrome' },
  ],
  apparel: [
    { file: 'apparel/01-hermes.jpg', product: 'Hermès Birkin 25 Faubourg' },
    { file: 'apparel/02-louis-vuitton.jpg', product: 'Louis Vuitton x Nike AF1' },
    { file: 'apparel/03-gucci.jpg', product: 'Gucci x North Face Vault' },
    { file: 'apparel/04-dior.jpg', product: 'Dior B23 Oblique High-Top' },
    { file: 'apparel/05-tom-ford.jpg', product: 'Tom Ford Velvet Tuxedo' },
    { file: 'apparel/06-brioni.jpg', product: 'Brioni Aura Cashmere Overcoat' },
    { file: 'apparel/07-kiton.jpg', product: 'Kiton SU Misura Suit' },
    { file: 'apparel/08-zegna.jpg', product: 'Zegna Oasi Cashmere Set' },
    { file: 'apparel/09-balenciaga.jpg', product: 'Balenciaga Hourglass Metal' },
    { file: 'apparel/10-ralph-lauren.jpg', product: 'Ralph Lauren Purple Label Cape' },
  ],
  localImg,
};
