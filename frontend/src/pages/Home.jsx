import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, title: "Headphones", price: 99 },
  { id: 2, title: "Shoes", price: 149 },
  { id: 3, title: "Watch", price: 199 }
];

export default function Home() {
  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h2 className="text-3xl font-bold mb-6">Products</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}