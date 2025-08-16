import { AppDataSource } from "./data-source.js";
import { Product } from "./entity/Product.js";

export async function seedIfEmpty() {
  const repo = AppDataSource.getRepository(Product);
  const count = await repo.count();
  if (count > 0) return;

  const items: Product[] = [];
  for (let i = 1; i <= 120; i++) {
    const p = repo.create({
      article: `ART-${String(i).padStart(4, "0")}`,
      name: `Товар ${i}`,
      price: 100 + i,
      quantity: (i * 3) % 17,
    });
    items.push(p);
  }
  await repo.save(items);
  console.log(`[seed] Inserted ${items.length} products`);
}
