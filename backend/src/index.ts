import express from "express";
import cors from "cors";
import { AppDataSource } from "./data-source.js";
import { productsRouter } from "./routes/products.js";
import { seedIfEmpty } from "./seed.js";

const app = express();
app.use(express.json());

// CORS открыт (в проде — ограничить доменом фронта)
app.use(cors());

// API
app.use("/products", productsRouter);

// health
app.get("/health", (_req, res) => res.json({ ok: true }));

const PORT = Number(process.env.PORT || 4000);

AppDataSource.initialize()
  .then(async () => {
    await seedIfEmpty();
    app.listen(PORT, () =>
      console.log(`API running on http://0.0.0.0:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("DB init error", err);
    process.exit(1);
  });
