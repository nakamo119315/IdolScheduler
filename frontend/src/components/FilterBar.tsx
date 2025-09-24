// src/components/FilterBar.tsx
import { useState } from "react";

type FilterProps = {
  onFilter: (types: string[]) => void;
};

const types = ["TicketLottery", "PaymentDeadline", "Release", "LiveEvent"];

export default function FilterBar({ onFilter }: FilterProps) {
  const [selected, setSelected] = useState<string[]>(types);

  const toggle = (t: string) => {
    const newSel = selected.includes(t)
      ? selected.filter((x) => x !== t)
      : [...selected, t];
    setSelected(newSel);
    onFilter(newSel);
  };

  return (
    <div className="flex gap-4 mb-4">
      {types.map((t) => (
        <button
          key={t}
          onClick={() => toggle(t)}
          className={`px-3 py-1 rounded ${
            selected.includes(t) ? "bg-indigo-500 text-white" : "bg-gray-200"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}
