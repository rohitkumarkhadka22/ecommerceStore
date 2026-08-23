import { useEffect, useState, useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, ShoppingBag, Plus, Minus } from "lucide-react";

import api from "../../api/api";
import { CartContext } from "../../context/CartContext";
import { WishlistContext } from "../../context/WishlistContext";

function ProductById() {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);
  const { wishlist, addToWishlist, removeFromWishlist } =
    useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // ZOOM

  const [isZoomed, setIsZoomed] = useState(false);

  const [zoomPosition, setZoomPosition] = useState({
    x: 50,
    y: 50,
  });

  // IMAGE URL

  const getImageUrl = (image) => {
    if (!image) return "/images/product-placeholder.jpg";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `http://localhost:8000${
      image.startsWith("/") ? image : `/${image}`
    }`;
  };

  // FETCH PRODUCT

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await api.get(`/products/${id}`);

        const data = response.data.product || response.data;

        setProduct(data);
      } catch (error) {
        console.error(
          "Failed to fetch product:",
          error.response?.data || error.message
        );

        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // LOADING

  if (loading) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-[#fafafa]">
        <div className="text-center">
          <p className="text-[10px] font-semibold tracking-[0.35em] text-neutral-400">
            CULTURE444
          </p>

          <h1 className="mt-3 text-xl font-semibold text-neutral-800">
            Loading product...
          </h1>
        </div>
      </main>
    );
  }

  // NOT FOUND

  if (!product) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-[#fafafa] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-neutral-900">
            Product not found
          </h1>

          <p className="mt-3 text-sm text-neutral-500">
            This product may have been removed or is no longer available.
          </p>

          <Link
            to="/shop"
            className="mt-7 inline-flex items-center gap-2 bg-black px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-white uppercase"
          >
            <ArrowLeft size={15} />
            Back to Shop
          </Link>
        </div>
      </main>
    );
  }

  // WISHLIST

  const isWishlisted = wishlist.some((item) => item._id === product._id);

  const handleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product._id);
    } else {
      addToWishlist(product);
    }
  };

  // CART

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }

    setAdded(true);

    setTimeout(() => {
      setAdded(false);
    }, 1200);
  };

  // QUANTITY

  const increaseQuantity = () => {
    if (product.stock && quantity >= product.stock) return;

    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // CATEGORY

  const categoryName =
    typeof product.category === "object"
      ? product.category?.name
      : product.category;

  // PRICE

  const price = Number(product.price || 0);
  const discount = Number(product.discount || 0);

  const discountedPrice =
    discount > 0 ? price - (price * discount) / 100 : price;

  // ZOOM POSITION

  const handleImageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setZoomPosition({
      x: Math.max(0, Math.min(100, x)),
      y: Math.max(0, Math.min(100, y)),
    });
  };

  return (
    <main className="min-h-screen bg-[#fafafa]">
      {/* BREADCRUMB */}

      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5 sm:px-8">
          <div className="flex items-center gap-2 text-[10px] font-medium tracking-wider text-neutral-400 uppercase">
            <Link to="/" className="hover:text-black">
              Home
            </Link>

            <span>/</span>

            <Link to="/shop" className="hover:text-black">
              Shop
            </Link>

            <span>/</span>

            <span className="truncate text-neutral-800">{product.name}</span>
          </div>
        </div>
      </section>

      {/* PRODUCT DETAIL */}

      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* IMAGE */}

          <div className="relative">
            <div
              className="relative aspect-4/5 cursor-crosshair overflow-hidden bg-[#f1f1ef]"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleImageMove}
            >
              <img
                src={getImageUrl(product.image)}
                alt={product.name}
                className="h-full w-full object-cover"
              />

              {/* DISCOUNT */}
              {discount > 0 && (
                <div className="absolute top-5 left-5 z-20 bg-black px-4 py-2 text-[9px] font-bold tracking-[0.2em] text-white uppercase">
                  {discount}% OFF
                </div>
              )}

              {/* WISHLIST */}
              <button
                type="button"
                onClick={handleWishlist}
                className={`absolute top-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full shadow-sm transition ${
                  isWishlisted
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-black hover:text-white"
                }`}
                aria-label="Wishlist"
              >
                <Heart
                  size={19}
                  strokeWidth={1.6}
                  fill={isWishlisted ? "currentColor" : "none"}
                />
              </button>
            </div>

            {/* COMPACT ZOOM WINDOW */}

            {isZoomed && (
              <div className="absolute top-0 left-[calc(100%+14px)] z-50 hidden h-65 w-65 overflow-hidden rounded-sm border border-neutral-200 bg-white shadow-xl lg:block">
                <img
                  src={getImageUrl(product.image)}
                  alt={`${product.name} zoom`}
                  className="absolute max-w-none"
                  style={{
                    width: "200%",
                    height: "200%",
                    left: `${50 - zoomPosition.x * 2}%`,
                    top: `${50 - zoomPosition.y * 2}%`,
                  }}
                />
              </div>
            )}
          </div>

          {/* PRODUCT INFO */}

          <div className="flex flex-col justify-center">
            {/* CATEGORY */}
            <p className="text-[10px] font-bold tracking-[0.3em] text-[#a8895e] uppercase">
              {categoryName || "CULTURE444"}
            </p>

            {/* NAME */}
            <h1 className="mt-4 text-4xl leading-tight font-black tracking-[-0.03em] text-neutral-950 sm:text-5xl">
              {product.name}
            </h1>

            {/* PRICE */}
            <div className="mt-6 flex items-center gap-4">
              <p className="text-2xl font-bold text-neutral-950">
                Rs. {discountedPrice.toLocaleString()}
              </p>

              {discount > 0 && (
                <p className="text-lg text-neutral-400 line-through">
                  Rs. {price.toLocaleString()}
                </p>
              )}
            </div>

            {/* STOCK */}
            <div className="mt-5">
              {product.stock > 0 ? (
                <p className="text-xs font-medium text-green-600">
                  ✓ In Stock — {product.stock} available
                </p>
              ) : (
                <p className="text-xs font-medium text-red-500">Out of Stock</p>
              )}
            </div>

            {/* LINE */}
            <div className="my-8 h-px bg-neutral-200" />

            {/* DESCRIPTION */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                Description
              </p>

              <p className="mt-4 text-sm leading-7 text-neutral-600">
                {product.description ||
                  "A premium piece from the CULTURE444 collection, designed with quality, comfort and modern style in mind."}
              </p>
            </div>

            {/* QUANTITY */}
            {product.stock > 0 && (
              <div className="mt-8">
                <p className="mb-3 text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                  Quantity
                </p>

                <div className="flex w-fit items-center border border-neutral-300 bg-white">
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    className="flex h-12 w-12 items-center justify-center transition hover:bg-neutral-100"
                  >
                    <Minus size={16} />
                  </button>

                  <span className="flex h-12 w-12 items-center justify-center border-x border-neutral-300 text-sm font-semibold">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={increaseQuantity}
                    className="flex h-12 w-12 items-center justify-center transition hover:bg-neutral-100"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            )}

            {/* BUTTONS */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!product.stock || product.stock <= 0}
                className={`flex flex-1 items-center justify-center gap-3 px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-white uppercase transition-all duration-300 ${
                  added ? "bg-green-600" : "bg-black hover:bg-neutral-800"
                } disabled:cursor-not-allowed disabled:bg-neutral-300`}
              >
                <ShoppingBag size={17} strokeWidth={1.7} />

                {product.stock > 0
                  ? added
                    ? "Added to Cart ✓"
                    : "Add to Cart"
                  : "Out of Stock"}
              </button>

              <button
                type="button"
                onClick={handleWishlist}
                className="flex items-center justify-center gap-3 border border-neutral-300 bg-white px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-neutral-900 uppercase transition hover:border-black"
              >
                <Heart
                  size={17}
                  strokeWidth={1.7}
                  fill={isWishlisted ? "currentColor" : "none"}
                />

                {isWishlisted ? "Saved" : "Wishlist"}
              </button>
            </div>

            {/* PRODUCT DETAILS */}
            <div className="mt-10 border-t border-neutral-200">
              <div className="flex items-center justify-between border-b border-neutral-200 py-5">
                <span className="text-[10px] font-bold tracking-[0.15em] text-neutral-500 uppercase">
                  Category
                </span>

                <span className="text-sm font-medium text-neutral-900">
                  {categoryName || "N/A"}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-neutral-200 py-5">
                <span className="text-[10px] font-bold tracking-[0.15em] text-neutral-500 uppercase">
                  Availability
                </span>

                <span className="text-sm font-medium text-neutral-900">
                  {product.stock > 0 ? "Available" : "Sold Out"}
                </span>
              </div>

              <div className="flex items-center justify-between py-5">
                <span className="text-[10px] font-bold tracking-[0.15em] text-neutral-500 uppercase">
                  Product ID
                </span>

                <span className="max-w-40 truncate text-xs text-neutral-500">
                  {product._id}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BACK TO SHOP */}

      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.2em] text-neutral-600 uppercase transition hover:text-black"
          >
            <ArrowLeft size={15} />
            Continue Shopping
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ProductById;
