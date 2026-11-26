import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import useFetch from "../useFetch";
import { useApp } from "../store.jsx";
import { Loader, Grid, ProductCard } from "../components.jsx";
import { StarIcon, HeartIcon } from "../icons.jsx";

export function Products({ query = "" }) {
  const { data, loading, error } = useFetch("/products?limit=40" + query);
  const [search, setSearch] = useState("");

  const products =
    data?.data.filter((product) => product.title.toLowerCase().includes(search.toLowerCase())) || [];

  return (
    <div>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Search products..."
        className="w-full border rounded-lg px-4 py-2 mb-4"
      />
      <Loader loading={loading} error={error}>
        {products.length ? (
          <Grid items={products} render={(product) => <ProductCard key={product.id} p={product} />} />
        ) : (
          <p className="text-center py-10">No products found.</p>
        )}
      </Loader>
    </div>
  );
}

export function ProductDetails() {
  const { id } = useParams();
  const { data, loading, error } = useFetch("/products/" + id);
  const { addCart, toggleWish, wish } = useApp();
  const [selectedImage, setSelectedImage] = useState(null);
  const product = data?.data;

  return (
    <Loader loading={loading} error={error}>
      {product && (
        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-xl p-6 mt-4">
          <div>
            <img
              src={selectedImage || product.imageCover}
              alt={product.title}
              className="w-full h-96 object-contain"
            />
            <div className="flex gap-2 mt-2">
              {product.images.map((image) => (
                <img
                  key={image}
                  src={image}
                  alt=""
                  onClick={() => setSelectedImage(image)}
                  className="w-16 h-16 object-cover rounded cursor-pointer border"
                />
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-2xl font-extrabold">{product.title}</h1>
            <p className="text-gray-600">{product.description}</p>
            <p className="text-sm">
              Category:{" "}
              <Link className="text-brand" to={"/categories/" + product.category._id}>
                {product.category.name}
              </Link>
              {" · "}Brand:{" "}
              <Link className="text-brand" to={"/brands/" + product.brand._id}>
                {product.brand.name}
              </Link>
            </p>
            <p className="flex items-center gap-3 text-xl font-bold">
              {product.price} EGP
              <span className="inline-flex items-center gap-1 text-sm font-normal">
                <StarIcon className="w-4 h-4 text-yellow-400" />
                {product.ratingsAverage}
              </span>
            </p>
            <div className="flex items-center gap-3">
              <button onClick={() => addCart(product.id)} className="bg-brand text-white px-6 py-2 rounded">
                Add to cart
              </button>
              <button
                onClick={() => toggleWish(product.id)}
                className={wish.includes(product.id) ? "text-red-500" : "text-gray-300"}
                aria-label="Wishlist"
              >
                <HeartIcon className="w-8 h-8" />
              </button>
            </div>
          </div>
        </div>
      )}
    </Loader>
  );
}

export function List({ kind }) {
  const { data, loading, error } = useFetch("/" + kind);

  return (
    <Loader loading={loading} error={error}>
      {data && (
        <Grid
          items={data.data}
          render={(item) => (
            <Link
              key={item._id}
              to={`/${kind}/${item._id}`}
              className="bg-white rounded-xl p-3 text-center shadow-sm hover:shadow-md"
            >
              <img src={item.image} alt={item.name} className="h-40 w-full object-contain" />
              <p className="font-semibold mt-2">{item.name}</p>
            </Link>
          )}
        />
      )}
    </Loader>
  );
}

export function Detail({ kind }) {
  const { id } = useParams();
  const { data, loading, error } = useFetch(`/${kind}/${id}`);
  const item = data?.data;
  const filterName = kind === "brands" ? "brand" : "category[in]";

  return (
    <div>
      <Loader loading={loading} error={error}>
        {item && (
          <div className="flex items-center gap-4 bg-white rounded-xl p-5 mb-4">
            <img src={item.image} alt={item.name} className="h-24" />
            <h1 className="text-3xl font-extrabold text-brand">{item.name}</h1>
          </div>
        )}
      </Loader>
      <Products key={id} query={`&${filterName}=${id}`} />
    </div>
  );
}