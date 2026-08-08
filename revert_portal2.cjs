const fs = require('fs');

function revertPortalEnd(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  const endStr1 = ",\n  document.body) : null;";
  const endStr2 = ", document.body) : null;";
  const endStr3 = ",\r\n  document.body) : null;";
  
  code = code.replace(endStr1, ");");
  code = code.replace(endStr2, ");");
  code = code.replace(endStr3, ");");
  
  // Also check if any commas are left
  const regex = /,\s*document\.body\)\s*:\s*null;/g;
  code = code.replace(regex, ");");
  
  fs.writeFileSync(file, code);
}

revertPortalEnd('src/components/AddNewCaseModal.tsx');
revertPortalEnd('src/components/CaseDetailsModal.tsx');
