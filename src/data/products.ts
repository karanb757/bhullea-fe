export const UNIT_PRICE = 200;

export interface Product {
  id: string;
  name: string;
  quantity: number;
  price: number;
  description: string;
}

/** TODO: add the bottle size once decided. */
export const BOTTLE_SIZE: string | null = null;

export const products: Product[] = [
  { quantity: 1, description: "A single bottle of BHULLEA H₂O, for your table or your journey." },
  { quantity: 30, description: "A set of thirty bottles, for the home or a small office." },
  { quantity: 90, description: "A set of ninety bottles, for gatherings and busy workplaces." },
].map(({ quantity, description }) => ({
  id: `set-of-${quantity}`,
  name: quantity === 1 ? "BHULLEA H₂O, single bottle" : `BHULLEA H₂O, set of ${quantity}`,
  quantity,
  price: quantity * UNIT_PRICE,
  description,
}));

export const formatPrice = (rupees: number) => `₹${rupees.toLocaleString("en-IN")}`;
