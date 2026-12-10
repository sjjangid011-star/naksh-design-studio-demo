export interface SpecRow {
  label: string;
  value: string;
}

interface SpecListProps {
  items: SpecRow[];
  className?: string;
}

export function SpecList({ items, className = "" }: SpecListProps) {
  return (
    <dl className={`border-b border-line ${className}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className="grid grid-cols-1 gap-1 border-t border-line py-4 sm:grid-cols-12 sm:gap-6"
        >
          <dt className="text-[14px] text-ink-2 sm:col-span-4">{item.label}</dt>
          <dd className="text-[16px] text-ink tabular-nums sm:col-span-8">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
