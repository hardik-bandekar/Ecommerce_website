"use client";

import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartStore";
import { ShoppingCartOutlined } from "@ant-design/icons";

interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  rating: number;
  category: string;
  discountPercentage: number;
  stock: number;
  brand: string;
}

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const dispatch = useDispatch();

  return (
    <div className="relative bg-white rounded-2xl border-3 border-[#FFE58F] shadow-sm transform-gpu transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.015] hover:shadow-[0_15px_40px_rgba(30,58,138,0.35)] overflow-hidden">
      <div className="absolute top-3 left-3 z-10 bg-green-500 text-white text-xs font-semibold px-2 py-1 rounded-md shadow">
        -{product.discountPercentage}%
      </div>
      <Link href={`/products/${product.id}`}>
        <div className="relative h-44 flex items-center justify-center bg-[#FFF9DB] cursor-pointer">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-full max-w-full object-contain p-3"
          />
          <span className="absolute bottom-0 left-0 bg-white/90 backdrop-blur px-2 py-1 text-xs rounded-tr-md text-[#1e3a8a] ">
            {product.category}
          </span>
        </div>
      </Link>
      <div className="p-3 space-y-2">
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-[#1e3a8a] text-sm leading-snug hover:text-[#F59E0B] cursor-pointer">
            {product.title}
          </h3>
        </Link>

        <p className="text-xs text-[#1e3a8a]">{product.brand}</p>

        <div className="flex items-center gap-3 text-xs pt-1">
          <span className="text-yellow-500 font-medium">
            ⭐ {product.rating}
          </span>
          <span className="text-[#1e3a8a]">
            {product.stock > 0 ? `${product.stock} left` : "Out of stock"}
          </span>
        </div>

        <div className="flex items-center justify-between pt-2">
          <p className="text-lg font-bold text-[#F59E0B]">₹{product.price}</p>

          <button
            onClick={() =>
              dispatch(
                addToCart({
                  id: product.id,
                  title: product.title,
                  price: product.price,
                  thumbnail: product.thumbnail,
                  quantity: 1,
                }),
              )
            }
            className="flex items-center gap-2 px-2 py-2 rounded-xl bg-[#F59E0B] text-white text-base border border-transparent hover:bg-[#FACC15] hover:border-[#1e3a8a] transition-all duration-300 shadow-sm"
          >
            <ShoppingCartOutlined /> Add
          </button>
        </div>
      </div>
    </div>
  );
}
