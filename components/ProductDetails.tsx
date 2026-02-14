"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "@/store/cartStore";
import Link from "next/link";
import {
  ArrowLeftOutlined,
  BarcodeOutlined,
  CalendarOutlined,
  ClockCircleOutlined,
  CodeSandboxOutlined,
  DownOutlined,
  DragOutlined,
  GoldOutlined,
  RetweetOutlined,
} from "@ant-design/icons";
import { Product } from "@/types/product";

export default function ProductDetails({ product }: { product: Product }) {
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen px-10 py-8 flex flex-col">
      <Link href="/products" className="text-[#1e3a8a] font-medium">
        <ArrowLeftOutlined /> Back to Products
      </Link>

      <div className="flex-1 grid lg:grid-cols-3 gap-10 items-center">
        <div className="flex flex-col justify-center h-full space-y-4">
          <p className="text-sm uppercase tracking-wide text-[#1e3a8a] font-medium">
            {product.brand}
          </p>
          <h1 className="text-4xl font-bold text-[#1e3a8a] leading-tight">
            {product.title}
          </h1>
          <span className="w-fit bg-yellow-100 text-[#1e3a8a] px-3 py-1 rounded-full text-sm font-medium  border-1 border-[#f5b800]">
            {product.category}
          </span>
          <p className="text-[#1e3a8a] leading-relaxed max-w-md">
            {product.description}
          </p>
        </div>

        <div className="flex flex-col items-center justify-center">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-[900px] w-auto object-contain"
          />
          <div className="mt-8 text-center">
            <p className="text-4xl font-bold text-[#F59E0B] mb-2">
              ₹{product.price}
            </p>
            <p className="text-green-600 text-sm mb-1">
              {product.discountPercentage}% off
            </p>
            <p className="text-yellow-500 text-sm ">⭐ {product.rating}</p>
          </div>

          <div className="mt-4 flex flex-col items-center gap-2">
            <button
              onClick={() =>
                dispatch(
                  addToCart({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    thumbnail: product.thumbnail,
                    quantity: product.minimumOrderQuantity || 1,
                  }),
                )
              }
              className="bg-[#F59E0B] hover:bg-[#FACC15] text-white px-8 py-3 rounded-xl shadow-lg  border border-transparent hover:border-[#1e3a8a] hover:text-[#1e3a8a]"
            >
              Add To Cart
            </button>
            <p className="text-sm text-[#1e3a8a]">
              Min Qty: {product.minimumOrderQuantity}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <details className="group rounded-2xl p-[1px] bg-gradient-to-br from-white/40 to-yellow-200/40 shadow-sm backdrop-blur">
            <summary className="list-none cursor-pointer font-semibold text-[#F09B0C] px-5 py-4 flex justify-between items-center">
              <span>Additional Information</span>
              <span className="transition-transform duration-300 group-open:rotate-180">
                <DownOutlined />
              </span>
            </summary>

            <div className="px-5 pb-5 text-sm  text-[#1e3a8a] divide-y divide-yellow-200/40">
              <div className="grid grid-cols-[22px_120px_1fr] items-center py-2">
                <CodeSandboxOutlined />
                <span className="text-gray-500">Stock</span>
                <span className="font-medium  text-[#1e3a8a]">
                  {product.stock}
                </span>
              </div>

              <div className="grid grid-cols-[22px_120px_1fr] items-center py-2">
                <BarcodeOutlined />
                <span className="text-gray-500">SKU</span>
                <span className="font-medium text-[#1e3a8a]">
                  {product.sku}
                </span>
              </div>

              <div className="grid grid-cols-[22px_120px_1fr] items-center py-2">
                <GoldOutlined />
                <span className="text-gray-500">Weight</span>
                <span className="font-medium text-[#1e3a8a]">
                  {product.weight}g
                </span>
              </div>

              <div className="grid grid-cols-[22px_120px_1fr] items-center py-2">
                <DragOutlined />
                <span className="text-gray-500">Size</span>
                <span className="font-medium text-[#1e3a8a]">
                  {product.dimensions.width} × {product.dimensions.height} ×{" "}
                  {product.dimensions.depth}
                </span>
              </div>

              <div className="grid grid-cols-[22px_120px_1fr] items-center py-2">
                <CalendarOutlined />
                <span className="text-gray-500">Warranty</span>
                <span className="font-medium text-[#1e3a8a]">
                  {product.warrantyInformation}
                </span>
              </div>

              <div className="grid grid-cols-[22px_120px_1fr] items-center py-2">
                <ClockCircleOutlined />
                <span className="text-gray-500">Status</span>
                <span className="font-medium text-[#1e3a8a]">
                  {product.availabilityStatus}
                </span>
              </div>

              <div className="grid grid-cols-[22px_120px_1fr] items-center py-2">
                <RetweetOutlined />
                <span className="text-gray-500">Return</span>
                <span className="font-medium text-[#1e3a8a]">
                  {product.returnPolicy}
                </span>
              </div>
            </div>
          </details>

          <details className="group rounded-2xl p-[1px] bg-gradient-to-br from-white/40 to-yellow-200/40 shadow-sm backdrop-blur">
            <summary className="list-none cursor-pointer font-semibold text-[#F09B0C] px-5 py-4 flex justify-between items-center">
              <span>Customer Reviews</span>

              <span className="transition-transform duration-300 group-open:rotate-180">
                <DownOutlined />
              </span>
            </summary>

            <div className="px-5 pb-5 space-y-4">
              {product.reviews.length === 0 ? (
                <p className="text-[#1e3a8a] text-sm">No reviews yet.</p>
              ) : (
                product.reviews.map((review, i) => (
                  <div
                    key={i}
                    className="rounded-xl bg-white/30 backdrop-blur px-4 py-3 border border-yellow-200/40"
                  >
                    <div className="flex justify-between items-center">
                      <p className="font-medium text-[#1e3a8a]">
                        {review.reviewerName}
                      </p>

                      <p className="text-xs text-gray-500">{review.date}</p>
                    </div>

                    <p className="text-yellow-600 text-sm mt-1">
                      ⭐ {review.rating} / 5
                    </p>
                    <p className="text-[#1e3a8a] text-sm mt-1 leading-relaxed">
                      {review.comment}
                    </p>
                  </div>
                ))
              )}
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
