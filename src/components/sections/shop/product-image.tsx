import Image from "next/image";

export function ProductImage({ quantity, className = "h-80" }: { quantity: number; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-sm bg-linear-to-b from-[#2a3138] to-charcoal ${className}`}>
      <Image src="/images/hero/bottle3.png" alt="BHULLEA H₂O bottle" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-contain py-4" />
      <span className="absolute right-3 bottom-3 rounded-sm bg-cream px-3 py-1 text-xl font-semibold text-charcoal">× {quantity}</span>
    </div>
  );
}
