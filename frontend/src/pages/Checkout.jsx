import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Check, ChevronDown, ShieldCheck } from "lucide-react";
import axios from "axios";
import { CartContext } from "../context/CartContext";

const COUNTRY_CODES = [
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

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [countryCode, setCountryCode] = useState("+977");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  // TOTALS

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const shipping = cart.length > 0 ? 150 : 0;
  const insurance = Math.round(subtotal * 0.02);
  const vat = Math.round(subtotal * 0.13);
  const grandTotal = subtotal + shipping + insurance + vat;

  // NORMAL INPUT CHANGE

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (error) {
      setError("");
    }
  };

  // PHONE CHANGE

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);

    setFormData((current) => ({
      ...current,
      phone: value,
    }));

    if (error) {
      setError("");
    }
  };

  // POSTAL CODE

  const handlePostalCodeChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6);

    setFormData((current) => ({
      ...current,
      postalCode: value,
    }));

    if (error) {
      setError("");
    }
  };

  // PLACE ORDER

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (placingOrder) return;

    setError("");

    // LOGIN CHECK
    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login before placing your order.");
      return;
    }

    // CART CHECK
    if (!cart || cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    // NAME
    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    // EMAIL
    if (!formData.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    // EMAIL FORMAT
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    // PHONE
    if (!formData.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    // ADDRESS
    if (!formData.address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    // CITY
    if (!formData.city.trim()) {
      setError("Please enter your city.");
      return;
    }

    // PRODUCT ID CHECK
    const invalidProduct = cart.find(
      (item) => !item._id || typeof item._id !== "string"
    );

    if (invalidProduct) {
      setError(
        `Product "${invalidProduct.name}" is missing a valid product ID. Please remove it from your cart and add it again.`
      );
      return;
    }

    try {
      setPlacingOrder(true);

      // ORDER ITEMS

      const items = cart.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image || "",
        price: Number(item.price || 0),
        quantity: Number(item.quantity || 1),
      }));

      // ORDER DATA

      const orderData = {
        items,

        shippingAddress: {
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: `${countryCode}${formData.phone.trim()}`,
          address: formData.address.trim(),
          city: formData.city.trim(),
          postalCode: formData.postalCode.trim(),
          notes: formData.notes.trim(),
        },

        subtotal: Number(subtotal),
        shipping: Number(shipping),
        insurance: Number(insurance),
        vat: Number(vat),
        total: Number(grandTotal),

        paymentMethod: "Cash on Delivery",
      };

      console.log("========== ORDER DATA ==========");
      console.log(orderData);

      // SEND ORDER TO BACKEND

      const response = await axios.post(
        "http://localhost:8000/api/orders",
        orderData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      console.log("========== ORDER SUCCESS ==========");
      console.log(response.data);

      // SAVE ORDER

      if (response.data?.order) {
        const newOrder = response.data.order;

        // Save latest order
        localStorage.setItem("lastOrder", JSON.stringify(newOrder));

        // Get previous orders
        const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];

        // Add newest order at the beginning
        const updatedOrders = [newOrder, ...existingOrders];

        // Save all orders
        localStorage.setItem("orders", JSON.stringify(updatedOrders));
      }

      // CLEAR CART

      clearCart();

      // GO TO SUCCESS PAGE

      navigate("/order-success");
    } catch (err) {
      console.error("========== CREATE ORDER ERROR ==========");
      console.error(err);
      console.error("BACKEND RESPONSE:", err.response?.data);

      const backendMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Failed to place order. Please try again.";

      setError(backendMessage);
    } finally {
      setPlacingOrder(false);
    }
  };

  // EMPTY CART

  if (cart.length === 0) {
    return (
      <main className="min-h-[70vh] bg-[#fafafa]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
          <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
            <Check size={32} strokeWidth={1.5} className="text-neutral-400" />
          </div>

          <p className="text-[10px] font-semibold tracking-[0.4em] text-neutral-400">
            CULTURE444
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight">
            Your cart is empty
          </h1>

          <p className="mt-4 max-w-md text-sm text-neutral-500">
            Add some products to your cart before continuing to checkout.
          </p>

          <Link
            to="/shop"
            className="mt-8 bg-black px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-white transition hover:bg-neutral-800"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </main>
    );
  }

  // CHECKOUT UI

  return (
    <main className="min-h-screen bg-[#fafafa]">
      {/* HEADER */}
      <section className="border-b border-neutral-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-10 sm:px-8">
          <Link
            to="/cart"
            className="mb-5 flex w-fit items-center gap-2 text-[10px] font-semibold tracking-widest text-neutral-500 transition hover:text-black"
          >
            <ArrowLeft size={14} />
            BACK TO CART
          </Link>

          <p className="text-[10px] font-semibold tracking-[0.4em] text-neutral-400">
            CULTURE444 / CHECKOUT
          </p>

          <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            Complete your details and place your order.
          </p>
        </div>
      </section>

      {/* CHECKOUT */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <form
          onSubmit={handlePlaceOrder}
          className="grid gap-8 lg:grid-cols-[1fr_420px]"
        >
          {/* LEFT */}
          <div className="space-y-8">
            {/* CONTACT */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400">
                  STEP 01
                </p>

                <h2 className="mt-1 text-xl font-bold">Contact information</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {/* NAME */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-xs font-semibold">
                    Full name *
                  </label>

                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    type="text"
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-black"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-xs font-semibold">
                    Email *
                  </label>

                  <input
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-black"
                  />
                </div>

                {/* PHONE */}
                <div>
                  <label className="mb-2 block text-xs font-semibold">
                    Phone *
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-neutral-200 focus-within:border-black">
                    <div className="relative border-r border-neutral-200 bg-neutral-50">
                      <select
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="h-full appearance-none bg-transparent py-3 pr-7 pl-3 text-sm outline-none"
                      >
                        {COUNTRY_CODES.map((country) => (
                          <option key={country.country} value={country.code}>
                            {country.flag} {country.code}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={13}
                        className="pointer-events-none absolute top-1/2 right-2 -translate-y-1/2 text-neutral-400"
                      />
                    </div>

                    <input
                      name="phone"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      type="tel"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={10}
                      placeholder="98XXXXXXXX"
                      className="min-w-0 flex-1 px-4 py-3 text-sm outline-none"
                    />
                  </div>

                  <p className="mt-2 text-[10px] text-neutral-400">
                    Enter 10 digit phone number
                  </p>
                </div>
              </div>
            </div>

            {/* DELIVERY */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400">
                  STEP 02
                </p>

                <h2 className="mt-1 text-xl font-bold">Delivery address</h2>
              </div>

              <div className="space-y-4">
                {/* ADDRESS */}
                <div>
                  <label className="mb-2 block text-xs font-semibold">
                    Address *
                  </label>

                  <input
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    type="text"
                    placeholder="House number, street, area"
                    className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-black"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* CITY */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      City *
                    </label>

                    <input
                      name="city"
                      value={formData.city}
                      onChange={handleChange}
                      type="text"
                      placeholder="Kathmandu"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-black"
                    />
                  </div>

                  {/* POSTAL */}
                  <div>
                    <label className="mb-2 block text-xs font-semibold">
                      Postal code
                    </label>

                    <input
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handlePostalCodeChange}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={6}
                      placeholder="44600"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-black"
                    />
                  </div>
                </div>

                {/* NOTES */}
                <div>
                  <label className="mb-2 block text-xs font-semibold">
                    Delivery notes
                  </label>

                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Any instructions for the delivery person?"
                    className="w-full resize-none rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <aside className="h-fit lg:sticky lg:top-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7">
              <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400">
                YOUR ORDER
              </p>

              <h2 className="mt-1 text-xl font-bold">Order summary</h2>

              {/* PRODUCTS */}
              <div className="mt-6 space-y-4">
                {cart.map((item) => {
                  const imageUrl = item.image
                    ? item.image.startsWith("http")
                      ? item.image
                      : `http://localhost:8000${
                          item.image.startsWith("/")
                            ? item.image
                            : `/${item.image}`
                        }`
                    : "/images/product-placeholder.jpg";

                  return (
                    <div key={item._id} className="flex gap-3">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                        <img
                          src={imageUrl}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />

                        <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white">
                          {item.quantity}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-neutral-400">
                          Qty: {item.quantity}
                        </p>
                      </div>

                      <p className="text-sm font-semibold whitespace-nowrap">
                        Rs{" "}
                        {(
                          Number(item.price || 0) * Number(item.quantity || 1)
                        ).toLocaleString()}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* TOTALS */}
              <div className="mt-6 space-y-3 border-t border-neutral-200 pt-5 text-sm">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Subtotal</span>
                  <span>Rs {subtotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">Shipping</span>
                  <span>Rs {shipping.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">Insurance (2%)</span>
                  <span>Rs {insurance.toLocaleString()}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-neutral-500">VAT (13%)</span>
                  <span>Rs {vat.toLocaleString()}</span>
                </div>
              </div>

              {/* GRAND TOTAL */}
              <div className="mt-5 border-t border-neutral-200 pt-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-neutral-500">Grand total</p>

                    <p className="mt-1 text-2xl font-black">
                      Rs {grandTotal.toLocaleString()}
                    </p>
                  </div>

                  <ShieldCheck
                    size={22}
                    strokeWidth={1.5}
                    className="text-neutral-400"
                  />
                </div>
              </div>

              {/* ERROR */}
              {error && (
                <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                  <p className="text-xs leading-5 font-medium text-red-600">
                    {error}
                  </p>
                </div>
              )}

              {/* PLACE ORDER */}
              <button
                type="submit"
                disabled={placingOrder}
                className={`mt-6 flex w-full items-center justify-center rounded-xl px-6 py-4 text-[10px] font-bold tracking-[0.2em] text-white uppercase transition ${
                  placingOrder
                    ? "cursor-not-allowed bg-neutral-400"
                    : "bg-black hover:bg-neutral-800"
                }`}
              >
                {placingOrder ? "PLACING ORDER..." : "PLACE ORDER"}
              </button>

              <p className="mt-4 text-center text-[10px] leading-5 text-neutral-400">
                By placing your order, you agree to our terms and conditions.
              </p>
            </div>
          </aside>
        </form>
      </section>
    </main>
  );
}

export default Checkout;
