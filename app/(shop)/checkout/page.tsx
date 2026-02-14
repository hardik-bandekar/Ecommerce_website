"use client";

import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "@/store/cartStore";
import type { RootState } from "@/store/store";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function CheckoutPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const cartItems = useSelector((state: RootState) => state.cart.items);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const handleOrder = () => {
    if (!name || !email || !address) {
      alert("Please fill all fields");
      return;
    }

    dispatch(clearCart());
    localStorage.removeItem("cart");

    router.push("/success");
  };

  return cartItems.length === 0 ? (
    <div className="p-8">
      <h1 className="text-[#1e3a8a] font-bold">Checkout</h1>
      <p className="mt-4 text-[#1e3a8a]">Your cart is empty.</p>
    </div>
  ) : (
    <div className="min-h-screen px-10 py-8">
      <Link href="/products" className="text-[#1e3a8a] font-medium">
        ← Continue Shopping
      </Link>
      <h1 className="text-xl font-semibold mt-6 mb-2 text-[#1e3a8a]">
        Checkout
      </h1>

      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6">
          <div className=" rounded-2xl p-[1px] bg-gradient-to-br from-white/20 to-yellow-200/60 shadow-sm backdrop-blur transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_15px_40px_rgba(30,58,138,0.35)] ">
            <div className="bg-white/30 backdrop-blur rounded-2xl px-4 py-4">
              <h2 className="font-semibold mb-2 text-[#1e3a8a]">
                Shipping Information
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />

                <input
                  type="email"
                  placeholder="Phone"
                  className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <input
                type="text"
                placeholder="Address"
                className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full mt-4 focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <input
                  type="text"
                  placeholder="City"
                  className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
                />
                <input
                  type="text"
                  placeholder="ZIP Code"
                  className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl p-[1px] bg-gradient-to-br from-white/20 to-yellow-200/60 shadow-sm backdrop-blur transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_15px_40px_rgba(30,58,138,0.35)]">
            <div className="bg-white/30 backdrop-blur rounded-2xl px-4 py-4">
              <h2 className="font-semibold mb-2 text-[#1e3a8a]">Payment</h2>

              <input
                type="text"
                placeholder="Card Number"
                className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
              />

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <input
                  type="text"
                  placeholder="Expiry"
                  className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  className="bg-white/60 border border-yellow-200/40 p-2 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-yellow-300 text-[#1e3a8a]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl p-[1px] bg-gradient-to-br from-white/40 to-yellow-200/40 shadow-sm backdrop-blur h-fit transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_15px_40px_rgba(30,58,138,0.35)]">
          <div className="bg-white/30 backdrop-blur rounded-2xl px-6 py-6">
            <h2 className="font-semibold mb-5 text-[#1e3a8a] text-lg">
              Order Summary
            </h2>

            <div className="space-y-2 text-sm mb-4 border-b-2 border-yellow-300/40">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between text-[#1e3a8a]"
                >
                  <span>
                    {item.title} × {item.quantity}
                  </span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between text-md mb-2 ">
              <span className="text-[#1e3a8a]">Subtotal</span>
              <span className="text-[#1e3a8a]">₹{totalPrice.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-md mb-4">
              <span className="text-[#1e3a8a]">Shipping charges</span>
              <span className="text-[#1e3a8a]">₹5.99</span>
            </div>
            <div className="flex justify-between font-semibold border-t-2 border-yellow-500/40 pt-3 mb-6">
              <span className="text-[#1e3a8a] text-base">Total</span>
              <span className="text-[#F59E0B] text-xl">
                ₹{(totalPrice + 5.99).toFixed(2)}
              </span>
            </div>

            <button
              onClick={handleOrder}
              className="w-full text-white font-medium py-3 rounded-xl  bg-[#F59E0B] hover:bg-[#FACC15] transition shadow-lg border border-transparent hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
