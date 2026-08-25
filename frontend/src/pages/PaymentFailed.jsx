import { Link, useSearchParams } from "react-router-dom";
import { XCircle } from "lucide-react";

function PaymentFailed() {
  const [searchParams] = useSearchParams();

  const orderId = searchParams.get("orderId");

  return (
    <main className="min-h-[70vh] bg-[#fafafa]">
      <div className="mx-auto flex max-w-xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 text-black">
          <XCircle size={36} strokeWidth={1.5} />
        </div>

        <p className="mt-8 text-[10px] font-semibold tracking-[0.4em] text-neutral-400">
          CULTURE444
        </p>

        <h1 className="mt-3 text-4xl font-black tracking-tight">
          Payment Failed
        </h1>

        <p className="mt-4 text-sm leading-6 text-neutral-500">
          Your payment could not be completed. Please try again.
        </p>

        {orderId && (
          <p className="mt-4 text-xs text-neutral-400">Order ID: {orderId}</p>
        )}

        <div className="mt-8 flex gap-3">
          <Link
            to="/checkout"
            className="bg-black px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-white"
          >
            TRY AGAIN
          </Link>

          <Link
            to="/shop"
            className="border border-neutral-200 bg-white px-7 py-4 text-[10px] font-bold tracking-[0.2em]"
          >
            CONTINUE SHOPPING
          </Link>
        </div>
      </div>
    </main>
  );
}

export default PaymentFailed;
