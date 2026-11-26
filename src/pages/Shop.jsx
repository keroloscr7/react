import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../api";
import useFetch from "../useFetch";
import { useApp } from "../store.jsx";
import { Loader, Grid, ProductCard } from "../components.jsx";
import Form from "../Form.jsx";

export function Cart() {
  const { data, loading, error, setData } = useFetch("/cart");
  const { refresh, toast } = useApp();
  const cart = data?.data;

  const updateCart = async (apiCall) => {
    try {
      const response = await apiCall();
      setData(response.data);
      refresh();
    } catch {
      toast("Action failed");
    }
  };

  const clearCart = async () => {
    await api.delete("/cart");
    setData({ data: { products: [], totalCartPrice: 0 } });
    refresh();
  };

  const changeCount = (productId, count) =>
    updateCart(() => api.put("/cart/" + productId, { count }));

  const removeItem = (productId) =>
    updateCart(() => api.delete("/cart/" + productId));

  return (
    <Loader loading={loading} error={error}>
      {cart &&
        (cart.products.length ? (
          <div className="bg-white rounded-xl p-5 mt-4">
            <div className="flex justify-between mb-3">
              <h1 className="text-2xl font-extrabold">Your cart</h1>
              <button onClick={clearCart} className="text-red-600">
                Clear cart
              </button>
            </div>

            {cart.products.map((item) => (
              <div key={item._id} className="flex items-center gap-4 border-b py-3">
                <img
                  src={item.product.imageCover}
                  alt={item.product.title}
                  className="w-20 h-20 object-contain"
                />

                <div className="flex-1">
                  <p className="font-semibold">{item.product.title}</p>
                  <p>{item.price} EGP</p>
                  <button
                    onClick={() => removeItem(item.product.id)}
                    className="text-red-600 text-sm"
                  >
                    Remove
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => changeCount(item.product.id, item.count - 1)}
                    disabled={item.count <= 1}
                    className="border w-8 h-8 rounded disabled:opacity-40"
                  >
                    −
                  </button>
                  <span>{item.count}</span>
                  <button
                    onClick={() => changeCount(item.product.id, item.count + 1)}
                    className="border w-8 h-8 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}

            <p className="text-xl font-bold mt-4">Total: {cart.totalCartPrice} EGP</p>
            <Link
              to={"/checkout/" + (data.cartId || cart._id)}
              className="inline-block mt-3 bg-brand text-white px-6 py-2 rounded"
            >
              Checkout
            </Link>
          </div>
        ) : (
          <p className="text-center py-20">
            Your cart is empty.{" "}
            <Link to="/products" className="text-brand">
              Browse products
            </Link>
          </p>
        ))}
    </Loader>
  );
}

export function Wishlist() {
  const { data, loading, error } = useFetch("/wishlist");
  const { wish } = useApp();
  const products = data?.data.filter((product) => wish.includes(product.id)) || [];

  return (
    <Loader loading={loading} error={error}>
      {products.length ? (
        <Grid items={products} render={(product) => <ProductCard key={product.id} p={product} />} />
      ) : (
        <p className="text-center py-20">Your wishlist is empty.</p>
      )}
    </Loader>
  );
}

export function Checkout() {
  const { cartId } = useParams();
  const navigate = useNavigate();
  const { refresh, toast } = useApp();
  const [paymentMethod, setPaymentMethod] = useState("cash");

  const placeOrder = async (shippingAddress) => {
    const body = { shippingAddress };

    if (paymentMethod === "cash") {
      await api.post("/orders/" + cartId, body);
      await refresh();
      toast("Order placed");
      navigate("/orders");
    } else {
      const response = await api.post(
        `/orders/checkout-session/${cartId}?url=${window.location.origin}`,
        body,
      );
      window.location.href = response.data.session.url;
    }
  };

  return (
    <ShippingForm
      paymentMethod={paymentMethod}
      setPaymentMethod={setPaymentMethod}
      onSubmit={placeOrder}
    />
  );
}

function ShippingForm({ paymentMethod, setPaymentMethod, onSubmit }) {
  const fields = [
    ["details", "Address"],
    ["phone", "Phone", "tel"],
    ["city", "City"],
  ];

  const paymentOptions = (
    <div className="flex gap-4">
      {["cash", "online"].map((method) => (
        <label key={method}>
          <input
            type="radio"
            checked={paymentMethod === method}
            onChange={() => setPaymentMethod(method)}
          />{" "}
          {method === "cash" ? "Cash on delivery" : "Online payment"}
        </label>
      ))}
    </div>
  );

  return (
    <Form
      title="Shipping details"
      fields={fields}
      onSubmit={onSubmit}
      submitLabel={paymentMethod === "cash" ? "Place order" : "Pay online"}
      extraTop={paymentOptions}
    />
  );
}

export function Orders() {
  const { userId } = useApp();
  const { data, loading, error } = useFetch("/orders/user/" + userId);

  return (
    <Loader loading={loading} error={error}>
      {data &&
        (data.length ? (
          <div className="space-y-4 mt-4">
            {data.map((order) => (
              <div key={order._id} className="bg-white rounded-xl p-4">
                <div className="flex justify-between text-sm mb-2">
                  <b>Order #{order.id}</b>
                  <span>
                    {order.paymentMethodType} · {order.isPaid ? "Paid" : "Not paid"} ·{" "}
                    {order.isDelivered ? "Delivered" : "On the way"}
                  </span>
                </div>

                <div className="flex gap-2 overflow-x-auto">
                  {order.cartItems.map((item) => (
                    <img
                      key={item._id}
                      src={item.product.imageCover}
                      alt=""
                      className="w-16 h-16 object-contain"
                    />
                  ))}
                </div>

                <p className="font-bold mt-2">Total: {order.totalOrderPrice} EGP</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center py-20">No orders yet.</p>
        ))}
    </Loader>
  );
}