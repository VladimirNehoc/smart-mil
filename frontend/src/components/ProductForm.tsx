import React, { useEffect, useState } from "react";
import { createProduct, updateProduct, Product } from "../api";

type FormState = {
  article: string;
  name: string;
  price: string;
  quantity: string;
};

export default function ProductForm({
  initial,
  onSaved,
  onCancel,
}: {
  initial?: Product;
  onSaved: () => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState<FormState>({
    article: "",
    name: "",
    price: "",
    quantity: "0",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        article: initial.article,
        name: initial.name,
        price: String(initial.price),
        quantity: String(initial.quantity),
      });
    } else {
      setForm({ article: "", name: "", price: "", quantity: "0" });
    }
    setErrors({});
  }, [initial]);

  function set<K extends keyof FormState>(k: K, v: string) {
    setForm((prev) => ({ ...prev, [k]: v }));
  }

  function validate(f: FormState) {
    const e: Record<string, string> = {};
    if (!f.name.trim()) e.name = "Название обязательно";
    if (!f.article.trim()) e.article = "Артикул обязателен";
    const price = Number(f.price);
    if (!Number.isFinite(price) || price <= 0) e.price = "Цена должна быть > 0";
    const qty = Number(f.quantity);
    if (!Number.isInteger(qty) || qty < 0)
      e.quantity = "Количество должно быть ≥ 0";
    return e;
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const e1 = validate(form);
    if (Object.keys(e1).length) return setErrors(e1);

    setSaving(true);
    try {
      const payload = {
        article: form.article.trim(),
        name: form.name.trim(),
        price: Number(form.price),
        quantity: Number(form.quantity),
      };

      const res = initial
        ? await updateProduct(initial.id, payload)
        : await createProduct(payload);

      if (!res.ok) {
        setErrors((res as any).errors || { common: "Ошибка сохранения" });
      } else {
        onSaved();
        setForm({ article: "", name: "", price: "", quantity: "0" });
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={submit}
      className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end"
    >
      <div>
        <label className="block text-sm mb-1">Название</label>
        <input
          className={`w-full border rounded px-3 py-2 ${
            errors.name ? "border-red-500" : "border-gray-300"
          }`}
          value={form.name}
          onChange={(e) => set("name", e.target.value)}
          placeholder="Хлеб"
        />
        {errors.name && (
          <p className="text-red-600 text-xs mt-1">{errors.name}</p>
        )}
      </div>

      <div>
        <label className="block text-sm mb-1">Артикул</label>
        <input
          className={`w-full border rounded px-3 py-2 ${
            errors.article ? "border-red-500" : "border-gray-300"
          }`}
          value={form.article}
          onChange={(e) => set("article", e.target.value)}
          placeholder="NB-001"
        />
        {errors.article && (
          <p className="text-red-600 text-xs mt-1">{errors.article}</p>
        )}
      </div>

      <div>
        <label className="block text-sm mb-1">Цена</label>
        <input
          className={`w-full border rounded px-3 py-2 ${
            errors.price ? "border-red-500" : "border-gray-300"
          }`}
          value={form.price}
          onChange={(e) => set("price", e.target.value)}
          placeholder="899"
          inputMode="numeric"
        />
        {errors.price && (
          <p className="text-red-600 text-xs mt-1">{errors.price}</p>
        )}
      </div>

      <div>
        <label className="block text-sm mb-1">Количество</label>
        <input
          className={`w-full border rounded px-3 py-2 ${
            errors.quantity ? "border-red-500" : "border-gray-300"
          }`}
          value={form.quantity}
          onChange={(e) => set("quantity", e.target.value)}
          placeholder="5"
          inputMode="numeric"
        />
        {errors.quantity && (
          <p className="text-red-600 text-xs mt-1">{errors.quantity}</p>
        )}
      </div>

      <div className="flex gap-2">
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded bg-green-600 text-white hover:bg-green-700 disabled:opacity-50"
        >
          {initial ? "Сохранить" : "Добавить"}
        </button>
        {initial && (
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded border border-gray-300 hover:bg-gray-50"
          >
            Отмена
          </button>
        )}
      </div>

      {errors.common && (
        <p className="text-red-600 text-sm mt-2 md:col-span-5">
          {errors.common}
        </p>
      )}
    </form>
  );
}
