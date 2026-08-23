import { Link } from "react-router-dom";
import { Check, ShoppingBag, ArrowRight } from "lucide-react";

function OrderSuccess() {
  const order = JSON.parse(localStorage.getItem("lastOrder"));

  return (
    <main className="min-h-[75vh] bg-[#fafafa]">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-6 py-20 text-center">
        {/* SUCCESS ICON */}
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-black text-white">
          <Check size={40} strokeWidth={1.5} />
        </div>

        <p className="mt-8 text-[10px] font-semibold tracking-[0.4em] text-neutral-400">
          CULTURE444
        </p>

        <h1 className="mt-3 text-4xl font-black tracking-tight text-neutral-950 sm:text-5xl">
          Order Confirmed
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-neutral-500">
          Thank you for your order. Your order has been successfully placed and
          we'll start preparing it shortly.
        </p>

        {/* ORDER INFO */}
        {order && (
          <div className="mt-8 w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 text-left">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <span className="text-xs text-neutral-400">ORDER ID</span>

              <span className="max-w-45 truncate text-xs font-semibold text-neutral-800">
                {order._id}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-neutral-100 py-4">
              <span className="text-xs text-neutral-400">STATUS</span>

              <span className="text-xs font-semibold text-green-600">
                {order.status || "pending"}
              </span>
            </div>

            <div className="flex items-center justify-between pt-4">
              <span className="text-xs text-neutral-400">TOTAL</span>

              <span className="text-lg font-black text-neutral-950">
                Rs. {Number(order.total || 0).toLocaleString()}
              </span>
            </div>
          </div>
        )}

        {/* BUTTONS */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to="/shop"
            className="group flex items-center justify-center gap-3 bg-black px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-white transition hover:bg-neutral-800"
          >
            CONTINUE SHOPPING
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-1"
            />
          </Link>

          <Link
            to="/orders"
            className="flex items-center justify-center gap-3 border border-neutral-300 bg-white px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-neutral-900 transition hover:border-black"
          >
            <ShoppingBag size={15} />
            VIEW MY ORDERS
          </Link>
        </div>
      </div>
    </main>
  );
}

export default OrderSuccess;
