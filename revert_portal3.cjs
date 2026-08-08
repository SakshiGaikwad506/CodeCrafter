const fs = require('fs');

function revertPortalEnd2(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  code = code.replace(",\n  document.body\n) : null;", ");");
  
  fs.writeFileSync(file, code);
}

revertPortalEnd2('src/components/AddNewCaseModal.tsx');
revertPortalEnd2('src/components/CaseDetailsModal.tsx');
