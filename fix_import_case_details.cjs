const fs = require('fs');

let code = fs.readFileSync('src/components/CaseDetailsModal.tsx', 'utf-8');

// If we replaced "import React from 'react';" with "import React, { useEffect } from 'react';" it might have failed if it was already imported with something else or if there were multiple imports.
if (!code.includes("useEffect } from 'react'")) {
  code = code.replace("import React from 'react';", "import React, { useEffect } from 'react';");
}

fs.writeFileSync('src/components/CaseDetailsModal.tsx', code);
