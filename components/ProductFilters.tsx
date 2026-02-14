"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState } from "react";
import Link from "next/link";
import {
  DoubleLeftOutlined,
  DoubleRightOutlined,
  DownOutlined,
  LeftOutlined,
  RightOutlined,
  SearchOutlined,
} from "@ant-design/icons";

interface Category {
  slug: string;
  name: string;
}

interface Props {
  categories: Category[];
}

export default function ProductFilters({ categories }: Props) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const category = searchParams.get("category") || "";
  const initialQuery = searchParams.get("q") || "";
  const [search, setSearch] = useState(initialQuery);

  const updateParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.set("page", "1");
    router.push(`/products?${params.toString()}`);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateParams("q", search);
  };

  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -300 : 300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="flex flex-col gap-2 mb-4">
      <div className="flex flex-col md:flex-row items-center gap-3">
        <form
          onSubmit={handleSearch}
          className="flex items-center w-full relative"
        >
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full h-10 pl-12 pr-4 rounded-full bg-white border border-[#FFEC96] text-[#1e3a8a] placeholder:text-[#F59E0B]/60 text-sm leading-none focus:outline-none focus:ring-1 focus:ring-[#FACC15] focus:border-[#FACC15] shadow-sm"
          />
          <span className="absolute left-4 text-[#F59E0B]">
            <SearchOutlined />
          </span>
        </form>

        <div className="relative w-full md:w-44">
          <select
            value={searchParams.get("order") || ""}
            onChange={(e) => {
              const params = new URLSearchParams(searchParams.toString());
              params.set("sortBy", "title");
              params.set("order", e.target.value);
              params.set("page", "1");
              router.push(`/products?${params.toString()}`);
            }}
            className="appearance-none w-full h-10 px-3 pr-10 rounded-full bg-white border border-[#FFEC96] text-[#1e3a8a] text-sm leading-none focus:outline-none focus:ring-1 focus:ring-[#FACC15] focus:border-[#FACC15] shadow-sm"
          >
            <option value="">Newest</option>
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>

          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[#F59E0B] text-xs pointer-events-none">
            <DownOutlined />
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-1">
        <button
          onClick={() => scroll("left")}
          className="flex-shrink-0 text-[#1e3a8a] hover:text-[#FFED7D]"
        >
          <DoubleLeftOutlined />
        </button>
        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto scroll-smooth whitespace-nowrap scrollbar-hide items-center flex-1"
        >
          <Link
            href="/products"
            className={`h-9 px-4 flex items-center justify-center rounded-full text-sm font-medium transition-all flex-shrink-0
      ${
        !category
          ? "bg-[#F59E0B] text-white shadow-md"
          : "bg-white text-[#1e3a8a] border border-[#1e3a8a] hover:bg-[#FFED7D]"
      }`}
          >
            All
          </Link>

          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/products?category=${cat.slug}`}
              className={`h-9 px-4 flex items-center justify-center rounded-full text-sm font-medium transition-all flex-shrink-0
        ${
          category === cat.slug
            ? "bg-[#F59E0B] text-white shadow-md"
            : "bg-white text-[#1e3a8a] border border-[#FFEC96] hover:bg-[#FFED7D]"
        }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>
        <button
          onClick={() => scroll("right")}
          className="flex-shrink-0 text-[#1e3a8a] hover:text-[#FFED7D]"
        >
          <DoubleRightOutlined />
        </button>
      </div>
    </div>
  );
}
