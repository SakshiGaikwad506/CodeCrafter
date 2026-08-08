const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace("import { AddNewCaseModal } from './AddNewCaseModal';", 
  "import { AddNewCaseModal } from './AddNewCaseModal';\nimport { CaseDetailsModal } from './CaseDetailsModal';");

code = code.replace("const [showAddCaseModal, setShowAddCaseModal] = useState(false);", 
  "const [showAddCaseModal, setShowAddCaseModal] = useState(false);\n  const [selectedCase, setSelectedCase] = useState<any>(null);");

code = code.replace(/<div key=\{c.caseId \|\| c.id\} className=\{`\$\{theme.panelBg\} \$\{theme.border\} border rounded-xl p-6 shadow-lg`\}>/g, 
  '<div key={c.caseId || c.id} onClick={() => setSelectedCase(c)} className={`${theme.panelBg} ${theme.border} border rounded-xl p-6 shadow-lg cursor-pointer hover:border-red-500/50 transition-colors`} >');

code = code.replace("</AnimatePresence>", 
  `</AnimatePresence>
      <CaseDetailsModal
        caseData={selectedCase}
        onClose={() => setSelectedCase(null)}
        darkMode={darkMode}
      />`);

fs.writeFileSync('src/components/Dashboard.tsx', code);
