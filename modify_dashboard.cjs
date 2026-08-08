const fs = require('fs');
let code = fs.readFileSync('src/components/Dashboard.tsx', 'utf-8');

// Replace state variables insertion
const stateInsertionPoint = `  const [timelineValue, setTimelineValue] = useState(100);`;
const stateVariables = `
  const [timelineValue, setTimelineValue] = useState(100);
  const [suspects, setSuspects] = useState<any[]>(mockSuspects);
  const [casesData, setCases] = useState<any[]>(mockCases);
  const [mapLocations, setMapLocations] = useState<any[]>(mockMapLocations);
  const [evidenceData, setEvidenceData] = useState<any[]>([
    { id: 'EV-102', type: 'Document', date: 'Oct 12, 2025', desc: 'Financial Records - Offshore' },
    { id: 'EV-103', type: 'Media', date: 'Oct 14, 2025', desc: 'CCTV Footage - Port Area' },
    { id: 'EV-104', type: 'Physical', date: 'Oct 15, 2025', desc: 'Recovered Communications Device' },
    { id: 'EV-105', type: 'Digital', date: 'Oct 18, 2025', desc: 'Encrypted Hard Drive Image' },
    { id: 'EV-106', type: 'Biological', date: 'Oct 20, 2025', desc: 'DNA Sample from Crime Scene' },
  ]);

  useEffect(() => {
    fetch('/api/suspects').then(r => r.json()).then(data => data.length && setSuspects(data)).catch(console.error);
    fetch('/api/cases').then(r => r.json()).then(data => data.length && setCases(data)).catch(console.error);
    fetch('/api/locations').then(r => r.json()).then(data => data.length && setMapLocations(data)).catch(console.error);
    fetch('/api/evidence').then(r => r.json()).then(data => {
      if(data.length) setEvidenceData(data.map((d: any) => ({
        id: d.evidenceId, type: d.type, desc: d.desc, date: new Date(d.date).toLocaleDateString()
      })));
    }).catch(console.error);
  }, []);
`;
code = code.replace(stateInsertionPoint, stateVariables);

// Replace mapping mockSuspects -> suspects
code = code.replace(/mockSuspects/g, 'suspects');
code = code.replace(/mockCases/g, 'casesData');
code = code.replace(/mockMapLocations/g, 'mapLocations');

// Replace the inline evidence array
const inlineEvidenceRegex = /\[\s*{\s*id:\s*'EV-102'.*?}\s*\]/s;
code = code.replace(inlineEvidenceRegex, 'evidenceData');

// Replace case rendering for properties (id vs caseId)
code = code.replace(/caseItem.id/g, '(caseItem.caseId || caseItem.id)');

fs.writeFileSync('src/components/Dashboard.tsx', code);
