const fs = require('fs');

function revertPortal(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  // Remove import
  code = code.replace("import { createPortal } from 'react-dom';\n", "");
  
  // Remove createPortal wrapper
  code = code.replace("return typeof document !== 'undefined' ? createPortal(\n", "return (\n");
  code = code.replace("return typeof document !== 'undefined' ? createPortal(", "return (\n");
  
  // Remove document.body ending
  code = code.replace(/,\s*document\.body\)\s*:\s*null;/g, ");");
  
  fs.writeFileSync(file, code);
}

revertPortal('src/components/AddNewCaseModal.tsx');
revertPortal('src/components/CaseDetailsModal.tsx');
