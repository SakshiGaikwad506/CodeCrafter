const fs = require('fs');
let code = fs.readFileSync('src/components/AddNewCaseModal.tsx', 'utf-8');

code = code.replace('Array.from(e.target.files).map(file => {', 'Array.from(e.target.files as FileList).map((file: File) => {');

fs.writeFileSync('src/components/AddNewCaseModal.tsx', code);
