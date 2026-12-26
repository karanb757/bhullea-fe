import { CartView } from "@/components/sections/shop/cart-view";
import { Container } from "@/components/shared/container";

export const metadata = { title: "Cart", robots: { index: false } };

export default function CartPage() {
  return (
    <section className="min-h-screen bg-cream pt-28 pb-16">
      <Container>
        <h1 className="mb-8 text-5xl">Your cart</h1>
        <CartView />
      </Container>
    </section>
  );
}
