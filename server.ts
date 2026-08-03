import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cors from 'cors';
import { requireAuth, AuthRequest } from './src/middleware/auth.ts';
import { db } from './src/db/index.ts';
import { bookings } from './src/db/schema.ts';
import { eq, and } from 'drizzle-orm';

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/bookings", requireAuth, async (req: AuthRequest, res) => {
    try {
      const userBookings = await db.select().from(bookings).where(eq(bookings.userId, req.dbUserId!));
      res.json(userBookings);
    } catch (error) {
      console.error("Database query failed:", error);
      res.status(500).json({ error: "Database query failed" });
    }
  });

  app.post("/api/bookings", requireAuth, async (req: AuthRequest, res) => {
    const { destination, date, eventId } = req.body;
    try {
      const result = await db.insert(bookings)
        .values({
          userId: req.dbUserId!,
          destination,
          date,
          eventId
        })
        .returning();
      res.json(result[0]);
    } catch (error) {
      console.error("Database insert failed:", error);
      res.status(500).json({ error: "Failed to create booking" });
    }
  });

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

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
