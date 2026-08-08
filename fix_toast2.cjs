const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace(/setNotificationsEnabled\(!notificationsEnabled\);\s*setShowToast\(true\);\s*setTimeout\(\(\) => setShowToast\(false\), 3000\);/g, 
  "setNotificationsEnabled(!notificationsEnabled);\n    setToastMessage('Settings saved. Global threat response network synced.');\n    setShowToast(true);\n    setTimeout(() => setShowToast(false), 3000);");

fs.writeFileSync('src/components/Dashboard.tsx', code);
