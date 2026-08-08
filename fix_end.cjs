const fs = require('fs');

function fixEnd(file) {
  let code = fs.readFileSync(file, 'utf-8');
  if (!code.endsWith("};")) {
    code += "\n};\n";
    fs.writeFileSync(file, code);
  }
}

fixEnd('src/components/AddNewCaseModal.tsx');
fixEnd('src/components/CaseDetailsModal.tsx');
