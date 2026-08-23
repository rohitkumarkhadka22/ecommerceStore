import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Minus,
  Plus,
  X,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";
import { CartContext } from "../context/CartContext";

const COUNTRIES = [
  { code: "+977", country: "Nepal", flag: "🇳🇵" },
  { code: "+91", country: "India", flag: "🇮🇳" },
  { code: "+1", country: "United States", flag: "🇺🇸" },
  { code: "+44", country: "United Kingdom", flag: "🇬🇧" },
  { code: "+61", country: "Australia", flag: "🇦🇺" },
  { code: "+86", country: "China", flag: "🇨🇳" },
  { code: "+971", country: "UAE", flag: "🇦🇪" },
  { code: "+65", country: "Singapore", flag: "🇸🇬" },
  { code: "+81", country: "Japan", flag: "🇯🇵" },
  { code: "+49", country: "Germany", flag: "🇩🇪" },
];

function CartSection() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  const [country, setCountry] = useState(COUNTRIES[0]);

  // SHIPPING INFORMATION

  const [shippingData, setShippingData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [error, setError] = useState("");

  const safeCart = Array.isArray(cart) ? cart : [];

  // TOTALS

  const subtotal = safeCart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 1),
    0
  );

  const shipping = safeCart.length > 0 ? 150 : 0;
  const insurance = Math.round(subtotal * 0.02);
  const vat = Math.round(subtotal * 0.13);
  const grandTotal = subtotal + shipping + insurance + vat;

  // NAME

  const handleNameChange = (e) => {
    setShippingData((current) => ({
      ...current,
      name: e.target.value,
    }));

    setError("");
  };

  // EMAIL

  const handleEmailChange = (e) => {
    setShippingData((current) => ({
      ...current,
      email: e.target.value,
    }));

    setError("");
  };

  // PHONE

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 15);

    setShippingData((current) => ({
      ...current,
      phone: value,
    }));

    setError("");
  };

  // COUNTRY

  const handleCountryChange = (e) => {
    const selectedCountry = COUNTRIES.find(
      (item) => item.code === e.target.value
    );

    if (!selectedCountry) return;

    setCountry(selectedCountry);

    // Country change हुँदा phone reset
    setShippingData((current) => ({
      ...current,
      phone: "",
    }));

    setError("");
  };

  // CHECKOUT VALIDATION

  const handleCheckout = () => {
    setError("");

    // CART CHECK
    if (safeCart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    // FULL NAME
    if (!shippingData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    // EMAIL
    if (!shippingData.email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    // EMAIL VALIDATION
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(shippingData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // COUNTRY
    if (!country || !country.country) {
      setError("Please select your country.");
      return;
    }

    // PHONE
    if (!shippingData.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    // PHONE VALIDATION
    if (shippingData.phone.length < 6) {
      setError("Please enter a valid phone number.");
      return;
    }

    // SAVE CHECKOUT DATA

    const checkoutData = {
      name: shippingData.name.trim(),
      email: shippingData.email.trim(),
      country: country.country,
      countryCode: country.code,
      phone: shippingData.phone.trim(),
      fullPhone: `${country.code}${shippingData.phone.trim()}`,
    };

    localStorage.setItem("checkoutData", JSON.stringify(checkoutData));

    // GO TO PLACE ORDER PAGE
    navigate("/checkout");
  };

  return (
    <section className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
      {/* EMPTY CART */}

      {safeCart.length === 0 ? (
        <div className="flex min-h-[50vh] flex-col items-center justify-center text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100">
            <span className="text-3xl">🛒</span>
          </div>

          <h2 className="text-2xl font-bold text-neutral-900">
            Your cart is empty
          </h2>

          <p className="mt-2 text-sm text-neutral-500">
            Looks like you haven't added anything to your cart yet.
          </p>

          <Link
            to="/shop"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Continue Shopping
            <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <>
          {/* CART ITEMS */}

          <div className="space-y-3">
            {safeCart.map((item) => {
              const categoryName =
                typeof item.category === "object"
                  ? item.category?.name
                  : item.category;

              const imageUrl = item.image
                ? item.image.startsWith("http")
                  ? item.image
                  : `http://localhost:8000${item.image}`
                : "";

              const quantity = Number(item.quantity || 1);
              const price = Number(item.price || 0);

              return (
                <div
                  key={item._id}
                  className="flex flex-col gap-4 rounded-2xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  {/* IMAGE */}

                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs text-neutral-400">
                        No image
                      </div>
                    )}
                  </div>

                  {/* NAME */}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[15px] font-semibold text-neutral-900">
                      {item.name}
                    </p>

                    <p className="text-xs text-neutral-400">
                      {categoryName || "Category"}
                    </p>
                  </div>

                  {/* PRICE */}

                  <div className="sm:min-w-27.5">
                    <p className="text-[11px] text-neutral-400">Price</p>

                    <p className="text-sm font-semibold text-blue-600">
                      Rs {price.toLocaleString()}
                    </p>
                  </div>

                  {/* QUANTITY */}

                  <div className="sm:min-w-27.5">
                    <p className="mb-1 text-[11px] text-neutral-400">
                      Quantity
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item._id, quantity - 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-white transition hover:bg-neutral-700"
                      >
                        <Minus size={12} />
                      </button>

                      <span className="min-w-4.5 text-center text-sm font-semibold text-blue-600">
                        {quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => updateQuantity(item._id, quantity + 1)}
                        className="flex h-6 w-6 items-center justify-center rounded-full bg-neutral-900 text-white transition hover:bg-neutral-700"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                  </div>

                  {/* TOTAL */}

                  <div className="sm:min-w-27.5">
                    <p className="text-[11px] text-neutral-400">Total</p>

                    <p className="text-sm font-semibold text-blue-600">
                      Rs {(price * quantity).toLocaleString()}
                    </p>
                  </div>

                  {/* REMOVE */}

                  <button
                    type="button"
                    onClick={() => removeFromCart(item._id)}
                    className="flex items-center justify-center gap-1 self-start rounded-full border border-neutral-300 px-4 py-2 text-xs font-semibold text-neutral-800 transition hover:bg-neutral-100 sm:self-center"
                  >
                    <X size={13} />
                    Remove
                  </button>
                </div>
              );
            })}
          </div>

          {/* SHIPPING + PAYMENT */}

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {/* SHIPPING INFORMATION */}

            <div>
              <h3 className="mb-3 text-base font-bold text-neutral-900">
                Shipping Information
              </h3>

              <div className="space-y-3">
                {/* FULL NAME */}

                <input
                  type="text"
                  value={shippingData.name}
                  onChange={handleNameChange}
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-neutral-400"
                />

                {/* EMAIL */}

                <input
                  type="email"
                  value={shippingData.email}
                  onChange={handleEmailChange}
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-neutral-400"
                />

                {/* COUNTRY */}

                <div className="relative">
                  <select
                    value={country.code}
                    onChange={handleCountryChange}
                    className="w-full appearance-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm transition outline-none focus:border-neutral-400"
                  >
                    {COUNTRIES.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.flag} {item.country}
                      </option>
                    ))}
                  </select>

                  <ChevronDown
                    size={15}
                    className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-neutral-400"
                  />
                </div>

                {/* PHONE */}

                <div className="flex overflow-hidden rounded-xl border border-neutral-200 focus-within:border-neutral-400">
                  <div className="flex items-center bg-neutral-50 px-3 text-sm font-medium">
                    {country.flag} {country.code}
                  </div>

                  <input
                    type="tel"
                    inputMode="numeric"
                    value={shippingData.phone}
                    onChange={handlePhoneChange}
                    placeholder="Phone Number"
                    className="min-w-0 flex-1 px-4 py-3 text-sm outline-none"
                  />
                </div>

                {/* ERROR */}

                {error && (
                  <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                    <p className="text-xs font-medium text-red-600">{error}</p>
                  </div>
                )}
              </div>
            </div>

            {/* PAYMENT DETAILS */}

            <div>
              <h3 className="mb-3 text-base font-bold text-neutral-900">
                Payment Details
              </h3>

              <div className="rounded-2xl bg-neutral-50 p-5">
                <div className="mb-4 flex items-center justify-between rounded-xl bg-amber-50 p-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-300">
                      <ShieldCheck size={16} className="text-amber-900" />
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-neutral-900">
                        100% it's original
                      </p>

                      <p className="text-[11px] text-neutral-500">
                        We don't sell fake products
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-neutral-500">Subtotal</span>

                    <span>Rs {subtotal.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-500">Insurance (2%)</span>

                    <span>Rs {insurance.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-500">Shipping</span>

                    <span>Rs {shipping.toLocaleString()}</span>
                  </div>

                  <div className="flex justify-between">
                    <span className="text-neutral-500">VAT (13%)</span>

                    <span>Rs {vat.toLocaleString()}</span>
                  </div>
                </div>

                <div className="mt-4 border-t border-neutral-200 pt-4">
                  <p className="text-xs text-neutral-500">Grand Total</p>

                  <p className="text-2xl font-bold text-blue-600">
                    Rs {grandTotal.toLocaleString()}
                  </p>
                </div>

                {/* CHECKOUT BUTTON */}

                <button
                  type="button"
                  onClick={handleCheckout}
                  className="mt-5 flex w-full items-center justify-center rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Checkout Now
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default CartSection;
