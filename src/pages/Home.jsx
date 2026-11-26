import { Link } from "react-router-dom";
import useFetch from "../useFetch";
import { Loader, Grid, ProductCard } from "../components.jsx";

export default function Home() {
  const categories = useFetch("/categories");
  const products = useFetch("/products?limit=12");

  return (
    <div>
      <section className="bg-gradient-to-r from-brand to-emerald-400 text-white rounded-2xl p-12 my-4">
        <h1 className="text-4xl font-extrabold">Fresh groceries, delivered fast</h1>
        <p className="my-3">Shop thousands of products across every category.</p>
        <Link to="/products" className="inline-block bg-white text-brand font-bold px-5 py-2 rounded-lg">
          Shop now
        </Link>
      </section>

      <h2 className="text-xl font-extrabold my-4">Shop by category</h2>
      <Loader loading={categories.loading} error={categories.error}>
        {categories.data && (
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.data.data.map((category) => (
              <Link
                key={category._id}
                to={"/categories/" + category._id}
                className="min-w-[140px] bg-white rounded-xl p-2 text-center shadow-sm"
              >
                <img src={category.image} alt={category.name} className="h-28 w-full object-cover rounded" />
                <p className="text-sm mt-1">{category.name}</p>
              </Link>
            ))}
          </div>
        )}
      </Loader>

      <h2 className="text-xl font-extrabold my-4">Popular products</h2>
      <Loader loading={products.loading} error={products.error}>
        {products.data && (
          <Grid items={products.data.data} render={(product) => <ProductCard key={product.id} p={product} />} />
        )}
      </Loader>
    </div>
  );
}