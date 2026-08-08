const fs = require('fs');

function fixSyntax(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  // replace "createPortal( (" with "createPortal("
  code = code.replace("createPortal( (", "createPortal(");
  // wait, earlier I wrote createPortal(\n + "    <div..."
  
  // Actually, I can just replace "return typeof document !== 'undefined' ? createPortal(\n" with "return typeof document !== 'undefined' ? createPortal("
  code = code.replace("return typeof document !== 'undefined' ? createPortal(\n", "return typeof document !== 'undefined' ? createPortal(");
  code = code.replace("return typeof document !== 'undefined' ? createPortal( (", "return typeof document !== 'undefined' ? createPortal(");
  
  // replace "  ,\n  document.body) : null;" with "  , document.body) : null;"
  // wait, the original was "</div>\n  );\n};" which I changed to "</div>\n    </div>\n  ,\n  document.body) : null;"
  // Let's just fix it by matching the exact end.
  const regex = /<\/(div|motion\.div)>\s*,\s*document\.body\)\s*:\s*null;/;
  code = code.replace(regex, (match, tag) => {
    return `</${tag}>, document.body) : null;`;
  });
  
  fs.writeFileSync(file, code);
}

fixSyntax('src/components/CaseDetailsModal.tsx');
fixSyntax('src/components/AddNewCaseModal.tsx');
