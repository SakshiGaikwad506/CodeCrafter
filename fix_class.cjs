const fs = require('fs');

function fixClass(file) {
  let code = fs.readFileSync(file, 'utf-8');
  code = code.replace(
    'className="fixed inset-0" style={{ zIndex: 9999 }} flex items-center justify-center p-4"',
    'className="fixed inset-0 flex items-center justify-center p-4" style={{ zIndex: 9999 }}'
  );
  fs.writeFileSync(file, code);
}

fixClass('src/components/AddNewCaseModal.tsx');
fixClass('src/components/CaseDetailsModal.tsx');
