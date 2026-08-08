const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf-8');

const postRoute = `
  app.post("/api/cases", async (req, res) => {
    try {
      const data = req.body;
      const caseId = 'CL-' + Math.floor(1000 + Math.random() * 9000);
      
      const newCase = {
        caseId,
        title: data.title,
        status: data.status || 'Open',
        progress: 10,
        type: data.type,
        description: data.description,
        priority: data.priority,
        incidentDate: data.incidentDate,
        incidentTime: data.incidentTime,
        city: data.city,
        state: data.state,
        locationDetails: data.locationDetails,
        lat: data.lat,
        lng: data.lng,
        victims: JSON.stringify(data.victims || []),
        witnesses: JSON.stringify(data.witnesses || []),
        investigator: data.investigator,
        notes: data.notes
      };
      
      await db.insert(schema.cases).values(newCase);
      
      if (data.suspects && data.suspects.length > 0) {
        for (const suspect of data.suspects) {
          await db.insert(schema.suspects).values({
            name: suspect,
            caseId,
            status: 'Unknown',
            risk: 'Unknown',
            lastSeen: 'Unknown'
          });
        }
      }
      
      if (data.evidence && data.evidence.length > 0) {
        for (const ev of data.evidence) {
          const evId = 'EV-' + Math.floor(100 + Math.random() * 900);
          await db.insert(schema.evidence).values({
            evidenceId: evId,
            caseId,
            type: ev.type || 'Other',
            desc: ev.name || ev.desc || 'Uploaded File',
            fileUrl: ev.dataUrl,
            fileName: ev.name
          });
        }
      }
      
      res.json({ success: true, caseId });
    } catch (e) { 
      console.error(e);
      res.status(500).json({ error: e.message }); 
    }
  });

  app.get("/api/cases", async (req, res) => {
`;

code = code.replace('  app.get("/api/cases", async (req, res) => {', postRoute);
fs.writeFileSync('server.ts', code);
