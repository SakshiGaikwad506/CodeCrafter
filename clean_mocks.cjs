const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace(/const initialSuspects = \[[\s\S]*?\];/g, '');
code = code.replace(/const initialCasesData = \[[\s\S]*?\];/g, '');
code = code.replace(/const initialMapLocations = \[[\s\S]*?\];/g, '');

fs.writeFileSync('src/components/Dashboard.tsx', code);
