const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.next' && file !== '.git') {
        walkSync(filePath, filelist);
      }
    } else {
      if (filePath.endsWith('.js') || filePath.endsWith('.css')) {
        filelist.push(filePath);
      }
    }
  });
  return filelist;
};

const files = walkSync(path.join(__dirname, 'app'));

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;

  if (content.includes('var(--font-playfair)')) {
    content = content.replace(/var\(--font-playfair\)/g, 'var(--font-fraunces)');
    changed = true;
  }
  
  if (content.includes('Playfair Display')) {
    content = content.replace(/'Playfair Display'/g, "'Fraunces'");
    content = content.replace(/"Playfair Display"/g, '"Fraunces"');
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(file, content);
    console.log(`Updated ${file}`);
  }
});
