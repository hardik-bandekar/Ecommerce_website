import { notFound } from "next/navigation";
import { Product } from "@/types/product";
import ProductDetails from "@/components/ProductDetails";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;

  const res = await fetch(`${process.env.DUMMY_JSON_BASE_URL}/products/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return notFound();
  }
  const product: Product = await res.json();

  return <ProductDetails product={product} />;
}
