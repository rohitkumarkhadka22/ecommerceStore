import { useEffect, useState } from "react";
import { Sparkles, Clock, Package, Truck } from "lucide-react";
import axios from "axios";
import ProductCard from "./ProductCard";

const FEATURES = [
  {
    icon: Sparkles,
    title: "New every week",
    desc: "Fresh styles added regularly.",
  },
  {
    icon: Clock,
    title: "Limited drops",
    desc: "Limited pieces. Maximum impact.",
  },
  {
    icon: Package,
    title: "Premium quality",
    desc: "Crafted with care. Built to last.",
  },
  {
    icon: Truck,
    title: "Fast delivery",
    desc: "Quick delivery across Nepal.",
  },
];

function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get("http://localhost:8000/api/products");

        console.log("Products from backend:", response.data);

        const data =
          response.data?.products || response.data?.data || response.data;

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch products:", error);
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="bg-[#f4f2ee]">
      {/* NEW ARRIVALS HERO    */}

      <section className="px-5 pt-10 pb-12 sm:px-8 lg:px-10 lg:pt-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[380px_1fr] lg:items-center lg:gap-10">
            {/* LEFT COPY */}
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-8 bg-[#a8895e]" />

                <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
                  New Arrivals
                </p>
              </div>

              <h1 className="text-4xl leading-[1.05] font-bold tracking-[-0.03em] text-neutral-950 uppercase sm:text-5xl">
                Just dropped.
                <br />
                Fresh pieces.
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-500">
                Discover the latest additions to the CULTURE444 collection.
                Designed for the modern man.
              </p>

              <div className="mt-12 flex items-center gap-3">
                <div className="flex h-px w-16 overflow-hidden rounded-full bg-neutral-200">
                  <span className="h-full w-1/2 rounded-full bg-neutral-950" />
                </div>

                <p className="text-[11px] font-medium tracking-wide text-neutral-500 tabular-nums">
                  01 / 12
                </p>
              </div>
            </div>

            {/* FEATURED DROP    */}

            <div className="relative isolate overflow-hidden rounded-2xl">
              <div className="relative aspect-14/7 w-full">
                <img
                  src="/images/hero-men2.jpeg"
                  alt="Featured new arrival"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />

                <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/40 to-black/5" />

                <div className="absolute inset-y-0 left-0 z-10 flex max-w-md flex-col justify-center px-6 sm:px-10 lg:px-12">
                  <p className="text-[10px] font-semibold tracking-[0.3em] text-[#c99a68] uppercase">
                    Featured Drop
                  </p>

                  <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-white/70 uppercase">
                    Drop 01 — New Season
                  </p>

                  <h2 className="mt-2 text-3xl leading-[1.05] font-bold tracking-[-0.02em] text-white uppercase sm:text-4xl">
                    Essential
                    <br />
                    Hoodie
                  </h2>

                  <p className="mt-4 text-sm leading-6 text-white/80">
                    Premium comfort.
                    <br />
                    Timeless style.
                  </p>

                  <a
                    href="/shop/essential-hoodie"
                    className="group mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-neutral-950 px-6 py-3 text-[10px] font-bold tracking-[0.15em] text-white uppercase transition-colors hover:bg-[#c99a68]"
                  >
                    Shop the drop
                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </a>
                </div>

                <p className="absolute top-1/2 right-3 z-10 hidden -translate-y-1/2 rotate-180 text-[9px] font-semibold tracking-[0.3em] text-white/50 uppercase [writing-mode:vertical-rl] sm:block">
                  New season. New standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST PIECES    */}

      <section className="px-5 pb-14 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          {/* HEADER */}
          <div className="mb-7 flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold tracking-[-0.02em] text-neutral-950 uppercase">
                Latest Pieces
              </h2>

              <p className="mt-1 text-sm text-neutral-500">
                The newest additions, curated for you.
              </p>
            </div>

            <div className="flex items-center gap-5">
              <a
                href="/shop"
                className="group hidden items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-neutral-950 uppercase sm:inline-flex"
              >
                View all
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-300 text-sm text-neutral-500 transition-colors hover:border-neutral-950 hover:text-neutral-950"
                >
                  ←
                </button>

                <button
                  type="button"
                  aria-label="Next"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-neutral-950 text-sm text-white transition-colors hover:bg-[#a8895e]"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* LOADING    */}

          {loading && (
            <div className="grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="w-full max-w-60 animate-pulse">
                  <div className="aspect-[4/4.6] bg-neutral-200/70" />

                  <div className="mt-3 h-2.5 w-20 rounded bg-neutral-200/70" />

                  <div className="mt-2 h-3.5 w-32 rounded bg-neutral-200/70" />

                  <div className="mt-2 h-3.5 w-20 rounded bg-neutral-200/70" />
                </div>
              ))}
            </div>
          )}

          {/* ERROR    */}
          {!loading && error && (
            <div className="rounded-xl bg-red-50 px-5 py-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* NO PRODUCTS    */}

          {!loading && !error && products.length === 0 && (
            <div className="py-16 text-center">
              <p className="text-sm text-neutral-500">No products available.</p>
            </div>
          )}

          {/* PRODUCTS   */}

          {!loading && !error && products.length > 0 && (
            <div className="grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
              {products.slice(0, 4).map((product, index) => (
                <div key={product._id} className="w-full max-w-60">
                  {/* PRODUCT IMAGE AREA */}
                  <div className="relative">
                    <ProductCard product={product} />

                    {/* NEW BADGE */}
                    <div className="pointer-events-none absolute top-2 left-2 z-30">
                      <span className="bg-black px-2.5 py-1.5 text-[7px] font-bold tracking-[0.18em] text-white uppercase">
                        New
                      </span>
                    </div>
                  </div>

                  {/* PRODUCT NUMBER */}
                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-[8px] font-bold tracking-[0.18em] text-neutral-400">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="text-[7px] font-medium tracking-[0.18em] text-neutral-400 uppercase">
                      New arrival
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FEATURES BAR   */}

      <section className="px-5 pb-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#e9e5dd] px-6 py-7 sm:px-8 sm:py-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-neutral-300">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-3 lg:pl-8 lg:first:pl-0"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-neutral-800"
                  strokeWidth={1.5}
                />

                <div>
                  <p className="text-[11px] font-bold tracking-widest text-neutral-950 uppercase">
                    {title}
                  </p>

                  <p className="mt-1 text-xs leading-5 text-neutral-500">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProductGrid;
