const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

code = code.replace(/<RadarChart cx="50%" cy="50%" outerRadius="70%" data={mockRadarData}>/g, '<RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>');

const radarRegex = /const mockRadarData = \[\s*{ subject: 'Violence', A: 80, fullMark: 100 },\s*{ subject: 'Cyber', A: 40, fullMark: 100 },\s*{ subject: 'Financial', A: 90, fullMark: 100 },\s*{ subject: 'Organized', A: 70, fullMark: 100 },\s*{ subject: 'Narcotics', A: 60, fullMark: 100 },\s*{ subject: 'Smuggling', A: 85, fullMark: 100 },\s*\];/;
code = code.replace(radarRegex, '');

fs.writeFileSync('src/components/Dashboard.tsx', code);
