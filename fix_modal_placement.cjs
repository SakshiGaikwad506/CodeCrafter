const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

const modalCode = `      <CaseDetailsModal
        caseData={selectedCase}
        evidence={evidenceData}
        onClose={() => setSelectedCase(null)}
        darkMode={darkMode}
      />
      <AddNewCaseModal
        isOpen={showAddCaseModal}
        onClose={() => setShowAddCaseModal(false)}
        onSuccess={(newId) => {
          setShowAddCaseModal(false);
          setToastMessage(\`Case successfully created – Case #\${newId}\`);
          setShowToast(true);
          setTimeout(() => setShowToast(false), 5000);
          // refresh cases
          fetch('/api/cases').then(r => r.json()).then(data => data.length && setCases(data)).catch(console.error);
        }}
        darkMode={darkMode}
      />`;

code = code.replace(modalCode, '');

code = code.replace('<AIAssistant darkMode={darkMode} isOpen={showAIAssistant} onClose={() => setShowAIAssistant(false)} />',
modalCode + '\n      <AIAssistant darkMode={darkMode} isOpen={showAIAssistant} onClose={() => setShowAIAssistant(false)} />');

fs.writeFileSync('src/components/Dashboard.tsx', code);
