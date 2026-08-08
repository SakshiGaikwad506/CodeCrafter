const fs = require('fs');

function addTape(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  const tapeHTML = `      <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden" style={{ perspective: '1000px' }}>
        <div 
          className="absolute top-[15%] left-[-10%] w-[120%] h-12 bg-yellow-500 opacity-60 flex items-center shadow-lg mix-blend-overlay"
          style={{ transform: 'rotate(-3deg) translateZ(-50px)', border: '2px solid rgba(0,0,0,0.5)' }}
        >
          <div className="w-full flex justify-around font-black text-black text-xl tracking-[0.3em] whitespace-nowrap overflow-hidden opacity-90">
             <span>POLICE LINE DO NOT CROSS</span>
             <span>POLICE LINE DO NOT CROSS</span>
             <span>POLICE LINE DO NOT CROSS</span>
             <span>POLICE LINE DO NOT CROSS</span>
          </div>
        </div>
      </div>
      <div className="fixed inset-0 bg-black/50 z-0 pointer-events-none" />
      <AnimatedBackground darkMode={darkMode} />`;
      
  code = code.replace('<div className="fixed inset-0 bg-black/50 z-0 pointer-events-none" />\n      <AnimatedBackground darkMode={darkMode} />', tapeHTML);
  
  fs.writeFileSync(file, code);
}

addTape('src/components/Dashboard.tsx');
