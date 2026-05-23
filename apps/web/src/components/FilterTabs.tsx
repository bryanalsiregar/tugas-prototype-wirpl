import { TaskFilter } from "../types";

interface Props {
  value: TaskFilter;
  onChange: (value: TaskFilter) => void;
}

const options: Array<{ key: TaskFilter; label: string }> = [
  { key: "all", label: "Semua" },
  { key: "upcoming", label: "Mendatang" },
  { key: "today_tomorrow", label: "Hari Ini/Besok" },
  { key: "overdue", label: "Terlambat" },
  { key: "newest", label: "Terbaru" }
];

export function FilterTabs({ value, onChange }: Props) {
  return (
    <div className="tabs">
      {options.map((option) => (
        <button
          key={option.key}
          className={value === option.key ? "active" : ""}
          onClick={() => onChange(option.key)}
          type="button"
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
