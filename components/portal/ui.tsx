export function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-md border border-border bg-surface p-5 shadow-sm ${className}`}>{children}</section>;
}

export function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <p className="font-label text-label-md text-on-surface-muted">{label}</p>
      <p className="mt-2 font-display text-display-md tabular-nums text-on-surface">{value}</p>
    </Card>
  );
}

export function Table({ headers, children }: { headers: string[]; children: React.ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-md border border-border bg-surface">
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-border bg-surface-subtle">
            {headers.map((header) => (
              <th key={header} className="px-4 py-3 font-label text-label-sm uppercase text-on-surface-muted">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-subtle font-body text-body-sm">{children}</tbody>
      </table>
    </div>
  );
}
