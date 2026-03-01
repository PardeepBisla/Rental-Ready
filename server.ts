import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const db = new Database("bookings.db");

// Initialize Database
db.exec(`
  CREATE TABLE IF NOT EXISTS bookings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    propertyType TEXT NOT NULL,
    moveType TEXT NOT NULL,
    address TEXT NOT NULL,
    date TEXT NOT NULL,
    addons TEXT,
    totalPrice INTEGER NOT NULL,
    status TEXT DEFAULT 'Pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post("/api/bookings", (req, res) => {
    const { name, phone, email, propertyType, moveType, address, date, addons, totalPrice } = req.body;
    try {
      const stmt = db.prepare(`
        INSERT INTO bookings (name, phone, email, propertyType, moveType, address, date, addons, totalPrice)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      const info = stmt.run(name, phone, email, propertyType, moveType, address, date, JSON.stringify(addons), totalPrice);
      res.status(201).json({ id: info.lastInsertRowid, message: "Booking created successfully" });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

  app.get("/api/bookings", (req, res) => {
    try {
      const bookings = db.prepare("SELECT * FROM bookings ORDER BY createdAt DESC").all();
      res.json(bookings.map(b => ({ ...b, addons: JSON.parse(b.addons || "[]") })));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch bookings" });
    }
  });

  app.patch("/api/bookings/:id", (req, res) => {
    const { id } = req.params;
    const { status } = req.body;
    try {
      db.prepare("UPDATE bookings SET status = ? WHERE id = ?").run(status, id);
      res.json({ message: "Booking updated successfully" });
    } catch (error) {
      res.status(500).json({ error: "Failed to update booking" });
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
