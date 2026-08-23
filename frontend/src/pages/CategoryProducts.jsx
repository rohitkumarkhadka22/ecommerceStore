import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../api/api";
import ProductCard from "../components/Product/ProductCard";

function CategoryProducts() {
  const { slug } = useParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");

        const allProducts = response.data.products || [];

        const filteredProducts = allProducts.filter(
          (product) => product.category?.slug === slug
        );

        setProducts(filteredProducts);
      } catch (error) {
        console.error(
          "Failed to fetch category products:",
          error.response?.data || error.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [slug]);

  if (loading) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center bg-[#f3f1ec]">
        <p className="text-sm tracking-widest text-neutral-500 uppercase">
          Loading products...
        </p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f1ec] px-5 py-16 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#a8895e]" />

            <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
              CULTURE444 COLLECTION
            </p>
          </div>

          <h1 className="text-4xl font-black tracking-tight text-neutral-950 uppercase sm:text-5xl">
            {slug}
          </h1>
        </div>

        {/* PRODUCTS */}
        {products.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-sm tracking-widest text-neutral-500 uppercase">
              No products in this category
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default CategoryProducts;
