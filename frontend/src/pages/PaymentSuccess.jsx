import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function PaymentSuccess() {
  const [searchParams] = useSearchParams();

  const orderId =
    searchParams.get("orderId");

  return (
    <main className="min-h-[70vh] bg-[#fafafa]">
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-6 py-24 text-center">

        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-black text-white">
          <CheckCircle size={36} strokeWidth={1.5} />
        </div>

        <p className="mt-8 text-[10px] font-semibold tracking-[0.4em] text-neutral-400">
          CULTURE444
        </p>

        <h1 className="mt-3 text-4xl font-black tracking-tight">
          Payment Successful
        </h1>

        <p className="mt-4 text-sm leading-6 text-neutral-500">
          Your payment has been verified successfully
          and your order has been confirmed.
        </p>

        {orderId && (
          <p className="mt-4 text-xs text-neutral-400">
            Order ID: {orderId}
          </p>
        )}

        <Link
          to="/orders"
          className="mt-8 bg-black px-8 py-4 text-[10px] font-bold tracking-[0.2em] text-white transition hover:bg-neutral-800"
        >
          VIEW MY ORDERS
        </Link>

      </div>
    </main>
  );
}

export default PaymentSuccess;