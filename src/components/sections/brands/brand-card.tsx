import type { UpcomingBrand } from "@/config/brands";

export function BrandCard({ brand: { name, description, icon: Icon, color } }: { brand: UpcomingBrand }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 rounded-sm border border-charcoal/10 bg-[#ede6da] px-6 py-10 text-center">
      <Icon className={`h-20 w-20 ${color}`} strokeWidth={1} aria-hidden />
      <h2 className="text-3xl leading-tight">
        BHULLEA <span className="block">{name}</span>
      </h2>
      <p className="text-lg text-ink/80">{description}</p>
      <span className="rounded-sm border border-gold-dark/40 px-6 py-1.5 font-semibold text-ink/70">Coming Soon</span>
    </div>
  );
}
