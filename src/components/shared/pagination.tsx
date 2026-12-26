export const PAGE_SIZE = 9;

/** Renders nothing when everything fits on one page. */
export function Pagination({ page, total, onChange }: { page: number; total: number; onChange: (page: number) => void }) {
  const pages = Math.ceil(total / PAGE_SIZE);
  if (pages < 2) return null;
  return (
    <nav aria-label="Pages" className="mt-10 flex justify-center gap-2">
      {Array.from({ length: pages }, (_, i) => i + 1).map((number) => (
        <button
          key={number}
          type="button"
          aria-current={number === page ? "page" : undefined}
          onClick={() => onChange(number)}
          className={`h-11 min-w-11 rounded-sm border px-3 text-lg font-semibold ${
            number === page ? "border-[#4a4235] bg-[#4a4235] text-cream" : "border-charcoal/20 hover:bg-charcoal/5"
          }`}
        >
          {number}
        </button>
      ))}
    </nav>
  );
}
