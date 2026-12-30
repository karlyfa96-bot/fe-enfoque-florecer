const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const destination = path.join(root, 'dist');
const files = ['index.html', 'app.js', 'data.js', 'features.js', 'interactions.js', 'style.css', 'sw.js', 'wallpaper.svg', 'wallpaper-lavanda.png', 'bahamas.png', 'graduacion.png', 'icon.svg', 'manifest.webmanifest', '.nojekyll'];
fs.mkdirSync(destination, {recursive: true});
for (const file of files) fs.copyFileSync(path.join(root, file), path.join(destination, file));
console.log(`App estática preparada en dist: ${files.length} archivos. No se incluyen datos personales ni herramientas de desarrollo.`);
