import React, { useEffect, useState } from "react";
import { fetchProducts, deleteProduct, Product } from "./api";
import ProductTable from "./components/ProductTable";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";

export default function App() {
  const [items, setItems] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const limit = 50;

  async function load(p = page) {
    setLoading(true);
    try {
      const res = await fetchProducts(p, limit);
      setItems(res.data);
      setTotal(res.total);
      setPage(p);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(1);
  }, []);

  const pages = Math.max(1, Math.ceil(total / limit));

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Учет товаров</h1>

      <div className="bg-white rounded-xl shadow p-4 mb-6">
        <ProductForm
          initial={editing ?? undefined}
          onSaved={() => {
            setEditing(null);
            load(page);
          }}
          onCancel={() => setEditing(null)}
        />
      </div>

      <div className="bg-white rounded-xl shadow p-4">
        <ProductTable
          items={items}
          loading={loading}
          onEdit={(p) => setEditing(p)}
          onDelete={async (id) => {
            await deleteProduct(id);
            await load(page);
          }}
        />

        <div className="mt-4">
          <Pagination
            page={page}
            pages={pages}
            onPrev={() => page > 1 && load(page - 1)}
            onNext={() => page < pages && load(page + 1)}
          />
        </div>
      </div>
    </div>
  );
}
