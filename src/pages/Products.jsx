

import { useEffect, useMemo, useState } from "react";

// const API_URL = "http://localhost:3000/api/products";
const API_URL = "https://aarise5-backend.onrender.com/api/products";
const CART_KEY = "aariseCart";

const filters = [
  { label: "All Products", value: "all" },
  { label: "Home Exercise", value: "home-exercise" },
  { label: "Sports", value: "sports" },
  { label: "Protein", value: "protein" },
];

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN")}`;

function getImage(product) {
  const image = String(product.image || "").trim();
  if (!image) return "";

  const filename = image.split("/").pop();

  if (/^aarise5-product-\d+\.(jpg|jpeg|png|webp)$/i.test(filename)) {
    return `/images/products/${filename}`;
  }

  if (/^https?:\/\//i.test(image)) return image;
  return image.startsWith("/") ? image : `/${image}`;
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export default function Products() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(readCart);
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const result = await response.json();
        const list = Array.isArray(result)
          ? result
          : Array.isArray(result.products)
            ? result.products
            : [];

        setProducts(
          list.filter(
            (product) => product.name !== "AARISE Test Dumbbell Set"
          )
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(
            "Products could not load. Please check your backend and try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, []);

  function saveCart(updatedCart) {
    setCart(updatedCart);
    localStorage.setItem(CART_KEY, JSON.stringify(updatedCart));
  }

  const cartCount = cart.reduce(
    (total, item) => total + Number(item.quantity || 1),
    0
  );

  const cartTotal = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesSearch =
        !term ||
        String(product.name || "").toLowerCase().includes(term) ||
        String(product.description || "").toLowerCase().includes(term);

      return matchesCategory && matchesSearch;
    });
  }, [products, category, search]);

  function addToCart(product) {
    if (Number(product.stock) <= 0) {
      setNotice("Sorry, this product is out of stock.");
      return;
    }

    const existing = cart.find(
      (item) =>
        String(item.productId || item._id) === String(product._id)
    );

    if (existing) {
      if (Number(existing.quantity || 1) >= Number(product.stock)) {
        setNotice("You have reached the available stock limit.");
        return;
      }

      saveCart(
        cart.map((item) =>
          String(item.productId || item._id) === String(product._id)
            ? { ...item, quantity: Number(item.quantity || 1) + 1 }
            : item
        )
      );
    } else {
      saveCart([
        ...cart,
        { ...product, productId: product._id, quantity: 1 },
      ]);
    }

    setNotice(`${product.name} added to your cart.`);
  }

  function changeQuantity(item, amount) {
    const id = String(item.productId || item._id);
    const newQuantity = Number(item.quantity || 1) + amount;

    if (newQuantity <= 0) {
      removeFromCart(id);
      return;
    }

    const product = products.find(
      (product) => String(product._id) === id
    );

    const availableStock = Number(product?.stock ?? item.stock ?? 999999);

    if (newQuantity > availableStock) {
      setNotice("You have reached the available stock limit.");
      return;
    }

    saveCart(
      cart.map((cartItem) =>
        String(cartItem.productId || cartItem._id) === id
          ? { ...cartItem, quantity: newQuantity }
          : cartItem
      )
    );
  }

  function removeFromCart(id) {
    saveCart(
      cart.filter(
        (item) => String(item.productId || item._id) !== String(id)
      )
    );
    setNotice("Product removed from your cart.");
  }

  return (
    <main className="min-h-screen bg-[#f5f5f5] text-zinc-900">
      {/* Store header */}
      <header className="sticky top-0 z-30 border-b border-zinc-800 bg-black text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="/products" className="shrink-0">
            <span className="text-2xl font-black tracking-tight">
              AARISE <span className="text-orange-500">5</span>
            </span>
            <span className="hidden text-xs text-zinc-400 sm:block">
              FITNESS STORE
            </span>
          </a>

          <div className="hidden max-w-xl flex-1 sm:block">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search equipment, sports, protein..."
              aria-label="Search products"
              className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-white outline-none focus:border-orange-500"
            />
          </div>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="relative flex shrink-0 items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 font-bold text-white transition hover:bg-orange-600"
            aria-label={`Open shopping cart, ${cartCount} items`}
          >
            <span className="text-xl">🛒</span>
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-6 min-w-6 items-center justify-center rounded-full bg-white px-1 text-xs font-black text-orange-600">
              {cartCount}
            </span>
          </button>
        </div>

        <div className="px-4 pb-3 sm:hidden">
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-white outline-none focus:border-orange-500"
          />
        </div>
      </header>

      {/* Store banner */}
      <section className="bg-gradient-to-r from-black via-zinc-900 to-orange-950 px-4 py-12 text-center text-white sm:py-16">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-orange-400">
          Your fitness. Your strength.
        </p>
        <h1 className="text-3xl font-black uppercase sm:text-5xl">
          Shop <span className="text-orange-500">AARISE 5</span>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm text-zinc-300 sm:text-base">
          Fitness equipment, sports essentials and nutrition for your next level.
        </p>
        <p className="mt-4 text-sm text-zinc-300">
          <span className="font-bold text-orange-400">
            {products.length}
          </span>{" "}
          products available
        </p>
      </section>

      {/* Product catalogue */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Explore Products
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Find the right gear for your goals.
            </p>
          </div>
          <p className="text-sm text-zinc-500">
            {filteredProducts.length} item(s)
          </p>
        </div>

        <div className="mb-7 flex gap-2 overflow-x-auto pb-2">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setCategory(filter.value)}
              className={`shrink-0 rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
                category === filter.value
                  ? "border-orange-500 bg-orange-500 text-white"
                  : "border-zinc-300 bg-white text-zinc-700 hover:border-orange-500"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {loading && (
          <p className="py-16 text-center text-zinc-500">
            Loading AARISE 5 products...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-white p-6 text-center text-red-600">
            {error}
            <button
              onClick={() => window.location.reload()}
              className="ml-2 font-bold underline"
            >
              Retry
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="rounded-xl bg-white p-12 text-center">
            <h3 className="text-xl font-bold">No products found</h3>
            <p className="mt-2 text-zinc-500">
              Try another search or category.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
              className="mt-4 rounded-lg bg-orange-500 px-5 py-2.5 font-bold text-white"
            >
              Show all products
            </button>
          </div>
        )}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <article
                key={product._id}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative flex h-40 items-center justify-center overflow-hidden bg-zinc-100 sm:h-56">
                  <span className="px-3 text-center text-xs text-zinc-400">
                    Product image unavailable
                  </span>
                  {getImage(product) && (
                    <img
                      src={getImage(product)}
                      alt={product.name}
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                      className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                  <span className="absolute left-2 top-2 rounded bg-black px-2 py-1 text-[10px] font-bold uppercase tracking-wide text-orange-400 sm:text-xs">
                    AARISE 5
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-3 sm:p-4">
                  <p className="text-[10px] font-bold uppercase tracking-wide text-orange-600 sm:text-xs">
                    {String(product.category || "").replace("-", " ")}
                  </p>

                  <h3 className="mt-1 line-clamp-2 min-h-10 text-sm font-bold sm:text-base">
                    {product.name}
                  </h3>

                  <p className="mt-1 line-clamp-2 text-xs leading-5 text-zinc-500 sm:text-sm">
                    {product.description || "AARISE 5 fitness essential."}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-1">
                    <span className="rounded bg-green-50 px-2 py-1 text-xs font-bold text-green-700">
                      ★ {Number(product.rating || 0).toFixed(1)}
                    </span>
                    <span
                      className={`text-[10px] font-medium sm:text-xs ${
                        Number(product.stock) > 0
                          ? "text-green-700"
                          : "text-red-600"
                      }`}
                    >
                      {Number(product.stock) > 0 ? "In stock" : "Out of stock"}
                    </span>
                  </div>

                  <div className="mt-auto pt-4">
                    <p className="text-lg font-black text-zinc-900 sm:text-xl">
                      {money(product.price)}
                    </p>

                    <button
                      type="button"
                      disabled={Number(product.stock) <= 0}
                      onClick={() => addToCart(product)}
                      className="mt-3 w-full rounded-lg bg-orange-500 px-2 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-zinc-300 sm:text-sm"
                    >
                      {Number(product.stock) > 0
                        ? "ADD TO CART +"
                        : "OUT OF STOCK"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Cart drawer and background overlay */}
      {cartOpen && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close cart"
            onClick={() => setCartOpen(false)}
            className="absolute inset-0 h-full w-full bg-black/60"
          />

          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Your shopping cart"
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b px-5 py-4">
              <div>
                <h2 className="text-xl font-black">My Cart</h2>
                <p className="text-sm text-zinc-500">
                  {cartCount} item(s)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-lg px-3 py-2 text-xl hover:bg-zinc-100"
                aria-label="Close shopping cart"
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
                <span className="text-6xl">🛒</span>
                <h3 className="mt-4 text-xl font-bold">
                  Your cart is empty
                </h3>
                <p className="mt-2 text-sm text-zinc-500">
                  Add your favourite fitness products to get started.
                </p>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="mt-5 rounded-lg bg-orange-500 px-5 py-3 font-bold text-white hover:bg-orange-600"
                >
                  Continue shopping
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto p-4">
                  {cart.map((item) => {
                    const id = String(item.productId || item._id);

                    return (
                      <div
                        key={id}
                        className="flex gap-3 rounded-xl border border-zinc-200 p-3"
                      >
                        <img
                          src={getImage(item)}
                          alt={item.name}
                          onError={(event) => {
                            event.currentTarget.style.visibility = "hidden";
                          }}
                          className="h-24 w-24 shrink-0 rounded-lg bg-zinc-100 object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <h3 className="line-clamp-2 text-sm font-bold">
                            {item.name}
                          </h3>
                          <p className="mt-1 font-black text-orange-600">
                            {money(item.price)}
                          </p>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="flex items-center rounded-lg border border-zinc-300">
                              <button
                                type="button"
                                onClick={() => changeQuantity(item, -1)}
                                className="px-3 py-1.5 font-bold hover:bg-zinc-100"
                                aria-label={`Decrease ${item.name} quantity`}
                              >
                                −
                              </button>
                              <span className="min-w-8 text-center text-sm font-bold">
                                {item.quantity || 1}
                              </span>
                              <button
                                type="button"
                                onClick={() => changeQuantity(item, 1)}
                                className="px-3 py-1.5 font-bold hover:bg-zinc-100"
                                aria-label={`Increase ${item.name} quantity`}
                              >
                                +
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(id)}
                              className="text-xs font-semibold text-red-600 hover:underline"
                            >
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t bg-white p-5">
                  <div className="flex justify-between text-sm text-zinc-600">
                    <span>Subtotal</span>
                    <span>{money(cartTotal)}</span>
                  </div>
                  <div className="mt-2 flex justify-between text-lg font-black">
                    <span>Total</span>
                    <span className="text-orange-600">
                      {money(cartTotal)}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-zinc-500">
                    Delivery charges and final order details are confirmed at checkout.
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      setCartOpen(false);
                      setNotice(
                        "Your cart is ready. Checkout will be connected to your AARISE 5 order API next."
                      );
                    }}
                    className="mt-4 w-full rounded-lg bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
                  >
                    CONTINUE TO CHECKOUT
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      saveCart([]);
                      setNotice("Your cart has been cleared.");
                    }}
                    className="mt-2 w-full rounded-lg border border-zinc-300 py-2.5 text-sm font-semibold hover:bg-zinc-100"
                  >
                    Clear cart
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {notice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-3 rounded-xl bg-zinc-900 px-4 py-3 text-sm text-white shadow-xl"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="Dismiss message"
            className="shrink-0 text-orange-400"
          >
            ✕
          </button>
        </div>
      )}

      <footer className="border-t border-zinc-200 bg-black px-4 py-6 text-center text-sm text-zinc-400">
        © {new Date().getFullYear()} AARISE 5 Fitness. Train with purpose.
      </footer>
    </main>
  );
}
