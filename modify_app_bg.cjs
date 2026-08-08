const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

const bgVideoCode = `
      {activeTab === 'home' && (
        <div className="fixed inset-0 w-full h-full z-0 overflow-hidden pointer-events-none">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute inset-0 w-full h-full object-cover opacity-30"
          >
            {/* Using a placeholder for the uploaded video */}
            <source src="https://cdn.pixabay.com/video/2021/01/21/62551-504780521_large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[#0b0c10]/80 mix-blend-multiply" />
        </div>
      )}
      <div className="relative z-10 flex flex-col min-h-screen">
`;

code = code.replace(
  /{[\s\S]*?\/\* Header Bar \*\//,
  `{/* Header Bar */`
);

code = code.replace(
  /<div className="min-h-screen bg-\[#0b0c10\] text-neutral-100 flex flex-col font-sans-body selection:bg-red-600 selection:text-white">/,
  `<div className="min-h-screen bg-[#0b0c10] text-neutral-100 flex flex-col font-sans-body selection:bg-red-600 selection:text-white relative">
${bgVideoCode}`
);

code = code.replace(
  /<\/div>\s*<\/div>\s*\);\s*}\s*$/m,
  `    </div>\n    </div>\n  );\n}`
);

fs.writeFileSync('src/App.tsx', code);
