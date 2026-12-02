"use client";

import * as React from "react";

export type MultiSelectOption = { id: string; name: string };

export function MultiSelectPills({
  name,
  options,
  selected = [],
}: {
  name: string;
  options: MultiSelectOption[];
  selected?: string[];
}) {
  const [checked, setChecked] = React.useState<Set<string>>(
    () => new Set(selected)
  );

  function toggle(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <label
          key={opt.id}
          className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors ${
            checked.has(opt.id)
              ? "border-primary bg-primary/10 text-primary"
              : "border-[var(--studio-border-strong)] text-[var(--studio-subtle)] hover:border-primary/40"
          }`}
        >
          <input
            type="checkbox"
            name={name}
            value={opt.id}
            checked={checked.has(opt.id)}
            onChange={() => toggle(opt.id)}
            className="sr-only"
          />
          {opt.name}
        </label>
      ))}
    </div>
  );
}
