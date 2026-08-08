import fs from 'fs';
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');
code = code.replace(/center=\{\[40\.7128,\s*-74\.0060\]\}/, 'center={[18.5204, 73.8567]}');
fs.writeFileSync('src/components/Dashboard.tsx', code);
