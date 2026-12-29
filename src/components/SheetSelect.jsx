import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import BottomSheet from "./BottomSheet";

export default function SheetSelect({ value, onChange, options, title, displayValue }) {
  const [open, setOpen] = useState(false);

  const display = displayValue || options.find(o => String(o.value) === String(value))?.label || value;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="w-full flex items-center justify-between bg-secondary border border-border rounded-lg px-3 py-2.5 text-foreground text-sm focus:outline-none select-none transition-colors active:bg-secondary/70"
      >
        <span>{display}</span>
        <ChevronDown size={16} className="text-muted-foreground" />
      </button>

      <BottomSheet open={open} onClose={() => setOpen(false)} title={title}>
        {options.map((opt) => {
          const isSelected = String(opt.value) === String(value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => { onChange(opt.value); setOpen(false); }}
              className={`w-full flex items-center justify-between px-5 py-4 text-sm border-b border-border/20 select-none transition-colors ${
                isSelected ? "text-gold" : "text-foreground"
              } active:bg-secondary/50`}
            >
              <span>{opt.label}</span>
              {isSelected && <Check size={16} className="text-gold" />}
            </button>
          );
        })}
      </BottomSheet>
    </>
  );
}