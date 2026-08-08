import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { WebSocketServer } from "ws";
import { GoogleGenAI, LiveServerMessage, Modality } from "@google/genai";
import http from "http";
import pg from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './src/db/schema';

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  // Database setup
  const pool = new pg.Pool({
    host: process.env.SQL_HOST,
    user: process.env.SQL_USER,
    password: process.env.SQL_PASSWORD,
    database: process.env.SQL_DB_NAME,
  });
  const db = drizzle(pool, { schema });
  
  app.use(express.json());

  // API Endpoints for Dashboard Data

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

    try {
      const allCases = await db.select().from(schema.cases);
      res.json(allCases);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.get("/api/suspects", async (req, res) => {
    try {
      const allSuspects = await db.select().from(schema.suspects);
      res.json(allSuspects);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.get("/api/evidence", async (req, res) => {
    try {
      const allEvidence = await db.select().from(schema.evidence);
      res.json(allEvidence);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  app.get("/api/locations", async (req, res) => {
    try {
      const allLocs = await db.select().from(schema.locations);
      res.json(allLocs);
    } catch (e: any) { res.status(500).json({ error: e.message }); }
  });

  // Search Grounding endpoint
  app.post("/api/search", async (req, res) => {
    try {
      const { prompt } = req.body;
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleSearch: {} }],
        },
      });

      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      res.json({ text: response.text, chunks });
    } catch (error: any) {
      console.error(error);
      res.status(500).json({ error: error.message });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = http.createServer(app);
  
  // WebSocket Server for Live API
  const wss = new WebSocketServer({ server, path: "/live" });
  
  wss.on("connection", async (clientWs) => {
    try {
      const session = await ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are an AI assistant for a police investigation dashboard. Help the user analyze evidence and case files.",
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            const audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audio) {
              clientWs.send(JSON.stringify({ audio }));
            }
            if (message.serverContent?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
          },
        },
      });

      clientWs.on("message", (data) => {
        try {
          const { audio } = JSON.parse(data.toString());
          if (audio) {
            session.sendRealtimeInput({
              audio: { data: audio, mimeType: "audio/pcm;rate=16000" },
            });
          }
        } catch (err) {
          console.error("Error processing websocket message", err);
        }
      });
      
      clientWs.on("close", () => {
        // cleanup session if possible
      });
    } catch (error) {
      console.error("Failed to connect to Live API", error);
      clientWs.close();
    }
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
