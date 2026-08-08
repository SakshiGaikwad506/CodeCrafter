const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(/<div className="bg-\[#111216\]">\s*<PartnersSection \/>\s*<\/div>/g, '');
code = code.replace(/import { PartnersSection } from '\.\/components\/PartnersSection';/g, '');
fs.writeFileSync('src/App.tsx', code);
