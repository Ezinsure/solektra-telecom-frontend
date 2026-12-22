"use client";

export type ValidityKey = "all" | "daily" | "weekly" | "monthly";

export const VALIDITY_OPTIONS: { key: ValidityKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "daily", label: "24 Hours" },
  { key: "weekly", label: "7 Days" },
  { key: "monthly", label: "30 Days" },
];

export function ValidityFilter({
  value,
  onChange,
}: {
  value: ValidityKey;
  onChange: (v: ValidityKey) => void;
}) {
  return (
    <div className="flex gap-4 items-center">
      <p className="text-sm font-medium text-gray-700 mt-">Filter by Validity :</p>
      <div
        role="radiogroup"
        aria-label="Filter by validity"
        className="inline-flex max-w-full self-start overflow-x-auto rounded-xl bg-gray-100 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {VALIDITY_OPTIONS.map((o) => {
          const active = value === o.key;
          return (
            <button
              key={o.key}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(o.key)}
              className={`shrink-0 cursor-pointer whitespace-nowrap rounded-2xl px-5 py-1 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0072ce]/40 ${active ? "bg-[#0072ce] text-white shadow-sm" : "text-gray-700 hover:bg-white"
                }`}
            >
              {o.label}
            </button>
          );
        })}
      </div></div>
  );
}
