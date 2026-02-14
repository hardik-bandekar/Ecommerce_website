"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUser } from "@/store/authStore";
import { usePathname } from "next/navigation";

export default function AuthInitializer() {
  const dispatch = useDispatch();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith("/login")) return;

    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) return;

        const user = await res.json();
        dispatch(setUser(user));
      } catch {
        console.log("Athentication failed.");
      }
    };
    fetchUser();
  }, [dispatch, pathname]);

  return null;
}
