const fs = require('fs');

function wrapWithPortal(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  if (!code.includes("import { createPortal }")) {
    code = code.replace("import React, { useState } from 'react';", "import React, { useState } from 'react';\nimport { createPortal } from 'react-dom';");
    code = code.replace("import React from 'react';", "import React from 'react';\nimport { createPortal } from 'react-dom';");
  }
  
  // Wrap return ( ... ) with return createPortal( ... , document.body )
  // The structure is usually return ( ... );
  // So we can replace return ( with return createPortal( (
  // and replace ); at the end with ), document.body);
  
  // Actually, we can just replace 'return (' with 'return createPortal(' and then find the matching close. But it's easier to use a regex or manual replacement.
  const returnIndex = code.indexOf("return (");
  if (returnIndex !== -1) {
    code = code.slice(0, returnIndex) + "return typeof document !== 'undefined' ? createPortal(\n" + code.slice(returnIndex + 6, code.lastIndexOf(');')) + ",\n  document.body\n) : null;";
  }
  
  fs.writeFileSync(file, code);
}

wrapWithPortal('src/components/AddNewCaseModal.tsx');
wrapWithPortal('src/components/CaseDetailsModal.tsx');
