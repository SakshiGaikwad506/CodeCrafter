const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

const regex = /\{\s*\[\s*\{\s*time: '10:24 AM'[\s\S]*?\s*\]\.map/m;
code = code.replace(regex, '{recentUpdates.map');

fs.writeFileSync('src/components/Dashboard.tsx', code);
