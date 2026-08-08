const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace("const [showToast, setShowToast] = useState(false);", "const [showToast, setShowToast] = useState(false);\n  const [toastMessage, setToastMessage] = useState('Settings updated');");

code = code.replace("Settings saved. Global threat response network synced.", "{toastMessage}");

code = code.replace(/setShowToast\(true\);\s*\/\/ refresh cases/g, 
  "setToastMessage(`Case successfully created – Case #${newId}`);\n          setShowToast(true);\n          setTimeout(() => setShowToast(false), 5000);\n          // refresh cases");

fs.writeFileSync('src/components/Dashboard.tsx', code);
