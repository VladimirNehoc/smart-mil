import React from "react";
import { Product } from "../api";

export default function ProductTable({
  items,
  loading,
  onEdit,
  onDelete,
}: {
  items: Product[];
  loading: boolean;
  onEdit: (p: Product) => void;
  onDelete: (id: number) => void;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-3 py-2 text-left">ID</th>
            <th className="px-3 py-2 text-left">Название</th>
            <th className="px-3 py-2 text-left">Артикул</th>
            <th className="px-3 py-2 text-left">Цена</th>
            <th className="px-3 py-2 text-left">Количество</th>
            <th className="px-3 py-2 text-right">Действия</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td className="px-3 py-3" colSpan={6}>
                Загрузка...
              </td>
            </tr>
          ) : items.length === 0 ? (
            <tr>
              <td className="px-3 py-3" colSpan={6}>
                Нет данных
              </td>
            </tr>
          ) : (
            items.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="px-3 py-2">{p.id}</td>
                <td className="px-3 py-2">{p.name}</td>
                <td className="px-3 py-2">{p.article}</td>
                <td className="px-3 py-2">{p.price}</td>
                <td className="px-3 py-2">{p.quantity}</td>
                <td className="px-3 py-2 text-right space-x-2">
                  <button
                    className="px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-700"
                    onClick={() => onEdit(p)}
                  >
                    ✏
                  </button>
                  <button
                    className="px-2 py-1 rounded bg-red-600 text-white hover:bg-red-700"
                    onClick={() => onDelete(p.id)}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
