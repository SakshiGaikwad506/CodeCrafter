const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace("caseData={selectedCase}", "caseData={selectedCase}\n        evidence={evidenceData}");

fs.writeFileSync('src/components/Dashboard.tsx', code);
