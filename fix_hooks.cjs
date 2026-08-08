const fs = require('fs');

function fixHooks(file, conditionVar) {
  let code = fs.readFileSync(file, 'utf-8');
  
  // Remove the old useEffect entirely
  const oldUseEffect = `
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);
`;
  code = code.replace(oldUseEffect, "");

  // Now, insert the correct useEffect before the early return
  const newUseEffect = `
  useEffect(() => {
    if (${conditionVar}) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [${conditionVar}]);
`;

  const earlyReturn = `if (!${conditionVar}) return null;`;
  code = code.replace(earlyReturn, newUseEffect + "\n  " + earlyReturn);
  
  fs.writeFileSync(file, code);
}

fixHooks('src/components/AddNewCaseModal.tsx', 'isOpen');
fixHooks('src/components/CaseDetailsModal.tsx', 'caseData');
