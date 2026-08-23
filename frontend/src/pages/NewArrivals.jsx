import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../api/api";

const SERVER_URL = "http://localhost:8000";

function NewArrivals() {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [displayedFeatured, setDisplayedFeatured] = useState(null);
  const [previousFeatured, setPreviousFeatured] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [loading, setLoading] = useState(true);

  const transitionTimer = useRef(null);

  const VISIBLE_COUNT = 4;

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${SERVER_URL}${image.startsWith("/") ? image : `/${image}`}`;
  };

  // FETCH PRODUCTS

  useEffect(() => {
    let cancelled = false;

    const loadProducts = async () => {
      try {
        const response = await api.get("/products");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.products || [];

        const newArrivalProducts = data.filter(
          (product) => product.is_new_arrival === true
        );

        if (!cancelled) {
          setProducts(newArrivalProducts);
          setCurrentIndex(0);
          setFeaturedIndex(0);

          if (newArrivalProducts.length > 0) {
            setDisplayedFeatured(newArrivalProducts[0]);
          }
        }
      } catch (error) {
        console.error(
          "Failed to fetch new arrivals:",
          error.response?.data || error.message
        );

        if (!cancelled) {
          setProducts([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      cancelled = true;

      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  // SMOOTH FEATURED CHANGE

  useEffect(() => {
    if (products.length <= 1) return;

    const interval = setInterval(() => {
      const nextIndex =
        featuredIndex >= products.length - 1 ? 0 : featuredIndex + 1;

      const nextProduct = products[nextIndex];

      if (!nextProduct || nextProduct._id === displayedFeatured?._id) {
        return;
      }

      setPreviousFeatured(displayedFeatured);

      setIsTransitioning(true);

      transitionTimer.current = setTimeout(() => {
        setFeaturedIndex(nextIndex);
        setDisplayedFeatured(nextProduct);
      }, 80);

      setTimeout(() => {
        setPreviousFeatured(null);
        setIsTransitioning(false);
      }, 1100);
    }, 4000);

    return () => {
      clearInterval(interval);

      if (transitionTimer.current) {
        clearTimeout(transitionTimer.current);
      }
    };
  }, [products, featuredIndex, displayedFeatured]);

  const maxIndex = Math.max(products.length - VISIBLE_COUNT, 0);

  const visibleProducts = products.slice(
    currentIndex,
    currentIndex + VISIBLE_COUNT
  );

  // BOTTOM PRODUCT CONTROLS

  const handleNext = () => {
    if (products.length <= VISIBLE_COUNT) return;

    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  const handlePrevious = () => {
    if (products.length <= VISIBLE_COUNT) return;

    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // LOADING

  if (loading) {
    return (
      <section className="bg-[#f4f3f0] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-350">
          <p className="text-sm text-neutral-500">Loading new arrivals...</p>
        </div>
      </section>
    );
  }

  if (!displayedFeatured) return null;

  return (
    <section className="overflow-hidden bg-[#f4f3f0] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-350">
        {/* TOP FEATURED SECTION  */}

        <div className="grid items-center gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-14">
          {/* LEFT TEXT */}

          <div className="lg:pb-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-12 bg-[#a8895e]" />

              <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-700 uppercase">
                The Latest
              </p>
            </div>

            <h2 className="text-5xl leading-[0.95] font-black tracking-tighter text-neutral-900 uppercase lg:text-6xl">
              New Arrivals
            </h2>

            <p className="mt-6 max-w-65 text-sm leading-7 text-neutral-600">
              Discover the latest pieces from our men's collection, designed for
              effortless everyday style.
            </p>

            {/* COUNTER */}

            <div className="mt-20 flex items-center gap-7">
              <span className="text-sm font-medium tracking-wide text-neutral-800">
                {String(featuredIndex + 1).padStart(2, "0")} /{" "}
                {String(products.length).padStart(2, "0")}
              </span>

              <div className="flex gap-1.5">
                {Array.from({
                  length: Math.min(products.length, 5),
                }).map((_, index) => (
                  <span
                    key={index}
                    className={`h-0.5 transition-all duration-700 ${
                      index === featuredIndex
                        ? "w-7 bg-neutral-900"
                        : "w-5 bg-neutral-300"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* FEATURED PRODUCT */}

          <div className="relative overflow-hidden rounded-lg">
            <div className="relative block h-115 overflow-hidden lg:h-125">
              {/* OLD IMAGE  */}
              {previousFeatured && (
                <div
                  className={`absolute inset-0 z-20 transition-all duration-1000 ease-in-out ${
                    isTransitioning ? "scale-[1.015] opacity-0" : "opacity-0"
                  }`}
                >
                  <img
                    src={getImageUrl(previousFeatured.image)}
                    alt={previousFeatured.name}
                    className="absolute inset-y-0 left-0 h-full w-[94%] object-contain object-left"
                  />

                  <div className="absolute inset-0 bg-black/35" />

                  <div className="absolute inset-y-0 right-0 w-[58%] bg-linear-to-l from-black/75 via-black/45 to-transparent" />
                </div>
              )}

              {/* CURRENT IMAGE  */}

              <Link
                to={`/shop/${displayedFeatured._id}`}
                className={`absolute inset-0 z-10 block transition-all duration-1000 ease-out ${
                  isTransitioning
                    ? "scale-[1.015] opacity-100"
                    : "scale-100 opacity-100"
                }`}
              >
                {/* IMAGE */}

                <img
                  src={getImageUrl(displayedFeatured.image)}
                  alt={displayedFeatured.name}
                  className="absolute inset-y-0 left-0 h-full w-[94%] object-contain object-left"
                />

                {/* DARK OVERLAY */}

                <div className="absolute inset-0 bg-black/35" />

                {/* RIGHT GRADIENT */}

                <div className="absolute inset-y-0 right-0 w-[58%] bg-linear-to-l from-black/75 via-black/45 to-transparent" />

                {/* RIGHT TEXT */}

                <div className="absolute top-1/2 right-6 z-10 w-[43%] max-w-95 -translate-y-1/2 text-white sm:right-8 lg:right-12 lg:w-[40%] xl:right-16">
                  <p className="mb-4 text-[9px] font-semibold tracking-[0.28em] text-[#c6a879] uppercase sm:text-[10px]">
                    Featured Drop
                  </p>

                  <p className="text-[10px] tracking-[0.2em] text-white/75 uppercase sm:text-xs">
                    Drop {String(featuredIndex + 1).padStart(2, "0")}
                  </p>

                  <h3 className="mt-3 max-w-full text-2xl leading-[1.06] font-medium tracking-[-0.02em] uppercase sm:text-3xl lg:text-4xl xl:text-5xl">
                    {displayedFeatured.name}
                  </h3>

                  <p className="mt-4 max-w-67.5 text-xs leading-5 text-white/75 sm:mt-5 sm:text-sm sm:leading-6">
                    Premium comfort.
                    <br />
                    Timeless style.
                  </p>

                  <span className="mt-6 inline-flex items-center gap-3 bg-black/85 px-5 py-3.5 text-[9px] font-semibold tracking-[0.16em] whitespace-nowrap uppercase transition-all duration-300 hover:bg-white hover:text-black sm:mt-7 sm:px-6 sm:py-4 sm:text-[10px]">
                    Shop the Drop
                    <ArrowRight size={15} />
                  </span>
                </div>

                {/* SIDE TEXT */}

                <p className="absolute top-1/2 right-2 hidden -translate-y-1/2 rotate-180 text-[8px] font-semibold tracking-[0.28em] text-white/60 uppercase [writing-mode:vertical-rl] lg:block xl:right-3">
                  New Season. New Standards.
                </p>
              </Link>
            </div>
          </div>
        </div>

        {/* LATEST PIECES HEADER  */}

        <div className="mt-14 mb-6 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-[-0.03em] text-neutral-900 uppercase">
              Latest Pieces
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              The newest additions, curated for you.
            </p>
          </div>

          <div className="flex items-center gap-6">
            <Link
              to="/shop"
              className="hidden items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-neutral-800 uppercase sm:flex"
            >
              View All Products
              <ArrowRight size={15} />
            </Link>

            {products.length > VISIBLE_COUNT && (
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-transparent transition hover:bg-neutral-900 hover:text-white"
                >
                  <ArrowLeft size={17} strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 bg-transparent transition hover:bg-neutral-900 hover:text-white"
                >
                  <ArrowRight size={17} strokeWidth={1.5} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* PRODUCT CARDS */}

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4 lg:gap-6">
          {visibleProducts.map((product) => {
            const finalPrice =
              product.discount > 0
                ? product.price - (product.price * product.discount) / 100
                : product.price;

            return (
              <div key={product._id} className="group">
                <Link
                  to={`/shop/${product._id}`}
                  className="relative block aspect-4/5 overflow-hidden rounded-lg bg-neutral-200"
                >
                  <span className="absolute top-3 left-3 z-10 bg-neutral-950 px-3 py-1.5 text-[9px] font-semibold tracking-[0.15em] text-white uppercase">
                    New
                  </span>

                  <button
                    type="button"
                    onClick={(e) => e.preventDefault()}
                    className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-700 transition hover:scale-105"
                  >
                    <Heart size={17} strokeWidth={1.5} />
                  </button>

                  <img
                    src={getImageUrl(product.image)}
                    alt={product.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                <div className="pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-bold text-neutral-800 uppercase">
                        {product.name}
                      </h3>

                      <p className="mt-1 text-xs text-neutral-500">
                        {product.category?.name || "CULTURE444"}
                      </p>
                    </div>

                    <Link
                      to={`/shop/${product._id}`}
                      className="shrink-0 transition-transform group-hover:translate-x-1"
                    >
                      <ArrowUpRight size={19} strokeWidth={1.5} />
                    </Link>
                  </div>

                  <p className="mt-3 text-sm font-semibold text-neutral-900">
                    Rs. {Math.round(finalPrice).toLocaleString()}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* BOTTOM BENEFITS  */}

        <div className="mt-8 grid grid-cols-1 divide-y divide-neutral-200 rounded-xl border border-neutral-200 bg-white/30 px-6 py-5 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="py-4 sm:px-5 sm:py-0">
            <p className="text-xs font-bold uppercase">New Every Week</p>

            <p className="mt-1 text-xs leading-5 text-neutral-500">
              Fresh styles added regularly.
            </p>
          </div>

          <div className="py-4 sm:px-5 sm:py-0">
            <p className="text-xs font-bold uppercase">Limited Drops</p>

            <p className="mt-1 text-xs leading-5 text-neutral-500">
              Limited pieces. Maximum impact.
            </p>
          </div>

          <div className="py-4 sm:px-5 sm:py-0">
            <p className="text-xs font-bold uppercase">Premium Quality</p>

            <p className="mt-1 text-xs leading-5 text-neutral-500">
              Crafted with care. Built to last.
            </p>
          </div>

          <div className="py-4 sm:px-5 sm:py-0">
            <p className="text-xs font-bold uppercase">Fast Delivery</p>

            <p className="mt-1 text-xs leading-5 text-neutral-500">
              Quick delivery across Nepal.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewArrivals;
