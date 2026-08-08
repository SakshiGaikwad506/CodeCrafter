const fs = require('fs');

function fixZIndex(file) {
  let code = fs.readFileSync(file, 'utf-8');
  code = code.replace(/className="fixed inset-0 z-\[\d+\]/g, 'className="fixed inset-0" style={{ zIndex: 9999 }}');
  fs.writeFileSync(file, code);
}

fixZIndex('src/components/AddNewCaseModal.tsx');
fixZIndex('src/components/CaseDetailsModal.tsx');
