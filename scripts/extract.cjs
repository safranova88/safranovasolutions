const fs = require('fs');
const path = require('path');

const base = path.join(__dirname, '..', 'stitch_skyline_homepage_design_system');
const dirs = fs.readdirSync(base).filter(f => fs.statSync(path.join(base, f)).isDirectory());
const catalog = {};

if (!fs.existsSync(path.join(__dirname, '..', 'src', 'data'))) {
  fs.mkdirSync(path.join(__dirname, '..', 'src', 'data'), { recursive: true });
}

dirs.forEach(d => {
  const codePath = path.join(base, d, 'code.html');
  if (fs.existsSync(codePath)) {
    const content = fs.readFileSync(codePath, 'utf8');
    const regex = /https:\/\/lh3\.googleusercontent\.com\/aida-public\/[a-zA-Z0-9_\-]+/g;
    const matches = content.match(regex) || [];
    catalog[d] = [...new Set(matches)];
  }
});

fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'imageCatalog.json'), JSON.stringify(catalog, null, 2));
console.log('Saved imageCatalog.json with keys:', Object.keys(catalog).length);
