import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Package,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  Truck,
  XCircle,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
  RotateCcw,
} from "lucide-react";
import axios from "axios";

const SERVER_URL = "http://localhost:8000";

const STATUS_STEPS = [
  {
    key: "pending",
    label: "Pending",
  },
  {
    key: "confirmed",
    label: "Confirmed",
  },
  {
    key: "processing",
    label: "Processing",
  },
  {
    key: "shipped",
    label: "Shipped",
  },
  {
    key: "delivered",
    label: "Delivered",
  },
];

function Orders() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [cancellingOrder, setCancellingOrder] = useState(null);

  // FETCH ORDERS

  useEffect(() => {
    let cancelled = false;

    const fetchOrders = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        if (!cancelled) {
          setLoading(false);
        }
        return;
      }

      try {
        const response = await axios.get(`${SERVER_URL}/api/orders/my-orders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const fetchedOrders = Array.isArray(response.data)
          ? response.data
          : response.data?.orders || [];

        if (!cancelled) {
          setOrders(fetchedOrders);
        }
      } catch (error) {
        console.error(
          "Failed to fetch orders:",
          error.response?.data || error.message
        );

        if (!cancelled) {
          setOrders([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchOrders();

    return () => {
      cancelled = true;
    };
  }, []);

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

  // STATUS INDEX

  const getStatusIndex = (status) => {
    const index = STATUS_STEPS.findIndex(
      (step) => step.key === String(status || "pending").toLowerCase()
    );

    return index === -1 ? 0 : index;
  };

  // STATUS ICON

  const getStatusIcon = (status) => {
    const value = String(status || "pending").toLowerCase();

    if (value === "delivered") {
      return <CheckCircle2 size={15} />;
    }

    if (value === "shipped") {
      return <Truck size={15} />;
    }

    if (value === "cancelled") {
      return <XCircle size={15} />;
    }

    return <Clock3 size={15} />;
  };

  // STATUS STYLE

  const getStatusStyle = (status) => {
    const value = String(status || "pending").toLowerCase();

    switch (value) {
      case "delivered":
        return "border-green-100 bg-green-50 text-green-700";

      case "shipped":
        return "border-blue-100 bg-blue-50 text-blue-700";

      case "processing":
        return "border-purple-100 bg-purple-50 text-purple-700";

      case "confirmed":
        return "border-indigo-100 bg-indigo-50 text-indigo-700";

      case "cancelled":
        return "border-red-100 bg-red-50 text-red-700";

      default:
        return "border-yellow-100 bg-yellow-50 text-yellow-700";
    }
  };

  // FORMAT DATE

  const formatDate = (date) => {
    if (!date) {
      return "Recently";
    }

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Recently";
    }

    return parsedDate.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // TOGGLE DETAILS

  const toggleDetails = (orderId) => {
    setExpandedOrder((current) => (current === orderId ? null : orderId));
  };

  // REORDER

  const handleReorder = (order) => {
    try {
      const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

      const newItems = (order.items || []).map((item) => ({
        _id: item.product,
        name: item.name,
        image: item.image || "",
        price: Number(item.price || 0),
        quantity: Number(item.quantity || 1),
      }));

      const mergedCart = [...existingCart];

      newItems.forEach((newItem) => {
        const existingItem = mergedCart.find(
          (item) => item._id === newItem._id
        );

        if (existingItem) {
          existingItem.quantity += newItem.quantity;
        } else {
          mergedCart.push(newItem);
        }
      });

      localStorage.setItem("cart", JSON.stringify(mergedCart));

      navigate("/cart");
    } catch (error) {
      console.error("Reorder failed:", error);
    }
  };

  // CANCEL ORDER

  const handleCancelOrder = async (orderId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) {
      return;
    }

    try {
      setCancellingOrder(orderId);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again.");
        return;
      }

      const response = await axios.put(
        `${SERVER_URL}/api/orders/${orderId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const cancelledOrder = response.data?.order;

      setOrders((currentOrders) =>
        currentOrders.map((order) =>
          order._id === orderId
            ? cancelledOrder || {
                ...order,
                status: "cancelled",
              }
            : order
        )
      );

      setExpandedOrder(orderId);

      alert("Order cancelled successfully.");
    } catch (error) {
      console.error(
        "Cancel order failed:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          "Failed to cancel order. Please try again."
      );
    } finally {
      setCancellingOrder(null);
    }
  };

  // LOADING

  if (loading) {
    return (
      <main className="min-h-screen bg-[#fafafa]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:px-12">
          <div className="animate-pulse space-y-6">
            <div className="h-4 w-24 rounded bg-neutral-200" />
            <div className="h-12 w-64 rounded bg-neutral-200" />
            <div className="h-4 w-80 rounded bg-neutral-200" />
            <div className="h-64 rounded-2xl bg-neutral-200" />
          </div>
        </div>
      </main>
    );
  }

  // MAIN

  return (
    <main className="min-h-screen bg-[#fafafa]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        {/* HEADER */}

        <div className="mb-10">
          <Link
            to="/shop"
            className="mb-7 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em] text-neutral-500 uppercase transition hover:text-black"
          >
            <ArrowLeft size={14} />
            Continue Shopping
          </Link>

          <p className="text-[10px] font-semibold tracking-[0.4em] text-[#a8895e] uppercase">
            CULTURE444
          </p>

          <div className="mt-3 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-4xl font-black tracking-tighter text-neutral-950 uppercase sm:text-5xl">
                My Orders
              </h1>

              <p className="mt-3 max-w-lg text-sm leading-6 text-neutral-500">
                Track your purchases, view delivery information, and manage your
                orders.
              </p>
            </div>

            {orders.length > 0 && (
              <div className="flex items-center gap-2 text-xs text-neutral-500">
                <Package size={16} strokeWidth={1.5} />
                {orders.length} {orders.length === 1 ? "Order" : "Orders"}
              </div>
            )}
          </div>
        </div>

        {/* EMPTY */}

        {orders.length === 0 ? (
          <div className="flex min-h-107.5 flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white px-6 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100">
              <ShoppingBag
                size={30}
                strokeWidth={1.5}
                className="text-neutral-600"
              />
            </div>

            <p className="mt-7 text-[10px] font-semibold tracking-[0.3em] text-neutral-400 uppercase">
              Your wardrobe is waiting
            </p>

            <h2 className="mt-3 text-2xl font-black text-neutral-950">
              No orders yet
            </h2>

            <p className="mt-3 max-w-sm text-sm leading-6 text-neutral-500">
              You haven't placed an order yet. Explore our latest collection and
              find something you'll love.
            </p>

            <Link
              to="/shop"
              className="group mt-7 flex items-center gap-3 bg-black px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-white uppercase transition hover:bg-neutral-800"
            >
              Start Shopping
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {/* ORDERS */}

            {orders.map((order) => {
              const status = String(order.status || "pending").toLowerCase();

              const isExpanded = expandedOrder === order._id;

              const currentStatusIndex = getStatusIndex(status);

              const isCancelled = status === "cancelled";

              const isCancelling = cancellingOrder === order._id;

              const totalItems = (order.items || []).reduce(
                (total, item) => total + Number(item.quantity || 1),
                0
              );

              const canCancel = !["cancelled", "delivered", "shipped"].includes(
                status
              );

              return (
                <div
                  key={order._id}
                  className="overflow-hidden rounded-2xl border border-neutral-200 bg-white"
                >
                  {/* ORDER HEADER */}

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-black text-white">
                          <Package size={19} strokeWidth={1.5} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[9px] font-semibold tracking-[0.2em] text-neutral-400 uppercase">
                            Order ID
                          </p>

                          <p className="mt-1 max-w-57.5 truncate text-sm font-bold text-neutral-900">
                            {order._id}
                          </p>

                          <p className="mt-1 text-xs text-neutral-400">
                            {formatDate(order.createdAt)}
                          </p>
                        </div>
                      </div>

                      {/* STATUS */}

                      <div
                        className={`flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold tracking-[0.12em] uppercase ${getStatusStyle(
                          status
                        )}`}
                      >
                        {getStatusIcon(status)}
                        {status}
                      </div>
                    </div>

                    {/* PRODUCTS */}

                    <div className="mt-6 flex gap-3 overflow-hidden">
                      {(order.items || []).slice(0, 4).map((item, index) => (
                        <div
                          key={item._id || item.product || index}
                          className="h-20 w-16 shrink-0 overflow-hidden rounded-xl bg-neutral-100"
                        >
                          <img
                            src={getImageUrl(item.image)}
                            alt={item.name || "Product"}
                            className="h-full w-full object-cover"
                            onError={(event) => {
                              event.currentTarget.src =
                                "/images/product-placeholder.jpg";
                            }}
                          />
                        </div>
                      ))}

                      {order.items?.length > 4 && (
                        <div className="flex h-20 w-16 shrink-0 items-center justify-center rounded-xl bg-neutral-100 text-xs font-semibold text-neutral-500">
                          +{order.items.length - 4}
                        </div>
                      )}
                    </div>

                    {/* SUMMARY */}

                    <div className="mt-6 flex flex-col gap-4 border-t border-neutral-100 pt-5">
                      <div className="flex flex-wrap gap-8">
                        <div>
                          <p className="text-[9px] font-semibold tracking-[0.15em] text-neutral-400 uppercase">
                            Items
                          </p>

                          <p className="mt-1 text-sm font-semibold">
                            {totalItems}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] font-semibold tracking-[0.15em] text-neutral-400 uppercase">
                            Payment
                          </p>

                          <p className="mt-1 text-sm font-semibold">
                            {order.paymentMethod || "Cash on Delivery"}
                          </p>
                        </div>

                        <div>
                          <p className="text-[9px] font-semibold tracking-[0.15em] text-neutral-400 uppercase">
                            Total
                          </p>

                          <p className="mt-1 text-sm font-black">
                            Rs. {Number(order.total || 0).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      {/* ACTION BUTTONS */}

                      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                        {/* VIEW DETAILS */}

                        <button
                          type="button"
                          onClick={() => toggleDetails(order._id)}
                          className="flex items-center justify-center gap-2 border border-neutral-300 px-6 py-3.5 text-[10px] font-bold tracking-[0.15em] uppercase transition hover:border-black"
                        >
                          {isExpanded ? "Hide Details" : "View Details"}

                          {isExpanded ? (
                            <ChevronUp size={15} />
                          ) : (
                            <ChevronDown size={15} />
                          )}
                        </button>

                        {/* CANCEL ORDER */}

                        {canCancel && (
                          <button
                            type="button"
                            onClick={() => handleCancelOrder(order._id)}
                            disabled={isCancelling}
                            className={`flex items-center justify-center gap-2 border px-6 py-3.5 text-[10px] font-bold tracking-[0.15em] uppercase transition ${
                              isCancelling
                                ? "cursor-not-allowed border-red-100 bg-red-50 text-red-300"
                                : "border-red-200 bg-red-50 text-red-600 hover:border-red-400 hover:bg-red-100"
                            }`}
                          >
                            <XCircle size={15} />

                            {isCancelling ? "Cancelling..." : "Cancel Order"}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* EXPANDED DETAILS */}

                  {isExpanded && (
                    <div className="border-t border-neutral-200 bg-[#fafafa] p-5 sm:p-6">
                      {/* CANCELLED */}

                      {isCancelled && (
                        <div className="rounded-2xl border border-red-100 bg-red-50 p-6">
                          <div className="flex items-center gap-3 text-red-700">
                            <XCircle size={20} />

                            <div>
                              <p className="text-sm font-bold">
                                Order Cancelled
                              </p>

                              <p className="mt-1 text-xs text-red-600">
                                This order has been cancelled.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* STATUS TIMELINE */}

                      {!isCancelled && (
                        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
                          <div className="mb-7">
                            <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400 uppercase">
                              Order Progress
                            </p>

                            <h3 className="mt-1 text-lg font-bold">
                              Delivery Status
                            </h3>
                          </div>

                          <div className="relative">
                            <div className="absolute top-5 right-5 left-5 hidden h-px bg-neutral-200 sm:block" />

                            <div
                              className="absolute top-5 left-5 hidden h-px bg-black transition-all sm:block"
                              style={{
                                width: `${
                                  currentStatusIndex === 0
                                    ? 0
                                    : (currentStatusIndex /
                                        (STATUS_STEPS.length - 1)) *
                                      100
                                }%`,
                              }}
                            />

                            <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-5 sm:gap-2">
                              {STATUS_STEPS.map((step, index) => {
                                const completed = index <= currentStatusIndex;

                                return (
                                  <div
                                    key={step.key}
                                    className="flex items-center gap-3 sm:flex-col sm:text-center"
                                  >
                                    <div
                                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 ${
                                        completed
                                          ? "border-black bg-black text-white"
                                          : "border-neutral-200 bg-white text-neutral-300"
                                      }`}
                                    >
                                      {completed ? (
                                        <CheckCircle2 size={16} />
                                      ) : (
                                        <span className="text-xs font-bold">
                                          {index + 1}
                                        </span>
                                      )}
                                    </div>

                                    <p
                                      className={`text-xs font-bold ${
                                        completed
                                          ? "text-neutral-900"
                                          : "text-neutral-400"
                                      }`}
                                    >
                                      {step.label}
                                    </p>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ORDER ITEMS */}

                      <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
                        <div className="mb-6">
                          <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400 uppercase">
                            Your Purchase
                          </p>

                          <h3 className="mt-1 text-lg font-bold">
                            Order Items
                          </h3>
                        </div>

                        <div className="space-y-5">
                          {(order.items || []).map((item, index) => (
                            <div
                              key={item._id || item.product || index}
                              className="flex gap-4"
                            >
                              <div className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                                <img
                                  src={getImageUrl(item.image)}
                                  alt={item.name || "Product"}
                                  className="h-full w-full object-cover"
                                  onError={(event) => {
                                    event.currentTarget.src =
                                      "/images/product-placeholder.jpg";
                                  }}
                                />
                              </div>

                              <div className="flex min-w-0 flex-1 flex-col justify-center">
                                <h4 className="text-sm font-bold uppercase">
                                  {item.name}
                                </h4>

                                <p className="mt-1 text-xs text-neutral-400">
                                  Quantity: {item.quantity}
                                </p>

                                <p className="mt-2 text-sm font-semibold">
                                  Rs. {Number(item.price || 0).toLocaleString()}
                                </p>
                              </div>

                              <div className="flex items-center">
                                <p className="text-sm font-bold">
                                  Rs.{" "}
                                  {(
                                    Number(item.price || 0) *
                                    Number(item.quantity || 1)
                                  ).toLocaleString()}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* DELIVERY */}

                      <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
                        <div className="mb-6">
                          <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-400 uppercase">
                            Delivery
                          </p>

                          <h3 className="mt-1 text-lg font-bold">
                            Delivery Address
                          </h3>
                        </div>

                        <div className="grid gap-6 sm:grid-cols-2">
                          <div className="flex gap-3">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-neutral-100">
                              <MapPin size={16} strokeWidth={1.5} />
                            </div>

                            <div>
                              <p className="text-xs font-bold">
                                {order.shippingAddress?.name || "Customer"}
                              </p>

                              <p className="mt-1 text-sm leading-6 text-neutral-500">
                                {order.shippingAddress?.address}

                                <br />

                                {order.shippingAddress?.city}

                                {order.shippingAddress?.postalCode && (
                                  <> - {order.shippingAddress.postalCode}</>
                                )}
                              </p>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <Phone
                                size={16}
                                strokeWidth={1.5}
                                className="text-neutral-400"
                              />

                              <span className="text-sm text-neutral-600">
                                {order.shippingAddress?.phone}
                              </span>
                            </div>

                            <div className="flex items-center gap-3">
                              <Mail
                                size={16}
                                strokeWidth={1.5}
                                className="text-neutral-400"
                              />

                              <span className="truncate text-sm text-neutral-600">
                                {order.shippingAddress?.email}
                              </span>
                            </div>
                          </div>
                        </div>

                        {order.shippingAddress?.notes && (
                          <div className="mt-6 border-t border-neutral-100 pt-5">
                            <p className="text-[9px] font-semibold tracking-[0.2em] text-neutral-400 uppercase">
                              Delivery Notes
                            </p>

                            <p className="mt-2 text-sm text-neutral-600">
                              {order.shippingAddress.notes}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* TOTAL */}

                      <div className="mt-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-7">
                        <div className="space-y-3 text-sm">
                          <div className="flex justify-between">
                            <span className="text-neutral-500">Subtotal</span>

                            <span>
                              Rs. {Number(order.subtotal || 0).toLocaleString()}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-neutral-500">Shipping</span>

                            <span>
                              Rs. {Number(order.shipping || 0).toLocaleString()}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-neutral-500">Insurance</span>

                            <span>
                              Rs.{" "}
                              {Number(order.insurance || 0).toLocaleString()}
                            </span>
                          </div>

                          <div className="flex justify-between">
                            <span className="text-neutral-500">VAT</span>

                            <span>
                              Rs. {Number(order.vat || 0).toLocaleString()}
                            </span>
                          </div>

                          <div className="mt-4 flex items-end justify-between border-t border-neutral-200 pt-5">
                            <div>
                              <p className="text-xs text-neutral-500">
                                Grand Total
                              </p>

                              <p className="mt-1 text-2xl font-black">
                                Rs. {Number(order.total || 0).toLocaleString()}
                              </p>
                            </div>

                            <p className="text-xs text-neutral-500">
                              {order.paymentMethod || "Cash on Delivery"}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* REORDER */}

                      <div className="mt-5 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleReorder(order)}
                          className="flex items-center justify-center gap-2 border border-neutral-300 bg-white px-6 py-3.5 text-[10px] font-bold tracking-[0.16em] uppercase transition hover:border-black"
                        >
                          <RotateCcw size={15} />
                          Reorder
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* BOTTOM CTA */}

        {orders.length > 0 && (
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-neutral-200 bg-white p-6 sm:flex-row">
            <div>
              <p className="text-sm font-bold text-neutral-900">
                Looking for something new?
              </p>

              <p className="mt-1 text-xs text-neutral-500">
                Explore our latest arrivals and collections.
              </p>
            </div>

            <Link
              to="/new-arrivals"
              className="group flex items-center gap-3 bg-black px-6 py-3.5 text-[10px] font-bold tracking-[0.18em] text-white uppercase transition hover:bg-neutral-800"
            >
              New Arrivals
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default Orders;
