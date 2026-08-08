const fs = require('fs');

let code = fs.readFileSync('src/components/HeroSection.tsx', 'utf-8');
const replacement = `      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-1000"
        >
          {/* Using a placeholder for the uploaded video */}
          <source src="/video.mp4" type="video/mp4" />
        </video>
        {/* Layered Gradient Overlays for High Contrast Text Readability & Mood */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0c10] via-[#0b0c10]/85 to-transparent sm:w-4/5 md:w-3/4" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-transparent to-[#0b0c10]/60" />
        <div className="absolute inset-0 bg-[#090a0d]/40 mix-blend-multiply" />
      </div>`;

code = code.replace(/\{\/\* High Quality Atmospheric Noir Detective Desk Background Image[\s\S]*?mix-blend-multiply" \/>\s*<\/div>/, replacement);

fs.writeFileSync('src/components/HeroSection.tsx', code);
