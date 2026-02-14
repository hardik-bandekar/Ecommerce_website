"use client";

import Link from "next/link";
import { ShopOutlined } from "@ant-design/icons";

export default function Footer() {
  return (
    <footer className=" px-3 sm:px-4 lg:px-6 pb-6">
      <div className="relative flex items-center justify-between px-6 py-3 rounded-3xl backdrop-blur-4xl bg-[#facc15]/70 border border-yellow-300 text-[#1e3a8a]">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/30 to-transparent rounded-t-3xl pointer-events-none" />
        <div className="flex items-center gap-2 relative z-10">
          <span className="text-xs opacity-90 ml-2 hidden sm:block">
            © 2026 All rights reserved
          </span>
        </div>

        <div className="flex gap-5 text-sm relative z-10">
          <Link href="#" className="hover:text-yellow-100 transition">
            Terms
          </Link>
          <Link href="#" className="hover:text-yellow-100 transition">
            Privacy
          </Link>
          <Link href="#" className="hover:text-yellow-100 transition">
            Cookies
          </Link>
        </div>
      </div>
    </footer>
  );
}
