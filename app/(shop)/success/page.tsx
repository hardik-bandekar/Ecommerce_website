import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="rounded-3xl p-[1px] bg-gradient-to-br from-white/40 to-yellow-200/40 shadow-lg backdrop-blur max-w-md w-full transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_15px_40px_rgba(30,58,138,0.35)]">
        <div className="bg-white/30 backdrop-blur rounded-3xl px-10 py-12 text-center">
          <div className="mx-auto w-20 h-20 flex items-center justify-center rounded-full bg-yellow-100/70 border-4 border-[#F59E0B] shadow-sm">
            <svg
              className="w-10 h-10 text-[#F59E0B]"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h1 className="mt-6 text-3xl font-semibold text-[#1e3a8a]">
            Order Confirmed!
          </h1>
          <p className="mt-3 text-[#1e3a8a] leading-relaxed">
            Thank you for your purchase. Your order is on its way.
          </p>

          <Link
            href="/products"
            className="inline-block mt-8 px-8 py-3 rounded-xl text-white font-medium bg-[#F59E0B] hover:bg-[#FACC15] transition shadow-lg border border-transparent hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
