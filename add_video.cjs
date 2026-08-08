const fs = require('fs');

function addVideo(file) {
  let code = fs.readFileSync(file, 'utf-8');
  
  const videoHTML = `      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover z-0 opacity-20 pointer-events-none mix-blend-luminosity"
      >
        <source src="https://cdn.pixabay.com/video/2021/01/21/62551-504780521_large.mp4" type="video/mp4" />
      </video>
      <div className="fixed inset-0 bg-black/50 z-0 pointer-events-none" />
      <AnimatedBackground darkMode={darkMode} />`;
      
  code = code.replace("<AnimatedBackground darkMode={darkMode} />", videoHTML);
  
  fs.writeFileSync(file, code);
}

addVideo('src/components/Dashboard.tsx');
