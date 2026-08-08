const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace("id: d.evidenceId, type: d.type, desc: d.desc, date: new Date(d.date).toLocaleDateString()", 
  "id: d.evidenceId, caseId: d.caseId, fileName: d.fileName, type: d.type, desc: d.desc, date: new Date(d.date).toLocaleDateString()");

fs.writeFileSync('src/components/Dashboard.tsx', code);
