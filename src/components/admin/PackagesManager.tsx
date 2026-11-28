"use client";

import { useState } from "react";
import type { TutoringPackage } from "@/types/database";

interface PackagesManagerProps {
  initialPackages: TutoringPackage[];
}

export function PackagesManager({ initialPackages }: PackagesManagerProps) {
  const [packages, setPackages] = useState<TutoringPackage[]>(initialPackages);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [saving, setSaving] = useState(false);

  function startEdit(pkg: TutoringPackage) {
    setEditingId(pkg.id);
    setPrice(String(pkg.price_amount));
    setDescription(pkg.description);
  }

  async function saveEdit(id: string) {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/packages", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          price_amount: Number(price),
          description,
        }),
      });
      const data = (await res.json()) as { package?: TutoringPackage };
      if (res.ok && data.package) {
        setPackages((prev) =>
          prev.map((p) => (p.id === id ? data.package! : p))
        );
        setEditingId(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(pkg: TutoringPackage) {
    const res = await fetch("/api/admin/packages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: pkg.id, is_active: !pkg.is_active }),
    });
    const data = (await res.json()) as { package?: TutoringPackage };
    if (res.ok && data.package) {
      setPackages((prev) =>
        prev.map((p) => (p.id === pkg.id ? data.package! : p))
      );
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-navy-900">
          Package Management
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Edit tutoring package pricing, descriptions, and active availability.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {packages.map((pkg) => {
          const isEditing = editingId === pkg.id;
          return (
            <div
              key={pkg.id}
              className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-xs space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-gold-600">
                    {pkg.package_type}
                  </span>
                  <h2 className="font-serif text-2xl font-semibold text-navy-900">
                    {pkg.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => toggleActive(pkg)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    pkg.is_active
                      ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                      : "bg-slate-100 text-slate-600 border border-slate-200"
                  }`}
                >
                  {pkg.is_active ? "Active" : "Inactive"}
                </button>
              </div>

              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1">
                      Price (R) — {pkg.billing_cycle}
                    </label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-navy-900 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingId(null)}
                      className="rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-slate-700"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => saveEdit(pkg.id)}
                      className="rounded-lg bg-navy-900 px-4 py-1.5 text-xs font-semibold text-white"
                    >
                      {saving ? "Saving..." : "Save"}
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="font-serif text-2xl font-bold text-navy-900">
                    R{pkg.price_amount}{" "}
                    <span className="font-sans text-xs font-normal text-slate-500">
                      {pkg.billing_cycle}
                    </span>
                  </p>
                  <p className="text-sm text-slate-600">{pkg.description}</p>
                  <button
                    type="button"
                    onClick={() => startEdit(pkg)}
                    className="rounded-lg border border-slate-300 px-3.5 py-1.5 text-xs font-semibold text-navy-900 hover:bg-cream-50"
                  >
                    Edit Price &amp; Description
                  </button>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
