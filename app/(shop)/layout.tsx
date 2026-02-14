export const dynamic = "force-dynamic";
import AuthLoader from "@/components/AuthLoader";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <AuthLoader />
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
