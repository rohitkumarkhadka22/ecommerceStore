import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../../context/CartContext";
import { WishlistContext } from "../../../context/WishlistContext";
import {
  Search,
  UserRound,
  ShoppingCart,
  ChevronDown,
  User,
  Package,
  LogOut,
  Menu,
  X,
  Heart,
} from "lucide-react";
import { Link } from "react-router-dom";
import axios from "axios";

const SERVER_URL = "http://localhost:8000";

function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);

  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);

  // =========================
  // GET USER
  // =========================
  const getStoredUser = () => {
    try {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    } catch (error) {
      console.error("Error reading user:", error);
      return null;
    }
  };

  const [user, setUser] = useState(getStoredUser());

  const [isLoggedIn, setIsLoggedIn] = useState(
    Boolean(localStorage.getItem("token"))
  );

  // =========================
  // FETCH PRODUCTS
  // =========================
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${SERVER_URL}/api/products`);

        console.log("Navbar Products:", response.data);

        const data =
          response.data.products || response.data.data || response.data;

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(
          "Failed to fetch products:",
          error.response?.data || error.message
        );
      }
    };

    fetchProducts();
  }, []);

  // AUTH CHANGE

  useEffect(() => {
    const handleAuthChange = () => {
      setUser(getStoredUser());
      setIsLoggedIn(Boolean(localStorage.getItem("token")));
    };

    window.addEventListener("authChanged", handleAuthChange);

    return () => {
      window.removeEventListener("authChanged", handleAuthChange);
    };
  }, []);

  // LOGOUT

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setUser(null);
    setIsLoggedIn(false);
    setProfileOpen(false);

    window.dispatchEvent(new Event("authChanged"));

    window.location.href = "/";
  };

  // SEARCH RESULTS

  const filteredProducts = products
    .filter((product) =>
      product.name?.toLowerCase().includes(search.toLowerCase())
    )
    .slice(0, 6);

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

  const userName = user?.name || user?.username || user?.fullName || "User";

  const userEmail = user?.email || "";

  // SEARCH CHANGE

  const handleSearchChange = (e) => {
    const value = e.target.value;

    setSearch(value);

    if (value.trim().length > 0) {
      setSearchOpen(true);
    } else {
      setSearchOpen(false);
    }
  };

  // CLOSE SEARCH

  const handleProductClick = () => {
    setSearch("");
    setSearchOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="relative z-50 w-full border-b border-neutral-200 bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        {/* MAIN NAVBAR */}

        <div className="flex h-20 items-center justify-between">
          {/* LOGO */}

          <Link to="/" className="shrink-0">
            <h1 className="text-2xl font-black tracking-tighter text-black sm:text-3xl">
              CULTURE444
            </h1>

            <p className="text-center text-[8px] tracking-[0.35em] text-neutral-500">
              DENIM & CO.
            </p>
          </Link>

          {/* DESKTOP NAVIGATION */}

          <nav className="hidden items-center gap-7 lg:flex">
            <Link
              to="/"
              className="relative text-[11px] font-semibold tracking-widest text-black"
            >
              HOME
              <span className="absolute -bottom-2 left-0 h-px w-full bg-black" />
            </Link>

            <Link
              to="/shop"
              className="text-[11px] font-semibold tracking-widest text-neutral-700 transition hover:text-black"
            >
              SHOP
            </Link>

            <Link
              to="/categories"
              className="text-[11px] font-semibold tracking-widest text-neutral-700 transition hover:text-black"
            >
              CATEGORIES
            </Link>

            <Link
              to="/new-arrivals"
              className="text-[11px] font-semibold tracking-widest text-neutral-700 transition hover:text-black"
            >
              NEW ARRIVALS
            </Link>

            <Link
              to="/about"
              className="text-[11px] font-semibold tracking-widest text-neutral-700 transition hover:text-black"
            >
              ABOUT
            </Link>

            <Link
              to="/contact"
              className="text-[11px] font-semibold tracking-widest text-neutral-700 transition hover:text-black"
            >
              CONTACT
            </Link>
          </nav>

          {/* RIGHT SIDE */}

          <div className="flex items-center gap-3 sm:gap-4">
            {/* DESKTOP SEARCH */}

            <div className="relative hidden sm:block">
              <div className="flex items-center rounded-full bg-neutral-100 px-4">
                <Search
                  size={18}
                  strokeWidth={1.7}
                  className="text-neutral-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  onFocus={() => {
                    if (search.trim()) {
                      setSearchOpen(true);
                    }
                  }}
                  placeholder="Search products"
                  className="w-32 bg-transparent px-2 py-2.5 text-sm text-neutral-800 outline-none placeholder:text-neutral-400 md:w-40"
                />
              </div>

              {/* SEARCH DROPDOWN */}

              {searchOpen && search.trim() && (
                <div className="absolute top-14 right-0 z-100 w-80 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl">
                  {filteredProducts.length > 0 ? (
                    <div className="max-h-96 overflow-y-auto">
                      {filteredProducts.map((product) => (
                        <Link
                          key={product._id}
                          to={`/shop/${product._id}`}
                          onClick={handleProductClick}
                          className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3 transition hover:bg-neutral-50"
                        >
                          {/* PRODUCT IMAGE */}
                          <img
                            src={getImageUrl(product.image)}
                            alt={product.name}
                            className="h-12 w-12 shrink-0 rounded-lg bg-neutral-100 object-cover"
                          />

                          {/* PRODUCT DETAILS */}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-neutral-900">
                              {product.name}
                            </p>

                            <p className="mt-1 text-xs text-neutral-500">
                              Rs. {Number(product.price || 0).toLocaleString()}
                            </p>
                          </div>

                          <span className="text-neutral-400">→</span>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    /* NO RESULTS */
                    <div className="px-5 py-8 text-center">
                      <Search size={24} className="mx-auto text-neutral-300" />

                      <p className="mt-3 text-sm font-medium text-neutral-700">
                        No products found
                      </p>

                      <p className="mt-1 text-xs text-neutral-400">
                        Try another product name
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* CART */}

            <Link
              to="/cart"
              className="relative flex items-center justify-center text-black"
              aria-label="Shopping cart"
            >
              <ShoppingCart size={22} strokeWidth={1.7} />

              <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            </Link>

            {/* WISHLIST */}

            <Link
              to="/wishlist"
              className="relative flex items-center justify-center text-black"
              aria-label="Wishlist"
            >
              <Heart size={22} strokeWidth={1.7} />

              <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white">
                {wishlistCount}
              </span>
            </Link>

            {/* PROFILE */}

            {isLoggedIn && user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 text-left"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-black">
                    <UserRound size={19} strokeWidth={1.7} />
                  </div>

                  <div className="hidden xl:block">
                    <p className="text-[11px] text-neutral-400">Welcome</p>

                    <p className="max-w-30 truncate text-xs font-semibold text-neutral-800">
                      {userName}
                    </p>
                  </div>

                  <ChevronDown
                    size={15}
                    className={`hidden text-neutral-400 transition-transform xl:block ${
                      profileOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* PROFILE DROPDOWN */}
                {profileOpen && (
                  <div className="absolute top-12 right-0 z-50 w-64 overflow-hidden rounded-2xl border border-neutral-100 bg-white shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
                    <div className="border-b border-neutral-100 px-5 py-5">
                      <p className="text-sm font-bold text-neutral-800">
                        {userName}
                      </p>

                      <p className="mt-1 text-xs text-neutral-400">
                        {userEmail}
                      </p>
                    </div>

                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-4 px-5 py-4 text-sm text-neutral-700 transition hover:bg-neutral-50"
                    >
                      <User size={18} strokeWidth={1.7} />

                      <span>My Account</span>
                    </Link>

                    <Link
                      to="/orders"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-4 px-5 py-4 text-sm text-neutral-700 transition hover:bg-neutral-50"
                    >
                      <Package size={18} strokeWidth={1.7} />

                      <span>My Orders</span>
                    </Link>

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full items-center gap-4 border-t border-neutral-100 px-5 py-4 text-left text-sm text-red-500 transition hover:bg-red-50"
                    >
                      <LogOut size={18} strokeWidth={1.7} />

                      <span>Logout</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex h-9 w-9 items-center justify-center rounded-full text-black transition hover:bg-neutral-100"
                aria-label="Login"
              >
                <UserRound size={21} strokeWidth={1.7} />
              </Link>
            )}

            {/* MOBILE MENU BUTTON */}

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="ml-1 text-black lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={23} /> : <Menu size={23} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}

        {mobileOpen && (
          <div className="border-t border-neutral-200 py-4 lg:hidden">
            {/* MOBILE SEARCH */}
            <div className="relative mb-4">
              <div className="flex items-center rounded-full bg-neutral-100 px-4">
                <Search size={18} className="text-neutral-400" />

                <input
                  type="text"
                  value={search}
                  onChange={handleSearchChange}
                  placeholder="Search products"
                  className="w-full bg-transparent px-3 py-3 text-sm outline-none placeholder:text-neutral-400"
                />
              </div>

              {/* MOBILE SEARCH RESULTS */}
              {searchOpen && search.trim() && (
                <div className="absolute top-14 right-0 left-0 z-100 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-xl">
                  {filteredProducts.length > 0 ? (
                    <div className="max-h-80 overflow-y-auto">
                      {filteredProducts.map((product) => (
                        <Link
                          key={product._id}
                          to={`/shop/${product._id}`}
                          onClick={handleProductClick}
                          className="flex items-center gap-3 border-b border-neutral-100 px-4 py-3"
                        >
                          <img
                            src={getImageUrl(product.image)}
                            alt={product.name}
                            className="h-12 w-12 rounded-lg object-cover"
                          />

                          <div className="flex-1">
                            <p className="text-sm font-medium">
                              {product.name}
                            </p>

                            <p className="mt-1 text-xs text-neutral-500">
                              Rs. {Number(product.price || 0).toLocaleString()}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="px-5 py-7 text-center">
                      <p className="text-sm font-medium text-neutral-700">
                        No products found
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* MOBILE NAV */}
            <nav className="flex flex-col">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="border-b border-neutral-100 py-4 text-xs font-semibold tracking-widest"
              >
                HOME
              </Link>

              <Link
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className="border-b border-neutral-100 py-4 text-xs font-semibold tracking-widest"
              >
                SHOP
              </Link>

              <Link
                to="/categories"
                onClick={() => setMobileOpen(false)}
                className="border-b border-neutral-100 py-4 text-xs font-semibold tracking-widest"
              >
                CATEGORIES
              </Link>

              <Link
                to="/new-arrivals"
                onClick={() => setMobileOpen(false)}
                className="border-b border-neutral-100 py-4 text-xs font-semibold tracking-widest"
              >
                NEW ARRIVALS
              </Link>

              <Link
                to="/about"
                onClick={() => setMobileOpen(false)}
                className="border-b border-neutral-100 py-4 text-xs font-semibold tracking-widest"
              >
                ABOUT
              </Link>

              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="py-4 text-xs font-semibold tracking-widest"
              >
                CONTACT
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
