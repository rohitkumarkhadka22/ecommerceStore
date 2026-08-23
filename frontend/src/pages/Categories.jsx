import { useEffect, useState } from "react";
import axios from "axios";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SERVER_URL = "http://localhost:8000";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${SERVER_URL}${image.startsWith("/") ? image : `/${image}`}`;
  };

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        setLoading(true);

        const response = await axios.get(`${SERVER_URL}/api/categories`);

        console.log("Categories from backend:", response.data);

        const data =
          response.data.categories || response.data.data || response.data;

        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error(
          "Failed to fetch categories:",
          error.response?.data || error.message
        );

        setError("Failed to load categories.");
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <main className="min-h-screen bg-[#f4f2ee]">
      {/* ================= HEADER ================= */}
      <section className="px-5 pt-14 pb-10 sm:px-8 lg:px-10 lg:pt-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#a8895e]" />

            <p className="text-[10px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
              Explore
            </p>
          </div>

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-4xl font-bold tracking-[-0.03em] text-neutral-950 uppercase sm:text-5xl lg:text-6xl">
                Categories
              </h1>

              <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-500">
                Explore our collection by category and discover pieces designed
                for your everyday style.
              </p>
            </div>

            <p className="text-[10px] font-semibold tracking-[0.2em] text-neutral-400 uppercase">
              {categories.length} Categories
            </p>
          </div>
        </div>
      </section>

      {/* ================= LOADING ================= */}
      {loading && (
        <section className="px-5 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">
                <div className="aspect-4/5 rounded-2xl bg-neutral-200" />

                <div className="mt-4 h-4 w-28 rounded bg-neutral-200" />

                <div className="mt-2 h-3 w-20 rounded bg-neutral-200" />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ================= ERROR ================= */}
      {!loading && error && (
        <section className="px-5 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl rounded-2xl bg-red-50 px-6 py-8 text-center">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        </section>
      )}

      {/* ================= NO CATEGORIES ================= */}
      {!loading && !error && categories.length === 0 && (
        <section className="px-5 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-7xl py-20 text-center">
            <p className="text-sm text-neutral-500">No categories available.</p>
          </div>
        </section>
      )}

      {/* ================= CATEGORIES ================= */}
      {!loading && !error && categories.length > 0 && (
        <section className="px-5 pb-20 sm:px-8 lg:px-10">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category._id}
                to={`/categories/${category.slug}`}
                className="group"
              >
                {/* IMAGE */}
                <div className="relative aspect-4/5 overflow-hidden rounded-2xl bg-neutral-200">
                  {category.image ? (
                    <img
                      src={getImageUrl(category.image)}
                      alt={category.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-neutral-200">
                      <span className="text-xs tracking-widest text-neutral-400 uppercase">
                        No image
                      </span>
                    </div>
                  )}

                  {/* DARK OVERLAY */}
                  <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-90" />

                  {/* CATEGORY NAME */}
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-[9px] font-medium tracking-[0.25em] text-white/60 uppercase">
                      Collection
                    </p>

                    <div className="mt-1 flex items-center justify-between gap-3">
                      <h2 className="text-lg font-bold tracking-tight text-white uppercase sm:text-xl">
                        {category.name}
                      </h2>

                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight size={15} strokeWidth={1.8} />
                      </span>
                    </div>
                  </div>
                </div>

                {/* BOTTOM INFO */}
                <div className="mt-3 flex items-center justify-between px-1">
                  <span className="text-[9px] font-bold tracking-[0.2em] text-neutral-400">
                    {category.slug}
                  </span>

                  <span className="text-[9px] font-semibold tracking-[0.15em] text-neutral-500 uppercase">
                    Shop now →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Categories;
