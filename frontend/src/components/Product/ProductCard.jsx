import { Heart, ShoppingBag, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { useContext, useState } from "react";

import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const { addToWishlist, removeFromWishlist, isInWishlist } =
    useContext(WishlistContext);

  const [added, setAdded] = useState(false);

  const liked = isInWishlist(product._id);

  // ================= IMAGE URL =================

  const imageUrl = product.image
    ? product.image.startsWith("http")
      ? product.image
      : `http://localhost:8000${
          product.image.startsWith("/") ? product.image : `/${product.image}`
        }`
    : "/images/product-placeholder.jpg";

  // ================= ADD TO CART =================

  const handleAddToCart = () => {
    if (!product?._id) return;

    addToCart(product);

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  // ================= WISHLIST =================

  const handleWishlist = () => {
    if (liked) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="group relative w-full">
      {/* ================= IMAGE ================= */}

      <div className="relative aspect-[4/4.6] overflow-hidden bg-[#eeeeec]">
        <Link to={`/shop/${product._id}`} className="block h-full w-full">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-contain p-2 transition-transform duration-700 ease-out group-hover:scale-110"
          />
        </Link>

        {/* ================= WISHLIST ================= */}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label="Add to wishlist"
          className={`absolute top-2 right-2 z-20 flex h-7 w-7 items-center justify-center rounded-full transition-all duration-300 ${
            liked
              ? "bg-black text-white"
              : "bg-white/90 text-black hover:bg-black hover:text-white sm:opacity-0 sm:group-hover:opacity-100"
          }`}
        >
          <Heart
            size={13}
            strokeWidth={1.7}
            fill={liked ? "currentColor" : "none"}
          />
        </button>

        {/* ================= ADD TO CART ================= */}

        <button
          type="button"
          onClick={handleAddToCart}
          className={`absolute right-0 bottom-0 left-0 z-30 flex items-center justify-center gap-1.5 py-2.5 text-[8px] font-semibold tracking-[0.18em] text-white uppercase transition-all duration-300 ${
            added
              ? "translate-y-0 bg-green-600"
              : "translate-y-full bg-black group-hover:translate-y-0"
          }`}
        >
          {added ? (
            <>
              <Check size={13} strokeWidth={3} />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag size={12} strokeWidth={1.8} />
              <span>Add to Cart</span>
            </>
          )}
        </button>
      </div>

      {/* ================= PRODUCT INFO ================= */}

      <div className="pt-2.5">
        {/* CATEGORY */}

        <p className="mb-1 text-[8px] font-medium tracking-[0.15em] text-neutral-400 uppercase">
          {product.category?.name || "Collection"}
        </p>

        {/* PRODUCT NAME */}

        <Link
          to={`/shop/${product._id}`}
          className="block truncate text-[12px] leading-4 font-semibold tracking-[0.02em] text-neutral-800 uppercase transition-colors hover:text-[#a8895e]"
        >
          {product.name}
        </Link>

        {/* PRICE */}

        <p className="mt-1 text-[13px] leading-4 font-semibold text-neutral-900">
          NPR {Number(product.price || 0).toLocaleString()}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
