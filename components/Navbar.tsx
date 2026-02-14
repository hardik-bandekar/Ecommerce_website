"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import {
  ShoppingCartOutlined,
  LogoutOutlined,
  ShopOutlined,
} from "@ant-design/icons";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const cart = useSelector((state: RootState) => state.cart.items);
  const user = useSelector((state: RootState) => state.auth.user);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // scroll effect
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/login";
  };

  return (
    <header className="sticky top-2 z-50 px-3 sm:px-4 lg:px-6">
      <nav
        className={`relative flex items-center justify-between px-6 py-3 rounded-3xl backdrop-blur-3xl transition-all duration-300
      ${
        isScrolled
          ? "bg-[#facc15]/80 border border-yellow-300 shadow-[0_20px_60px_rgba(0,0,0,0.18)]"
          : "bg-[#facc15]/60 border border-yellow-200"
      }`}
      >
        <div className="absolute top-0 pointer-events-none left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-3xl" />

        <Link
          href="/products"
          className="flex items-center gap-2 relative z-10 text-[#1e3a8a]"
        >
          <ShopOutlined className="text-xl text-[#1e3a8a]" />

          <span className="text-lg font-bold tracking-wide text-[#1e3a8a]">
            Ecommerce
          </span>
        </Link>

        <div className="relative z-10 flex items-center gap-6 text-[#1e3a8a]">
          {user && (
            <span className="text-sm opacity-90">Hi, {user.username}</span>
          )}

          <Link
            href="/cart"
            className="relative hover:text-yellow-100 transition"
          >
            <ShoppingCartOutlined className="text-lg" />

            {cartCount > 0 && (
              <span className="rounded-full absolute -top-2 -right-3 bg-white text-yellow-600 text-xs px-1.5 py-0.5 font-semibold">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={logout}
            className="hover:text-yellow-100 transition"
            aria-label="Logout"
          >
            <LogoutOutlined className="text-lg" />
          </button>
        </div>
      </nav>
    </header>
  );
}
