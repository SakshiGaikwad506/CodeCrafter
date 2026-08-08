const fs = require('fs');

function addScrollLock(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  if (!code.includes("document.body.style.overflow = 'hidden'")) {
    const importRegex = /import React,?\s*\{([^}]+)\}\s*from\s*'react';/;
    code = code.replace(importRegex, (match, hooks) => {
      if (!hooks.includes("useEffect")) {
        return `import React, { ${hooks}, useEffect } from 'react';`;
      }
      return match;
    });
    
    // Add useEffect after the early return
    // e.g. "if (!isOpen) return null;" for AddNewCaseModal
    // or "if (!caseData) return null;" for CaseDetailsModal
    
    const useEffectCode = `
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);
`;
    if (file.includes("AddNewCaseModal")) {
      code = code.replace("if (!isOpen) return null;", "if (!isOpen) return null;\n" + useEffectCode);
    } else {
      code = code.replace("if (!caseData) return null;", "if (!caseData) return null;\n" + useEffectCode);
      // CaseDetailsModal didn't have useState/useEffect originally imported this way
      if (!code.includes("useEffect")) {
        code = code.replace("import React from 'react';", "import React, { useEffect } from 'react';");
      }
    }
  }
  
  fs.writeFileSync(file, code);
}

addScrollLock('src/components/AddNewCaseModal.tsx');
addScrollLock('src/components/CaseDetailsModal.tsx');
