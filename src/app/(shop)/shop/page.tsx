import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { BulkOrderForm } from "@/components/sections/shop/bulk-order";
import { Catalog } from "@/components/sections/shop/catalog";
import { Container } from "@/components/shared/container";
import { H2O } from "@/components/shared/h2o";
import { Section } from "@/components/shared/section";
import { BOTTLE_SIZE, UNIT_PRICE, formatPrice } from "@/data/products";

export const metadata = {
  title: "Shop",
  description: "Order BHULLEA H₂O as a single bottle or in sets of 30 and 90. Bulk orders welcome.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero title="Shop" lines={[<>BHULLEA <H2O /></>, `${formatPrice(UNIT_PRICE)} per bottle`]} image="/images/photos/splash.jpg" alt="Water splashing against a dark background" />

      <Section className="bg-cream">
        <Container>
          <h2 className="sr-only">Products</h2>
          <Catalog />
          {BOTTLE_SIZE && <p className="mt-6 text-center">Bottle size: {BOTTLE_SIZE}</p>}
        </Container>
      </Section>

      <Section id="bulk" className="bg-[#ece5d8]">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-4xl">Buying for a business?</h2>
            <p className="mt-4 text-xl leading-relaxed">
              Contact us directly and our seller team will handle your request: offices, hotels, restaurants, events and retailers.
            </p>
            <p className="mt-3 text-lg">
              Or write to <a className="underline" href="mailto:business@bhullea.com">business@bhullea.com</a>.
            </p>
            <div className="relative mt-8 aspect-[4/3] overflow-hidden rounded-sm">
              <Image src="/images/photos/warehouse.jpg" alt="Cartons stacked on warehouse racks" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </div>
          <BulkOrderForm />
        </Container>
      </Section>
    </>
  );
}
