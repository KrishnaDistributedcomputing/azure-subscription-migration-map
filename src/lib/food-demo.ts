export type CatalogProduct = { id: string; name: string; detail: string; price: number; capacity: number };
export type DemoProduct = CatalogProduct & { art: "loaf" | "bun" | "cookie" };
export type DemoOrder = {
  id: string; customer: string; pickup: string; items: Record<string, number>;
  total: number; status: "confirmed" | "packed" | "collected";
};
export type FoodDemoState = {
  title: string; drop: "scheduled" | "open" | "closed"; orders: DemoOrder[];
};
export const demoProducts: DemoProduct[] = [
  { id: "loaf", name: "The everyday sourdough", detail: "Slow fermented. A very good crust.", price: 1200, capacity: 18, art: "loaf" },
  { id: "bun", name: "Brown butter morning buns", detail: "A little cinnamon. A lot of joy.", price: 600, capacity: 24, art: "bun" },
  { id: "cookie", name: "Chocolate chunk cookies", detail: "Crisp edges. Soft middle. Box of four.", price: 1400, capacity: 12, art: "cookie" }
];
export const demoPickups = ["Saturday · 10–11 am", "Saturday · 11 am–12 pm"] as const;
export const pickupCapacity = 8;
export const initialFoodDemo: FoodDemoState = {
  title: "The slow Saturday bake", drop: "open",
  orders: [
    { id: "DEMO-1001", customer: "Alex (fictional)", pickup: demoPickups[0], items: { loaf: 2, bun: 4 }, total: 4800, status: "confirmed" },
    { id: "DEMO-1002", customer: "Sam (fictional)", pickup: demoPickups[1], items: { cookie: 1, loaf: 1 }, total: 2600, status: "packed" },
    { id: "DEMO-1003", customer: "Robin (fictional)", pickup: demoPickups[0], items: { bun: 2 }, total: 1200, status: "collected" }
  ]
};
export const demoMoney = (cents: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(cents / 100);
export function unitsOrdered(state: FoodDemoState, id: string) {
  return state.orders.reduce((sum, order) => sum + (order.items[id] ?? 0), 0);
}
export function cartTotal(cart: Record<string, number>, discounted = false, products: readonly CatalogProduct[] = demoProducts) {
  const subtotal = products.reduce((sum, p) => sum + p.price * (cart[p.id] ?? 0), 0);
  return discounted ? Math.round(subtotal * .9) : subtotal;
}
export function placeDemoOrder(state: FoodDemoState, cart: Record<string, number>, pickup: string, discounted = false, products: readonly CatalogProduct[] = demoProducts): FoodDemoState {
  if (state.drop !== "open") throw new Error("Open the simulated drop before placing a sample order.");
  if (!demoPickups.some(slot => slot === pickup)) throw new Error("Choose a sample pickup window.");
  if (state.orders.filter(order => order.pickup === pickup).length >= pickupCapacity) throw new Error("This sample pickup window is full. Choose another.");
  const entries = Object.entries(cart);
  if (!entries.length || entries.every(([, quantity]) => quantity === 0)) throw new Error("Add at least one item to the demo basket.");
  for (const [id, quantity] of entries) {
    const product = products.find(p => p.id === id);
    if (!product || !Number.isInteger(quantity) || quantity < 0) throw new Error("The demo basket contains an invalid item or quantity.");
    if (quantity > product.capacity - unitsOrdered(state, id)) throw new Error(`Not enough sample stock for ${product.name}. Reduce the quantity.`);
  }
  const order: DemoOrder = {
    id: `DEMO-${1001 + state.orders.length}`, customer: "You (demo guest)", pickup,
    items: Object.fromEntries(entries.filter(([, quantity]) => quantity > 0)),
    total: cartTotal(cart, discounted, products), status: "confirmed"
  };
  return { ...state, orders: [order, ...state.orders] };
}
export function demoSummary(state: FoodDemoState, products: readonly CatalogProduct[] = demoProducts) {
  return {
    orders: state.orders.length,
    sales: state.orders.reduce((sum, order) => sum + order.total, 0),
    items: products.reduce((sum, product) => sum + unitsOrdered(state, product.id), 0),
    ready: state.orders.filter(order => order.status === "packed").length
  };
}

export function advanceDemoOrder(state: FoodDemoState, id: string): FoodDemoState {
  const order = state.orders.find(order => order.id === id);
  if (!order) throw new Error("That sample order is not in this demo.");
  if (order.status === "collected") throw new Error("That sample order has already been collected.");
  return { ...state, orders: state.orders.map(item => item.id === id ? { ...item, status: item.status === "confirmed" ? "packed" : "collected" } : item) };
}

export function batchProjection(productId: string, batch: number, sellThrough: number) {
  const product = demoProducts.find(product => product.id === productId);
  if (!product) throw new Error("Choose a sample product.");
  if (!Number.isInteger(batch) || batch < 1 || batch > 100) throw new Error("Choose a sample batch size between 1 and 100.");
  if (!Number.isInteger(sellThrough) || sellThrough < 0 || sellThrough > 100) throw new Error("Choose a sample sell-through between 0 and 100 percent.");
  const sold = Math.floor(batch * sellThrough / 100);
  return { sold, remaining: batch - sold, value: sold * product.price };
}
