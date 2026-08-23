import { useEffect, useState } from "react";
import api from "../api/api";
import ProductCard from "../components/Product/ProductCard";

function Shop() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // CATEGORY: all by default
  const [selectedCategory, setSelectedCategory] = useState("all");

  // GENDER: empty = all genders
  const [selectedGender, setSelectedGender] = useState("");

  const [loading, setLoading] = useState(true);
  const [categoryLoading, setCategoryLoading] = useState(true);

  // =====================================================
  // FETCH PRODUCTS
  // =====================================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        const response = await api.get("/products");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.products || [];

        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(
          "Failed to fetch products:",
          error.response?.data || error.message
        );

        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // =====================================================
  // FETCH CATEGORIES
  // =====================================================

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setCategoryLoading(true);

        const response = await api.get("/categories");

        const data = Array.isArray(response.data)
          ? response.data
          : response.data?.categories || [];

        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(
          "Failed to fetch categories:",
          error.response?.data || error.message
        );

        setCategories([]);
      } finally {
        setCategoryLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // =====================================================
  // FILTER PRODUCTS
  // =====================================================

  const filteredProducts = products.filter((product) => {
    // CATEGORY FILTER
    const productCategoryId =
      typeof product.category === "object"
        ? product.category?._id
        : product.category;

    const categoryMatch =
      selectedCategory === "all" || productCategoryId === selectedCategory;

    // GENDER FILTER
    const productGender = (product.gender || "unisex").toLowerCase();

    const genderMatch =
      selectedGender === "" || productGender === selectedGender;

    return categoryMatch && genderMatch;
  });

  // =====================================================
  // CURRENT CATEGORY NAME
  // =====================================================

  const currentCategoryName =
    selectedCategory === "all"
      ? "All Products"
      : categories.find((category) => category._id === selectedCategory)
          ?.name || "Products";

  // =====================================================
  // GENDER DISPLAY NAME
  // =====================================================

  const currentGenderName =
    selectedGender === "male"
      ? "Men"
      : selectedGender === "female"
        ? "Women"
        : selectedGender === "unisex"
          ? "Unisex"
          : "";

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <section className="flex min-h-[60vh] items-center justify-center bg-[#f3f1ec]">
        <p className="text-sm tracking-widest text-neutral-500 uppercase">
          Loading products...
        </p>
      </section>
    );
  }

  return (
    <main className="min-h-screen bg-[#f3f1ec]">
      {/* =================================================
          HEADER
      ================================================= */}

      <section className="px-5 pt-16 pb-12 sm:px-8 lg:px-10 lg:pt-24 lg:pb-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-8 bg-[#a8895e]" />

            <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
              CULTURE444
            </p>
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-5xl leading-[0.9] font-black tracking-tighter text-neutral-950 uppercase sm:text-6xl lg:text-7xl">
                Shop
                <br />
                Collection
              </h1>
            </div>

            <p className="max-w-md text-sm leading-6 text-neutral-500">
              Discover our collection of refined essentials, modern silhouettes
              and timeless pieces designed for everyday style.
            </p>
          </div>
        </div>
      </section>

      {/* =================================================
          CATEGORY BUTTONS + GENDER DROPDOWN
      ================================================= */}

      <section className="px-5 pb-10 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-5 border-y border-neutral-300 py-5 lg:flex-row lg:items-center lg:justify-between">
            {/* CATEGORY BUTTONS */}

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-5 py-2.5 text-[10px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 ${
                  selectedCategory === "all"
                    ? "bg-black text-white"
                    : "border border-neutral-300 bg-white text-neutral-700 hover:bg-black hover:text-white"
                }`}
              >
                All Products
              </button>

              {categoryLoading ? (
                <p className="px-3 py-2 text-[10px] tracking-[0.15em] text-neutral-400 uppercase">
                  Loading categories...
                </p>
              ) : (
                categories.map((category) => (
                  <button
                    key={category._id}
                    type="button"
                    onClick={() => setSelectedCategory(category._id)}
                    className={`px-5 py-2.5 text-[10px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 ${
                      selectedCategory === category._id
                        ? "bg-black text-white"
                        : "border border-neutral-300 bg-white text-neutral-700 hover:bg-black hover:text-white"
                    }`}
                  >
                    {category.name}
                  </button>
                ))
              )}
            </div>

            {/* GENDER DROPDOWN */}

            <div className="flex shrink-0 items-center gap-3">
              <span className="text-[9px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                Gender
              </span>

              <select
                value={selectedGender}
                onChange={(e) => setSelectedGender(e.target.value)}
                className="min-w-36 cursor-pointer border border-neutral-300 bg-white px-4 py-2.5 text-[10px] font-semibold tracking-[0.15em] text-neutral-800 uppercase transition outline-none focus:border-black"
              >
                <option value="">All</option>
                <option value="male">Men</option>
                <option value="female">Women</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          PRODUCTS
      ================================================= */}

      <section className="px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-7xl">
          {filteredProducts.length === 0 ? (
            <div className="py-20 text-center">
              <p className="text-sm tracking-widest text-neutral-500 uppercase">
                No products found
              </p>

              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("all");
                  setSelectedGender("");
                }}
                className="mt-5 border-b border-black pb-1 text-[9px] font-bold tracking-[0.2em] uppercase"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* RESULT INFO */}

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.15em] text-neutral-500 uppercase">
                    {currentCategoryName}
                  </p>

                  {currentGenderName && (
                    <p className="mt-1 text-[9px] tracking-[0.15em] text-[#a8895e] uppercase">
                      {currentGenderName}
                    </p>
                  )}
                </div>

                <p className="text-[10px] tracking-[0.15em] text-neutral-400 uppercase">
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "Product" : "Products"}
                </p>
              </div>

              {/* PRODUCT GRID */}

              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product._id} product={product} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
}

export default Shop;
