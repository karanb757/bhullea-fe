import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/sections/shop/add-to-cart";
import { ProductImage } from "@/components/sections/shop/product-image";
import { Container } from "@/components/shared/container";
import { BOTTLE_SIZE, UNIT_PRICE, formatPrice, products } from "@/data/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  return { title: product?.name ?? "Shop", description: product?.description };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((p) => p.id === slug);
  if (!product) notFound();

  return (
    <section className="bg-cream pt-28 pb-16">
      <Container className="grid gap-10 md:grid-cols-2">
        <ProductImage quantity={product.quantity} className="h-[480px] md:h-[600px]" />
        <div className="self-center">
          <Link href="/shop" className="underline">← All products</Link>
          <h1 className="mt-4 text-4xl md:text-5xl">{product.name}</h1>
          <p className="mt-3 text-3xl font-semibold">{formatPrice(product.price)}</p>
          <p className="mt-4 text-xl leading-relaxed">{product.description}</p>
          <dl className="mt-6 grid grid-cols-2 gap-y-2 text-lg">
            <dt>Bottles</dt>
            <dd>{product.quantity}</dd>
            <dt>Price per bottle</dt>
            <dd>{formatPrice(UNIT_PRICE)}</dd>
            {BOTTLE_SIZE && (
              <>
                <dt>Bottle size</dt>
                <dd>{BOTTLE_SIZE}</dd>
              </>
            )}
          </dl>
          <p className="mt-6 mb-6 text-lg text-ink/75">Order by request: nothing is charged online. Our seller team confirms availability, delivery and payment.</p>
          <AddToCart id={product.id} />
        </div>
      </Container>
    </section>
  );
}
