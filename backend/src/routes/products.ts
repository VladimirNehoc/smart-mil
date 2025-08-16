import { Router } from "express";
import { AppDataSource } from "../data-source.js";
import { Product } from "../entity/Product.js";

export const productsRouter = Router();

function validatePayload(body: any) {
  const errs: Record<string, string> = {};
  const { article, name, price, quantity } = body;

  if (!name || typeof name !== "string" || !name.trim())
    errs.name = "Название обязательно";
  if (!article || typeof article !== "string" || !article.trim())
    errs.article = "Артикул обязателен";

  const priceNum = Number(price);
  if (!Number.isFinite(priceNum) || priceNum <= 0)
    errs.price = "Цена должна быть > 0";

  const qtyNum = Number(quantity ?? 0);
  if (!Number.isInteger(qtyNum) || qtyNum < 0)
    errs.quantity = "Количество должно быть >= 0";

  return { errs, priceNum, qtyNum };
}

// GET /products?page&limit
productsRouter.get("/", async (req, res) => {
  const page = Math.max(1, Number(req.query.page || 1));
  const limitReq = Math.max(1, Number(req.query.limit || 50));
  const limit = Math.min(50, limitReq); // не более 50 на страницу
  const skip = (page - 1) * limit;

  const repo = AppDataSource.getRepository(Product);
  const [items, total] = await repo.findAndCount({
    order: { id: "ASC" },
    skip,
    take: limit,
  });

  res.json({ data: items, total });
});

// POST /products
productsRouter.post("/", async (req, res) => {
  const { errs, priceNum, qtyNum } = validatePayload(req.body);
  if (Object.keys(errs).length) return res.status(400).json({ errors: errs });

  const repo = AppDataSource.getRepository(Product);
  const exists = await repo.exists({ where: { article: req.body.article } });
  if (exists)
    return res
      .status(400)
      .json({ errors: { article: "Артикул уже используется" } });

  const prod = repo.create({
    article: String(req.body.article).trim(),
    name: String(req.body.name).trim(),
    price: priceNum,
    quantity: qtyNum,
  });
  const saved = await repo.save(prod);
  res.status(201).json(saved);
});

// PUT /products/:id
productsRouter.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id))
    return res.status(400).json({ error: "Некорректный id" });

  const { errs, priceNum, qtyNum } = validatePayload(req.body);
  if (Object.keys(errs).length) return res.status(400).json({ errors: errs });

  const repo = AppDataSource.getRepository(Product);
  const prod = await repo.findOneBy({ id });
  if (!prod) return res.status(404).json({ error: "Товар не найден" });

  // проверка уникальности article, если меняется
  if (req.body.article !== prod.article) {
    const articleTaken = await repo.exists({
      where: { article: req.body.article },
    });
    if (articleTaken)
      return res
        .status(400)
        .json({ errors: { article: "Артикул уже используется" } });
  }

  prod.article = String(req.body.article).trim();
  prod.name = String(req.body.name).trim();
  prod.price = priceNum;
  prod.quantity = qtyNum;

  const saved = await repo.save(prod);
  res.json(saved);
});

// DELETE /products/:id
productsRouter.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id))
    return res.status(400).json({ error: "Некорректный id" });

  const repo = AppDataSource.getRepository(Product);
  const prod = await repo.findOneBy({ id });
  if (!prod) return res.status(404).json({ error: "Товар не найден" });

  await repo.remove(prod);
  res.json({ ok: true });
});
