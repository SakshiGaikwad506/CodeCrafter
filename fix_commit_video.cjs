const fs = require('fs');
let code = fs.readFileSync('src/components/CommitmentsSection.tsx', 'utf-8');
code = code.replace(
  /<source src="\/video.mp4" type="video\/mp4" \/>/,
  '<source src="https://cdn.pixabay.com/video/2021/01/21/62551-504780521_large.mp4" type="video/mp4" />'
);
fs.writeFileSync('src/components/CommitmentsSection.tsx', code);
