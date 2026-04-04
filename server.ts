import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database("ivoire.db");

// Initialize DB
db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    location TEXT NOT NULL,
    city TEXT NOT NULL,
    description TEXT,
    image_url TEXT,
    video_url TEXT,
    status TEXT DEFAULT 'upcoming',
    price_ga REAL,
    price_vip REAL
  );

  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL,
    type TEXT NOT NULL, -- 'newsletter', 'vip_request'
    event_id TEXT,
    name TEXT,
    phone TEXT,
    message TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial data
db.exec("DELETE FROM events"); // Refresh seed data
const insert = db.prepare(`
  INSERT INTO events (id, title, date, location, city, description, image_url, status, price_ga, price_vip)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

insert.run(
  "day-party-semester-2026",
  "Day Party End Of The Semester",
  "2026-05-30T16:00:00",
  "Terrasse Camelia (3616 Boul. Saint-Laurent)",
  "Montréal, QC",
  "Célébrez la fin de session avec la meilleure ambiance de Montréal. Musique, soleil et cocktails d'exception.",
  "/assets/images/upcoming_dp1.jpg",
  "upcoming",
  30,
  100
);

insert.run(
  "all-white-day-party-2026",
  "ALL WHITE DAY PARTY",
  "2026-06-27T16:00:00",
  "Terrasse Camelia (3616 Boul. Saint-Laurent)",
  "Montréal, QC",
  "Le dress code est simple : tout en blanc. Une expérience visuelle et sonore unique sous le soleil de Montréal.",
  "/assets/images/upcoming_dp2.jpg",
  "upcoming",
  35,
  120
);

insert.run(
  "jersey-day-party-2026",
  "JERSEY DAY PARTY",
  "2026-07-18T16:00:00",
  "Terrasse Camelia (3616 Boul. Saint-Laurent)",
  "Montréal, QC",
  "Sortez vos plus beaux maillots pour la Jersey Day Party. Une ambiance sportive et festive garantie.",
  "/assets/images/day_party3.jpg",
  "upcoming",
  35,
  120
);

insert.run(
  "independence-day-2026",
  "The Official Ivory Coast Independence Day 6th",
  "2026-08-07T16:00:00",
  "Terrasse Camelia (3616 Boul. Saint-Laurent)",
  "Montréal, QC",
  "Chaque année, des centaines de personnes se reunissent pour celebrer l'independance dans une ambiance unique melant fierté et moments inoubliables. \n\nThe Official Ivory Coast Independence Day est un événement annuel à Montréal qui rassemble la communauté autour d’une soirée mêlant célébration, culture et divertissement. \n\nLa soirée se déroule dans un format festif avec DJ, piste de danse et sections VIP pour les groupes. À minuit, un moment clé marque l’événement avec l’hymne national, suivi d’une vidéo d’introduction devenue une signature, mettant en avant un thème différent chaque année. \n\nL’événement attire un public varié et propose une expérience structurée, avec une attention particulière portée à l’ambiance, à l’organisation et à la qualité globale de la soirée.",
  "/assets/images/indep_2025.jpg",
  "upcoming",
  50,
  200
);

insert.run(
  "past-7",
  "1ST ANNIVERSARY",
  "2024-12-28T22:00:00",
  "Théâtre St-James",
  "Montréal, QC",
  "Célébration majestueuse de fin d'année et notre premier anniversaire.",
  "/assets/images/1st_anniversary.jpg",
  "past",
  50,
  200
);

insert.run(
  "past-6",
  "DAY PARTY 2",
  "2024-09-15T16:00:00",
  "Terrasse Camelia",
  "Montréal, QC",
  "Deuxième édition de la saison estivale.",
  "/assets/images/day_party2.jpg",
  "past",
  30,
  100
);

insert.run(
  "past-5",
  "IVORY COAST INDEPENDENCE DAY",
  "2024-08-07T16:00:00",
  "Le Salon Daomé",
  "Montréal, QC",
  "Célébration de l'indépendance historique.",
  "/assets/images/indep_2025.jpg",
  "past",
  40,
  150
);

insert.run(
  "past-4",
  "DAY PARTY 1",
  "2024-05-20T16:00:00",
  "Terrasse Camelia",
  "Montréal, QC",
  "Première édition de nos célèbres Day Parties.",
  "/assets/images/day_party1.jpg",
  "past",
  25,
  80
);

insert.run(
  "past-3",
  "SPRING BREAK",
  "2024-03-30T16:00:00",
  "Club Soda",
  "Montréal, QC",
  "L'ambiance printanière par excellence.",
  "/assets/images/spring.jpg",
  "past",
  30,
  100
);

insert.run(
  "past-2",
  "BIG BIRTHDAY OF CHANCE",
  "2024-02-15T22:00:00",
  "L'Avenue",
  "Montréal, QC",
  "Célébration d'anniversaire grandiose pour commencer l'année.",
  "/assets/images/2-Aniv_chance.jpg",
  "past",
  30,
  100
);

insert.run(
  "past-1",
  "FIN D'ANNÉE À BABY",
  "2023-12-30T22:00:00",
  "Abidjan",
  "Côte d'Ivoire",
  "Une fin d'année mémorable à Abidjan pour clôturer 2023.",
  "/assets/images/1er_event.jpg",
  "past",
  40,
  150
);


async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get("/api/events", (req, res) => {
    const events = db.prepare("SELECT * FROM events ORDER BY date ASC").all();
    res.json(events);
  });

  app.get("/api/events/:id", (req, res) => {
    const event = db.prepare("SELECT * FROM events WHERE id = ?").get(req.params.id);
    if (!event) return res.status(404).json({ error: "Event not found" });
    res.json(event);
  });

  app.post("/api/leads", (req, res) => {
    const { email, type, event_id, name, phone, message } = req.body;
    if (!email) return res.status(400).json({ error: "Email is required" });

    const insert = db.prepare(`
      INSERT INTO leads (email, type, event_id, name, phone, message)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    insert.run(email, type, event_id || null, name || null, phone || null, message || null);
    res.json({ success: true });
  });

  app.post("/api/waitlist", async (req, res) => {
    const { fullName, email, phone, source, instagram } = req.body;
    const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;

    if (!fullName || !email || !phone) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Store in local DB
    try {
      const insert = db.prepare(`
        INSERT INTO leads (email, type, name, phone, message)
        VALUES (?, ?, ?, ?, ?)
      `);
      insert.run(email, 'waitlist', fullName, phone, `Source: ${source || 'direct'} | Instagram: ${instagram || 'N/A'} | IP: ${ip}`);
    } catch (err) {
      console.error("Local DB error:", err);
    }

    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
