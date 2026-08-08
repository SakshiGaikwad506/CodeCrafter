const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace(/const suspects = \[/g, 'const initialSuspects = [');
code = code.replace(/const casesData = \[/g, 'const initialCasesData = [');
code = code.replace(/const mapLocations = \[/g, 'const initialMapLocations = [');

code = code.replace(/useState<any\[\]>\(suspects\)/g, 'useState<any[]>(initialSuspects)');
code = code.replace(/useState<any\[\]>\(casesData\)/g, 'useState<any[]>(initialCasesData)');
code = code.replace(/useState<any\[\]>\(mapLocations\)/g, 'useState<any[]>(initialMapLocations)');

fs.writeFileSync('src/components/Dashboard.tsx', code);
