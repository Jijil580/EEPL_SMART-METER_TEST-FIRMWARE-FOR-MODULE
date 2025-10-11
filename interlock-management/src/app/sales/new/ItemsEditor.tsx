"use client";

import { useMemo, useState } from "react";

type Material = { id: number; name: string; unit: string };

type Row = { materialId: number | ""; quantity: number | ""; unitPrice: number | "" };

export default function ItemsEditor({ materials }: { materials: Material[] }) {
  const [rows, setRows] = useState<Row[]>([{ materialId: "", quantity: "", unitPrice: "" }]);

  function addRow() {
    setRows((r) => [...r, { materialId: "", quantity: "", unitPrice: "" }]);
  }
  function removeRow(index: number) {
    setRows((r) => r.filter((_, i) => i !== index));
  }
  function updateRow(index: number, patch: Partial<Row>) {
    setRows((r) => r.map((row, i) => (i === index ? { ...row, ...patch } : row)));
  }

  const itemsJson = useMemo(() => {
    const normalized = rows
      .map((r) => ({
        materialId: Number(r.materialId),
        quantity: Number(r.quantity),
        unitPrice: Number(r.unitPrice || 0),
      }))
      .filter((r) => Number.isFinite(r.materialId) && r.materialId > 0 && r.quantity > 0);
    return JSON.stringify(normalized);
  }, [rows]);

  return (
    <div className="space-y-2">
      <input type="hidden" name="items" value={itemsJson} readOnly />
      <div className="grid grid-cols-[1fr_120px_120px_40px] gap-2 text-sm text-gray-600">
        <div>Material</div>
        <div className="text-right">Qty</div>
        <div className="text-right">Unit Price</div>
        <div></div>
      </div>
      {rows.map((row, idx) => (
        <div key={idx} className="grid grid-cols-[1fr_120px_120px_40px] gap-2 items-center">
          <select
            className="border rounded px-2 py-2"
            value={row.materialId}
            onChange={(e) => updateRow(idx, { materialId: e.target.value ? Number(e.target.value) : "" })}
          >
            <option value="">Select material...</option>
            {materials.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.unit})
              </option>
            ))}
          </select>
          <input
            className="border rounded px-2 py-2 text-right"
            type="number"
            step="0.01"
            value={row.quantity}
            onChange={(e) => updateRow(idx, { quantity: e.target.value === "" ? "" : Number(e.target.value) })}
          />
          <input
            className="border rounded px-2 py-2 text-right"
            type="number"
            step="0.01"
            value={row.unitPrice}
            onChange={(e) => updateRow(idx, { unitPrice: e.target.value === "" ? "" : Number(e.target.value) })}
          />
          <button type="button" onClick={() => removeRow(idx)} className="text-red-600 text-sm">
            ✕
          </button>
        </div>
      ))}
      <button type="button" onClick={addRow} className="text-sm text-blue-600">
        + Add item
      </button>
    </div>
  );
}
