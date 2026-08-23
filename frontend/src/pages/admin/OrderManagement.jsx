import { useEffect, useState } from "react";
import { Package, Eye, X, RefreshCcw } from "lucide-react";
import axios from "axios";

const SERVER_URL = "http://localhost:8000";

const STATUS_OPTIONS = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
];

function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingOrder, setUpdatingOrder] = useState(null);

  // FETCH ORDERS ON PAGE LOAD

  useEffect(() => {
    let cancelled = false;

    const loadOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          console.log("No admin token found");
          if (!cancelled) {
            setOrders([]);
            setLoading(false);
          }
          return;
        }

        const response = await axios.get(`${SERVER_URL}/api/orders/admin`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log("ADMIN ORDERS RESPONSE:", response.data);

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.orders || [];

        if (!cancelled) {
          setOrders(data);
        }
      } catch (error) {
        console.error(
          "Failed to fetch admin orders:",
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

    loadOrders();

    return () => {
      cancelled = true;
    };
  }, []);

  // REFRESH ORDERS

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        setOrders([]);
        return;
      }

      const response = await axios.get(`${SERVER_URL}/api/orders/admin`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("REFRESH ORDERS:", response.data);

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.orders || [];

      setOrders(data);
    } catch (error) {
      console.error(
        "Failed to refresh orders:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Failed to fetch orders.");
    } finally {
      setLoading(false);
    }
  };

  // UPDATE ORDER STATUS

  const updateOrderStatus = async (orderId, status) => {
    try {
      setUpdatingOrder(orderId);

      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login again.");
        return;
      }

      const response = await axios.put(
        `${SERVER_URL}/api/orders/admin/${orderId}/status`,
        {
          status,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("UPDATED ORDER:", response.data);

      const updatedOrder = response.data?.order;

      if (updatedOrder) {
        setOrders((currentOrders) =>
          currentOrders.map((order) =>
            order._id === orderId ? updatedOrder : order
          )
        );

        setSelectedOrder((currentOrder) =>
          currentOrder?._id === orderId ? updatedOrder : currentOrder
        );
      } else {
        await fetchOrders();
      }
    } catch (error) {
      console.error(
        "Failed to update order:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Failed to update order status.");
    } finally {
      setUpdatingOrder(null);
    }
  };

  // STATUS STYLE

  const getStatusStyle = (status) => {
    switch (String(status || "").toLowerCase()) {
      case "pending":
        return "bg-yellow-50 text-yellow-700 border-yellow-200";

      case "confirmed":
        return "bg-indigo-50 text-indigo-700 border-indigo-200";

      case "processing":
        return "bg-purple-50 text-purple-700 border-purple-200";

      case "shipped":
        return "bg-blue-50 text-blue-700 border-blue-200";

      case "delivered":
        return "bg-green-50 text-green-700 border-green-200";

      case "cancelled":
        return "bg-red-50 text-red-700 border-red-200";

      default:
        return "bg-neutral-50 text-neutral-600 border-neutral-200";
    }
  };

  // FORMAT DATE

  const formatDate = (date) => {
    if (!date) {
      return "Recently";
    }

    const value = new Date(date);

    if (Number.isNaN(value.getTime())) {
      return "Recently";
    }

    return value.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // LOADING

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fafafa] p-6 lg:p-10">
        <div className="mx-auto max-w-7xl">
          <div className="animate-pulse space-y-6">
            <div className="h-10 w-64 rounded bg-neutral-200" />

            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              <div className="h-24 rounded-xl bg-neutral-200" />
              <div className="h-24 rounded-xl bg-neutral-200" />
              <div className="h-24 rounded-xl bg-neutral-200" />
              <div className="h-24 rounded-xl bg-neutral-200" />
            </div>

            <div className="h-80 rounded-xl bg-neutral-200" />
          </div>
        </div>
      </div>
    );
  }

  // MAIN

  return (
    <div className="min-h-screen bg-[#fafafa] p-6 lg:p-10">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}

        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-bold tracking-[0.3em] text-[#a8895e] uppercase">
              CULTURE444 ADMIN
            </p>

            <h1 className="mt-2 text-4xl font-black tracking-tight text-neutral-950">
              Order Management
            </h1>

            <p className="mt-2 text-sm text-neutral-500">
              Manage customer orders and update delivery status.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchOrders}
            className="flex cursor-pointer items-center justify-center gap-2 border border-neutral-300 bg-white px-5 py-3 text-xs font-bold uppercase transition hover:border-black"
          >
            <RefreshCcw size={15} />
            Refresh
          </button>
        </div>

        {/* SUMMARY */}

        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <p className="text-xs text-neutral-400">Total Orders</p>

            <p className="mt-2 text-2xl font-black">{orders.length}</p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <p className="text-xs text-neutral-400">Pending</p>

            <p className="mt-2 text-2xl font-black text-yellow-600">
              {
                orders.filter(
                  (order) => String(order.status).toLowerCase() === "pending"
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <p className="text-xs text-neutral-400">Delivered</p>

            <p className="mt-2 text-2xl font-black text-green-600">
              {
                orders.filter(
                  (order) => String(order.status).toLowerCase() === "delivered"
                ).length
              }
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-5">
            <p className="text-xs text-neutral-400">Cancelled</p>

            <p className="mt-2 text-2xl font-black text-red-600">
              {
                orders.filter(
                  (order) => String(order.status).toLowerCase() === "cancelled"
                ).length
              }
            </p>
          </div>
        </div>

        {/* ORDERS */}

        {orders.length === 0 ? (
          <div className="flex min-h-1 flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-white">
            <Package size={40} className="text-neutral-300" />

            <h2 className="mt-5 text-xl font-bold">No Orders Found</h2>

            <p className="mt-2 text-sm text-neutral-500">
              Customer orders will appear here.
            </p>

            <button
              type="button"
              onClick={fetchOrders}
              className="mt-5 flex items-center gap-2 bg-black px-5 py-3 text-xs font-bold text-white uppercase"
            >
              <RefreshCcw size={14} />
              Try Again
            </button>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white">
            <div className="overflow-x-auto">
              <table className="min-w- w-full">
                <thead className="border-b border-neutral-200 bg-neutral-50">
                  <tr>
                    <th className="px-5 py-4 text-left text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                      Order
                    </th>

                    <th className="px-5 py-4 text-left text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                      Customer
                    </th>

                    <th className="px-5 py-4 text-left text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                      Items
                    </th>

                    <th className="px-5 py-4 text-left text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                      Total
                    </th>

                    <th className="px-5 py-4 text-left text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                      Status
                    </th>

                    <th className="px-5 py-4 text-right text-[10px] font-bold tracking-wider text-neutral-400 uppercase">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-neutral-100">
                  {orders.map((order) => {
                    const status = String(
                      order.status || "pending"
                    ).toLowerCase();

                    const customer =
                      order.shippingAddress?.name ||
                      order.user?.name ||
                      "Customer";

                    const itemCount = (order.items || []).reduce(
                      (sum, item) => sum + Number(item.quantity || 1),
                      0
                    );

                    return (
                      <tr
                        key={order._id}
                        className="transition hover:bg-neutral-50"
                      >
                        {/* ORDER */}

                        <td className="px-5 py-5">
                          <p className="max-w- truncate text-sm font-bold">
                            #{order._id}
                          </p>

                          <p className="mt-1 text-xs text-neutral-400">
                            {formatDate(order.createdAt)}
                          </p>
                        </td>

                        {/* CUSTOMER */}

                        <td className="px-5 py-5">
                          <p className="text-sm font-bold">{customer}</p>

                          <p className="mt-1 text-xs text-neutral-400">
                            {order.shippingAddress?.phone || "-"}
                          </p>

                          <p className="max-w- truncate text-xs text-neutral-400">
                            {order.shippingAddress?.email || "-"}
                          </p>
                        </td>

                        {/* ITEMS */}

                        <td className="px-5 py-5">
                          <p className="text-sm font-semibold">
                            {itemCount} {itemCount === 1 ? "item" : "items"}
                          </p>
                        </td>

                        {/* TOTAL */}

                        <td className="px-5 py-5">
                          <p className="text-sm font-black">
                            Rs. {Number(order.total || 0).toLocaleString()}
                          </p>
                        </td>

                        {/* STATUS */}

                        <td className="px-5 py-5">
                          <select
                            value={status}
                            disabled={updatingOrder === order._id}
                            onChange={(event) =>
                              updateOrderStatus(order._id, event.target.value)
                            }
                            className={`cursor-pointer rounded-full border px-3 py-2 text-[10px] font-bold tracking-wider uppercase outline-none ${getStatusStyle(
                              status
                            )}`}
                          >
                            {STATUS_OPTIONS.map((option) => (
                              <option key={option} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </td>

                        {/* ACTION */}

                        <td className="px-5 py-5 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedOrder(order)}
                            className="inline-flex cursor-pointer items-center gap-2 border border-neutral-300 px-4 py-2.5 text-[10px] font-bold uppercase transition hover:border-black"
                          >
                            <Eye size={14} />
                            View
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ORDER DETAILS MODAL */}

      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-5">
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white">
            {/* HEADER */}

            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-neutral-200 bg-white p-5">
              <div>
                <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                  Order Details
                </p>

                <h2 className="mt-1 text-lg font-black">
                  #{selectedOrder._id}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedOrder(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 transition hover:bg-neutral-200"
              >
                <X size={17} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              {/* CUSTOMER */}

              <div className="rounded-xl border border-neutral-200 p-5">
                <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                  Customer
                </p>

                <h3 className="mt-2 text-base font-bold">
                  {selectedOrder.shippingAddress?.name ||
                    selectedOrder.user?.name ||
                    "Customer"}
                </h3>

                <p className="mt-2 text-sm text-neutral-500">
                  {selectedOrder.shippingAddress?.email || "-"}
                </p>

                <p className="mt-1 text-sm text-neutral-500">
                  {selectedOrder.shippingAddress?.phone || "-"}
                </p>
              </div>

              {/* ADDRESS */}

              <div className="rounded-xl border border-neutral-200 p-5">
                <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                  Delivery Address
                </p>

                <p className="mt-3 text-sm leading-6 text-neutral-600">
                  {selectedOrder.shippingAddress?.address || "-"}

                  <br />

                  {selectedOrder.shippingAddress?.city || "-"}

                  {selectedOrder.shippingAddress?.postalCode && (
                    <> - {selectedOrder.shippingAddress.postalCode}</>
                  )}
                </p>
              </div>

              {/* ITEMS */}

              <div className="rounded-xl border border-neutral-200 p-5">
                <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                  Items
                </p>

                <div className="mt-5 space-y-4">
                  {(selectedOrder.items || []).map((item, index) => {
                    const imageUrl = item.image
                      ? item.image.startsWith("http")
                        ? item.image
                        : `${SERVER_URL}${
                            item.image.startsWith("/")
                              ? item.image
                              : `/${item.image}`
                          }`
                      : "";

                    return (
                      <div
                        key={item._id || item.product || index}
                        className="flex items-center gap-4"
                      >
                        <div className="h-16 w-14 overflow-hidden rounded-lg bg-neutral-100">
                          {imageUrl ? (
                            <img
                              src={imageUrl}
                              alt={item.name || "Product"}
                              className="h-full w-full object-cover"
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center">
                              <Package size={18} className="text-neutral-300" />
                            </div>
                          )}
                        </div>

                        <div className="flex-1">
                          <p className="text-sm font-bold">{item.name}</p>

                          <p className="mt-1 text-xs text-neutral-400">
                            Qty: {item.quantity}
                          </p>

                          <p className="mt-1 text-xs text-neutral-400">
                            Rs. {Number(item.price || 0).toLocaleString()} each
                          </p>
                        </div>

                        <p className="text-sm font-black">
                          Rs.{" "}
                          {(
                            Number(item.price || 0) * Number(item.quantity || 1)
                          ).toLocaleString()}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* STATUS */}

              <div className="rounded-xl border border-neutral-200 p-5">
                <p className="text-[9px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                  Update Order Status
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {STATUS_OPTIONS.map((status) => {
                    const currentStatus = String(
                      selectedOrder.status || "pending"
                    ).toLowerCase();

                    const active = currentStatus === status;

                    return (
                      <button
                        key={status}
                        type="button"
                        disabled={updatingOrder === selectedOrder._id}
                        onClick={() =>
                          updateOrderStatus(selectedOrder._id, status)
                        }
                        className={`rounded-full border px-4 py-2 text-[10px] font-bold uppercase transition ${
                          active
                            ? getStatusStyle(status)
                            : "border-neutral-200 bg-white text-neutral-500 hover:border-black hover:text-black "
                        }`}
                      >
                        {status}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* TOTAL */}

              <div className="rounded-xl bg-black p-5 text-white">
                <div className="flex justify-between text-sm">
                  <span className="text-neutral-400">Subtotal</span>

                  <span>
                    Rs. {Number(selectedOrder.subtotal || 0).toLocaleString()}
                  </span>
                </div>

                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-neutral-400">Shipping</span>

                  <span>
                    Rs. {Number(selectedOrder.shipping || 0).toLocaleString()}
                  </span>
                </div>

                <div className="mt-2 flex justify-between text-sm">
                  <span className="text-neutral-400">VAT</span>

                  <span>
                    Rs. {Number(selectedOrder.vat || 0).toLocaleString()}
                  </span>
                </div>

                <div className="mt-4 flex justify-between border-t border-white/20 pt-4">
                  <span className="font-bold">Grand Total</span>

                  <span className="text-xl font-black">
                    Rs. {Number(selectedOrder.total || 0).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OrderManagement;
