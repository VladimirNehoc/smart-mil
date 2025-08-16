// Все запросы идут на /api/* — Nginx проксирует на backend
const API = "/api/products";

export type Product = {
  id: number;
  article: string;
  name: string;
  price: number;
  quantity: number;
  createdAt: string;
};

export async function fetchProducts(page = 1, limit = 50) {
  const res = await fetch(`${API}?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error("Ошибка загрузки");
  return (await res.json()) as { data: Product[]; total: number };
}

export async function createProduct(p: Omit<Product, "id" | "createdAt">) {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  });
  if (!res.ok) return { ok: false, ...(await res.json()) };
  return { ok: true, data: await res.json() };
}

export async function updateProduct(
  id: number,
  p: Omit<Product, "id" | "createdAt">
) {
  const res = await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(p),
  });
  if (!res.ok) return { ok: false, ...(await res.json()) };
  return { ok: true, data: await res.json() };
}

export async function deleteProduct(id: number) {
  const res = await fetch(`${API}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Ошибка удаления");
  return { ok: true };
}
