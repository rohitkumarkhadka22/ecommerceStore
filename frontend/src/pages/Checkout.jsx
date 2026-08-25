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

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:8000";

const API_URL = import.meta.env.VITE_API_URL || `${SERVER_URL}/api`;

function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [countryCode, setCountryCode] = useState("+977");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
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

  // ORDER CALCULATIONS

  const subtotal = cart.reduce(
    (total, item) =>
      total + Number(item.price || 0) * Number(item.quantity || 0),
    0
  );

  const shipping = cart.length > 0 ? 150 : 0;
  const insurance = Math.round(subtotal * 0.02);
  const vat = Math.round(subtotal * 0.13);
  const grandTotal = subtotal + shipping + insurance + vat;

  // FORM HANDLERS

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

  const handlePaymentChange = (method) => {
    setPaymentMethod(method);
    setError("");
  };

  // SAVE ORDER LOCALLY

  const saveOrderLocally = (order) => {
    if (!order) return;

    localStorage.setItem("lastOrder", JSON.stringify(order));
  };

  // ESEWA PAYMENT

  const initiateEsewa = async (orderId, token) => {
    const response = await axios.post(
      `${API_URL}/payments/esewa/initiate`,
      { orderId },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    const data = response.data;

    if (!data?.paymentUrl || !data?.paymentData) {
      throw new Error("eSewa payment information was not received.");
    }

    const form = document.createElement("form");

    form.method = "POST";
    form.action = data.paymentUrl;

    Object.entries(data.paymentData).forEach(([key, value]) => {
      const input = document.createElement("input");

      input.type = "hidden";
      input.name = key;
      input.value = value ?? "";

      form.appendChild(input);
    });

    document.body.appendChild(form);
    form.submit();
  };

  // PLACE ORDER

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (placingOrder) return;

    setError("");

    const token = localStorage.getItem("token");

    if (!token) {
      setError("Please login before placing your order.");
      return;
    }

    if (!cart || cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (!formData.name.trim()) {
      setError("Please enter your full name.");
      return;
    }

    if (!formData.email.trim()) {
      setError("Please enter your email.");
      return;
    }

    // IMPORTANT: Correct email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!formData.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (formData.phone.length !== 10) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }

    if (!formData.address.trim()) {
      setError("Please enter your delivery address.");
      return;
    }

    if (!formData.city.trim()) {
      setError("Please enter your city.");
      return;
    }

    if (!paymentMethod) {
      setError("Please select a payment method.");
      return;
    }

    const invalidProduct = cart.find(
      (item) => !item?._id || typeof item._id !== "string"
    );

    if (invalidProduct) {
      setError(
        `Product "${invalidProduct.name}" is missing a valid product ID. Please remove it from your cart and add it again.`
      );
      return;
    }

    try {
      setPlacingOrder(true);

      const items = cart.map((item) => ({
        product: item._id,
        name: item.name,
        image: item.image || "",
        price: Number(item.price || 0),
        quantity: Number(item.quantity || 1),
      }));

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
        paymentMethod,
      };

      console.log("Creating order:", orderData);

      const response = await axios.post(`${API_URL}/orders`, orderData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      console.log("Order created:", response.data);

      const newOrder = response.data?.order;

      if (!newOrder?._id) {
        throw new Error("Order was created but order ID was not returned.");
      }

      saveOrderLocally(newOrder);

      // COD
      if (paymentMethod === "Cash on Delivery") {
        clearCart();

        navigate(`/order-success?orderId=${newOrder._id}`);

        return;
      }

      // eSewa
      if (paymentMethod === "eSewa") {
        await initiateEsewa(newOrder._id, token);
      }
    } catch (err) {
      console.error("Checkout error:", err);
      console.error("Backend response:", err.response?.data);

      if (err.response?.status === 401) {
        setError("Your session has expired. Please login again.");
        return;
      }

      if (err.response?.status === 404) {
        setError(
          "Payment or order API was not found. Please check your backend routes."
        );
        return;
      }

      const backendMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.message ||
        "Failed to place order. Please try again.";

      setError(backendMessage);
    } finally {
      setPlacingOrder(false);
    }
  };

  // Empty cart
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

  return (
    <main className="min-h-screen bg-[#fafafa]">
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

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8">
        <form
          onSubmit={handlePlaceOrder}
          className="grid gap-8 lg:grid-cols-[1fr_420px]"
        >
          <div className="space-y-8">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400">
                  STEP 01
                </p>

                <h2 className="mt-1 text-xl font-bold">Contact information</h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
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

            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-8">
              <div className="mb-6">
                <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400">
                  STEP 02
                </p>

                <h2 className="mt-1 text-xl font-bold">Delivery address</h2>
              </div>

              <div className="space-y-4">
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
                      maxLength={6}
                      placeholder="44600"
                      className="w-full rounded-xl border border-neutral-200 px-4 py-3 text-sm transition outline-none focus:border-black"
                    />
                  </div>
                </div>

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

          <aside className="h-fit lg:sticky lg:top-6">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-7">
              <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400">
                YOUR ORDER
              </p>

              <h2 className="mt-1 text-xl font-bold">Order summary</h2>

              <div className="mt-6 space-y-4">
                {cart.map((item) => {
                  const imageUrl = item.image
                    ? item.image.startsWith("http")
                      ? item.image
                      : `${SERVER_URL}${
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
                          onError={(e) => {
                            e.currentTarget.src =
                              "/images/product-placeholder.jpg";
                          }}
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

              <div className="mt-5 border-t border-neutral-200 pt-5">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs text-neutral-500">Grand total</p>

                    <p className="mt-1 text-2xl font-black">
                      Rs {grandTotal.toLocaleString()}
                    </p>
                  </div>

                  <Check
                    size={22}
                    strokeWidth={1.5}
                    className="text-neutral-400"
                  />
                </div>
              </div>

              <div className="mt-7 border-t border-neutral-200 pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400">
                      PAYMENT METHOD
                    </p>

                    <h3 className="mt-2 text-base font-bold text-neutral-950">
                      Choose how you want to pay
                    </h3>

                    <p className="mt-1 text-[10px] text-neutral-400">
                      Select your preferred payment option.
                    </p>
                  </div>

                  <ShieldCheck
                    size={18}
                    strokeWidth={1.6}
                    className="shrink-0 text-neutral-400"
                  />
                </div>

                <div className="mt-5 space-y-3">
                  <label
                    className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-all duration-200 ${
                      paymentMethod === "Cash on Delivery"
                        ? "border-black bg-[#fafafa] shadow-sm"
                        : "border-neutral-200 bg-white hover:border-neutral-400"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={paymentMethod === "Cash on Delivery"}
                      onChange={(e) => handlePaymentChange(e.target.value)}
                      className="h-4 w-4 shrink-0 accent-black"
                    />

                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white ${
                        paymentMethod === "Cash on Delivery"
                          ? "border-black"
                          : "border-neutral-200"
                      }`}
                    >
                      <img
                        src="/images/cash-on-delivery.png"
                        alt="Cash on Delivery"
                        className="h-9 w-9 object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-bold text-neutral-950">
                          Cash on Delivery
                        </p>

                        <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[8px] font-bold tracking-wide text-neutral-500">
                          COD
                        </span>
                      </div>

                      <p className="mt-1 text-[10px] leading-4 text-neutral-400">
                        Pay in cash when your order arrives
                      </p>
                    </div>

                    {paymentMethod === "Cash on Delivery" && (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-white">
                        <Check size={13} strokeWidth={2.5} />
                      </div>
                    )}
                  </label>

                  <label
                    className={`group flex cursor-pointer items-center gap-3 rounded-2xl border p-3.5 transition-all duration-200 ${
                      paymentMethod === "eSewa"
                        ? "border-black bg-[#fafafa] shadow-sm"
                        : "border-neutral-200 bg-white hover:border-neutral-400"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="eSewa"
                      checked={paymentMethod === "eSewa"}
                      onChange={(e) => handlePaymentChange(e.target.value)}
                      className="h-4 w-4 shrink-0 accent-black"
                    />

                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white ${
                        paymentMethod === "eSewa"
                          ? "border-black"
                          : "border-neutral-200"
                      }`}
                    >
                      <img
                        src="/images/esewa-logo.png"
                        alt="eSewa"
                        className="h-9 w-9 object-contain"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-neutral-950">
                        eSewa
                      </p>

                      <p className="mt-1 text-[10px] leading-4 text-neutral-400">
                        Pay securely using eSewa
                      </p>
                    </div>

                    {paymentMethod === "eSewa" && (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-white">
                        <Check size={13} strokeWidth={2.5} />
                      </div>
                    )}
                  </label>
                </div>
              </div>

              {error && (
                <div className="mt-4 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                  <p className="text-xs leading-5 font-medium text-red-600">
                    {error}
                  </p>
                </div>
              )}

              <button
                type="submit"
                disabled={placingOrder}
                className={`mt-6 flex w-full items-center justify-center rounded-xl px-6 py-4 text-[10px] font-bold tracking-[0.2em] text-white uppercase transition ${
                  placingOrder
                    ? "cursor-not-allowed bg-neutral-400"
                    : "bg-black hover:bg-neutral-800"
                }`}
              >
                {placingOrder
                  ? paymentMethod === "Cash on Delivery"
                    ? "PLACING ORDER..."
                    : "REDIRECTING TO PAYMENT..."
                  : paymentMethod === "Cash on Delivery"
                    ? "PLACE ORDER"
                    : `PAY WITH ${paymentMethod.toUpperCase()}`}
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
