"use client";

export const dynamic = "force-dynamic";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/store/store";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "@/store/cartStore";
import Link from "next/link";

interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
}

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector((state: RootState) => state.cart.items);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  return !items.length ? (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Cart</h1>
      <p className="mt-4 text-gray-600">Your cart is empty 🛒</p>
    </div>
  ) : (
    <div className="min-h-screen px-10 py-8">
      <Link href="/products" className="text-[#1e3a8a] font-medium">
        ← Continue Shopping
      </Link>
      <h1 className="text-xl font-semibold mt-6 mb-2 text-[#1e3a8a]">
        Your Cart
      </h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-5">
          {items.map((item) => {
            const lineTotal = item.price * item.quantity;

            return (
              <div
                key={item.id}
                className=" flex items-center gap-6 rounded-2xl p-[1px] bg-gradient-to-br from-white/40 to-yellow-200/40 shadow-sm backdrop-blur transition-all duration-500 ease-out  hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_15px_40px_rgba(30,58,138,0.35)]"
              >
                <div className="flex items-center gap-6 bg-white/30 backdrop-blur px-5 py-2 rounded-2xl w-full">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="w-20 h-20 object-contain"
                  />

                  <div className="flex-1">
                    <h2 className="font-medium text-[#1e3a8a]">{item.title}</h2>
                    <p className="text-[#F59E0B] text-base mt-2">
                      ₹{item.price}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                      className="w-8 h-8 rounded-lg bg-white/40 hover:bg-white/60 text-[#1e3a8a]"
                    >
                      −
                    </button>
                    <span className="font-medium w-6 text-center text-[#1e3a8a]">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => dispatch(increaseQuantity(item.id))}
                      className="w-8 h-8 rounded-lg bg-white/40 hover:bg-white/60 text-[#1e3a8a]"
                    >
                      +
                    </button>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-[#1e3a8a] text-lg">
                      ₹{lineTotal.toFixed(2)}
                    </p>
                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="text-red-400 text-sm mt-2 hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className=" rounded-2xl p-[1px] bg-gradient-to-br from-white/40 to-yellow-200/40 shadow-sm backdrop-blur h-fit transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_15px_40px_rgba(30,58,138,0.35)]">
          <div className="bg-white/30 backdrop-blur rounded-2xl px-6 py-6">
            <h2 className="font-semibold mb-5 text-[#1e3a8a] text-lg">
              Order Summary
            </h2>

            <div className="flex justify-between mb-2 text-md">
              <span className="text-[#1e3a8a]">Subtotal</span>
              <span className="text-[#1e3a8a]">₹{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between mb-4 text-md">
              <span className="text-[#1e3a8a]">Shipping charges</span>
              <span className="text-[#1e3a8a]">₹5.99</span>
            </div>
            <div className="flex justify-between font-semibold border-t-2 border-yellow-500/40 pt-3 mb-6">
              <span className="text-[#1e3a8a] text-base">Total</span>
              <span className="text-[#F59E0B] text-xl">
                ₹{(subtotal + 5.99).toFixed(2)}
              </span>
            </div>

            <Link
              href="/checkout"
              className="block text-center font-medium text-white py-3 rounded-xl shadow-lg transition bg-[#F59E0B] hover:bg-[#FACC15] border border-transparent hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
