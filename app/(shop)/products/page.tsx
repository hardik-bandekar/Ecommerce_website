import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types/product";
import ProductFilters from "@/components/ProductFilters";

interface ProductsResponse {
  products: Product[];
  total: number;
}

interface Category {
  slug: string;
  name: string;
}

interface Props {
  searchParams: Promise<{
    page?: string;
    category?: string;
    sortBy?: string;
    order?: string;
    q?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const category = params.category || "";
  const sortBy = params.sortBy || "";
  const order = params.order || "";
  const q = params.q || "";

  const limit = 10;
  const skip = (page - 1) * limit;

  let url: string;
  const base = process.env.DUMMY_JSON_BASE_URL;

  if (q) {
    url = `${base}/products/search?q=${q}&limit=${limit}&skip=${skip}`;
  } else if (category) {
    url = `${base}/products/category/${category}?limit=${limit}&skip=${skip}`;
  } else {
    url = `${base}/products?limit=${limit}&skip=${skip}`;
  }

  if (sortBy && order) {
    url += `&sortBy=${sortBy}&order=${order}`;
  }

  const productsRes = await fetch(url, {
    cache: "no-store",
  });

  if (!productsRes.ok) {
    throw new Error("Product fetching failed.");
  }

  const data: ProductsResponse = await productsRes.json();
  const totalPages = Math.ceil(data.total / limit);

  const categoriesRes = await fetch(
    `${process.env.DUMMY_JSON_BASE_URL}/products/categories`,
    { cache: "no-store" },
  );

  if (!categoriesRes.ok) {
    throw new Error("Categories fetching failed.");
  }

  const categories: Category[] = await categoriesRes.json();

  return (
    <div className="min-h-screen px-10 py-8">
      {/* <h1 className="text-3xl font-bold mb-8 text-[#F59E0B]">
        Explore Products
      </h1> */}

      <ProductFilters categories={categories} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center items-center gap-1 mt-10">
        <Link
          href={`/products?page=${page - 1}&category=${category}&sortBy=${sortBy}&order=${order}&q=${q}`}
          className={`px-3 py-2 rounded-lg border bg-white border-[#FFEC96] text-[#1e3a8a] hover:bg-[#FFED7D] transition ${page <= 1 ? "pointer-events-none opacity-40" : ""}`}
        >
          ‹
        </Link>

        <div className="flex gap-1 overflow-x-auto scrollbar-hide max-w-[70vw] sm:max-w-none px-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .slice(Math.max(0, page - 5), Math.min(totalPages, page + 5))
            .map((pageNumber) => (
              <Link
                key={pageNumber}
                href={`/products?page=${pageNumber}&category=${category}&sortBy=${sortBy}&order=${order}&q=${q}`}
                className={`min-w-[36px] h-9 flex items-center justify-center rounded-lg border text-sm font-medium transition flex-shrink-0
          ${
            page === pageNumber
              ? "bg-[#F59E0B] text-white border-[#F59E0B] shadow-sm"
              : "bg-white text-[#1e3a8a] border-[#FFEC96] hover:bg-[#FFED7D]"
          }`}
              >
                {pageNumber}
              </Link>
            ))}
        </div>

        <Link
          href={`/products?page=${page + 1}&category=${category}&sortBy=${sortBy}&order=${order}&q=${q}`}
          className={`px-3 py-2 rounded-lg border bg-white border-[#FFEC96] text-[#1e3a8a] hover:bg-[#FFED7D] transition ${page >= totalPages ? "pointer-events-none opacity-40" : ""}`}
        >
          ›
        </Link>
      </div>
    </div>
  );
}
