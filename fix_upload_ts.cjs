const fs = require('fs');
let code = fs.readFileSync('src/components/AddNewCaseModal.tsx', 'utf-8');

code = code.replace('new Promise<any>((resolve)', 'new Promise<{name: string, type: string, file: File, dataUrl: string}>((resolve)');

fs.writeFileSync('src/components/AddNewCaseModal.tsx', code);
