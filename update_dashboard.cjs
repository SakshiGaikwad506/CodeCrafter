const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace("const [showAIAssistant, setShowAIAssistant] = useState(false);", `const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [showAddCaseModal, setShowAddCaseModal] = useState(false);`);

code = code.replace("Open New Case", "+ Add New Case");
code = code.replace('<button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors">', 
  '<button onClick={() => setShowAddCaseModal(true)} className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md font-medium text-sm transition-colors">');

code = code.replace("</AnimatePresence>", `</AnimatePresence>
      <AddNewCaseModal
        isOpen={showAddCaseModal}
        onClose={() => setShowAddCaseModal(false)}
        onSuccess={(newId) => {
          setShowAddCaseModal(false);
          setShowToast(true);
          // refresh cases
          fetch('/api/cases').then(r => r.json()).then(data => data.length && setCases(data)).catch(console.error);
        }}
        darkMode={darkMode}
      />`);

fs.writeFileSync('src/components/Dashboard.tsx', code);
