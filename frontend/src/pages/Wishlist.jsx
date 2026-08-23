import { useContext } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, ShoppingBag } from "lucide-react";

import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

const SERVER_URL = "http://localhost:8000";

function Wishlist() {
  const { wishlist, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const handleAddToCart = (product) => {
    addToCart(product);
  };

  // IMAGE URL

  const getImageUrl = (image) => {
    if (!image) {
      return "/images/product-placeholder.jpg";
    }

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${SERVER_URL}${image.startsWith("/") ? image : `/${image}`}`;
  };

  // EMPTY WISHLIST

  if (wishlist.length === 0) {
    return (
      <main className="min-h-[75vh] bg-[#fafafa]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
          <div className="mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-neutral-200 bg-white">
            <Heart size={38} strokeWidth={1.2} className="text-neutral-700" />
          </div>

          <p className="text-[10px] font-semibold tracking-[0.4em] text-neutral-400">
            CULTURE444
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
            Your wishlist is empty
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-neutral-500">
            Save the pieces you love and come back to them whenever you're
            ready.
          </p>

          <Link
            to="/shop"
            className="group mt-8 flex items-center gap-3 bg-black px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-white transition hover:bg-neutral-800"
          >
            EXPLORE COLLECTION
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fafafa]">
      {/* HEADER */}

      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
          <p className="text-[10px] font-semibold tracking-[0.4em] text-neutral-400">
            CULTURE444 / SAVED ITEMS
          </p>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
                My Wishlist
              </h1>

              <p className="mt-2 text-sm text-neutral-500">
                {wishlist.length} {wishlist.length === 1 ? "item" : "items"}{" "}
                saved
              </p>
            </div>

            <Link
              to="/shop"
              className="flex w-fit items-center gap-2 text-[10px] font-bold tracking-widest text-neutral-600 transition hover:text-black"
            >
              CONTINUE SHOPPING
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {wishlist.map((product) => (
            <article key={product._id} className="group">
              {/* IMAGE */}

              <div className="relative aspect-3/4 overflow-hidden bg-[#f3f3f1]">
                <Link to={`/shop/${product._id}`}>
                  <img
                    src={getImageUrl(product.image)}
                    alt={product.name || "Product"}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </Link>

                {/* WISHLIST BUTTON */}
                <button
                  type="button"
                  onClick={() => removeFromWishlist(product._id)}
                  className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black text-white shadow-sm transition hover:bg-red-600"
                  aria-label="Remove from wishlist"
                >
                  <Heart size={16} fill="currentColor" strokeWidth={1.6} />
                </button>

                {/* ADD TO CART */}
                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="absolute right-0 bottom-0 left-0 flex items-center justify-center gap-2 bg-black py-3.5 text-[9px] font-semibold tracking-[0.2em] text-white uppercase transition hover:bg-neutral-800"
                >
                  <ShoppingBag size={14} strokeWidth={1.8} />
                  Add to Cart
                </button>
              </div>

              {/* PRODUCT INFO */}

              <div className="pt-4">
                {/* CATEGORY */}
                <p className="mb-1.5 text-[9px] tracking-[0.2em] text-neutral-400 uppercase">
                  {typeof product.category === "object"
                    ? product.category?.name || "Uncategorized"
                    : product.category || "Uncategorized"}
                </p>

                <div className="flex items-start justify-between gap-3">
                  <Link
                    to={`/shop/${product._id}`}
                    className="text-sm font-medium text-neutral-900 transition hover:text-[#a8895e]"
                  >
                    {product.name}
                  </Link>

                  <p className="text-sm font-semibold whitespace-nowrap text-neutral-900">
                    Rs. {Number(product.price || 0).toLocaleString()}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Wishlist;
