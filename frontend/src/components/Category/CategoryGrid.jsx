import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import api from "../../api/api";
import CategoryCard from "./CategoryCard";

// const SERVER_URL = "http://localhost:8000";

const SERVER_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:8000";

function CategoryGrid() {
  const [categories, setCategories] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const VISIBLE_COUNT = 4;

  // IMAGE URL

  const getImageUrl = (image) => {
    if (!image) {
      return "/images/category-shirts.jpeg";
    }

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${SERVER_URL}${image.startsWith("/") ? image : `/${image}`}`;
  };

  // FETCH CATEGORIES

  useEffect(() => {
    let cancelled = false;

    const fetchCategories = async () => {
      try {
        const response = await api.get("/categories");

        console.log("HOME CATEGORY RESPONSE:", response.data);

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.categories || [];

        if (!cancelled) {
          setCategories(data);
        }
      } catch (error) {
        console.error(
          "Failed to fetch categories:",
          error.response?.data || error.message
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  // MAX SLIDE INDEX

  const maxIndex = Math.max(categories.length - VISIBLE_COUNT, 0);

  // NEXT

  const handleNext = () => {
    if (categories.length <= VISIBLE_COUNT) return;

    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // PREVIOUS

  const handlePrevious = () => {
    if (categories.length <= VISIBLE_COUNT) return;

    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  // AUTO SLIDE

  useEffect(() => {
    if (categories.length <= VISIBLE_COUNT) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [categories.length, maxIndex]);

  // LOADING

  if (loading) {
    return (
      <section className="bg-[#f3f1ec] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4 lg:gap-6">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="aspect-4/5 animate-pulse rounded-xl bg-neutral-200"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // UI

  return (
    <section className="bg-[#f3f1ec] px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* HEADER */}

        <div className="mb-10 sm:mb-14">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#a8895e]" />

            <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
              Explore the wardrobe
            </p>
          </div>

          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="max-w-xl text-3xl leading-[0.95] font-bold tracking-[-0.04em] text-neutral-950 uppercase sm:text-4xl lg:text-5xl">
              Shop by
              <br />
              Category
            </h2>

            <p className="max-w-md text-sm leading-6 text-neutral-500 lg:pb-1">
              From everyday essentials to refined statement pieces, discover
              clothing designed for the modern man at CULTURE444.
            </p>
          </div>
        </div>

        {/* CATEGORY CAROUSEL */}

        {categories.length > 0 ? (
          <div className="relative">
            {/* LEFT ARROW */}

            {categories.length > VISIBLE_COUNT && (
              <button
                type="button"
                onClick={handlePrevious}
                aria-label="Previous categories"
                className="absolute top-1/2 -left-4 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-300 bg-white text-black shadow-md transition-all duration-300 hover:bg-black hover:text-white sm:-left-5"
              >
                <ChevronLeft size={20} strokeWidth={1.7} />
              </button>
            )}

            {/* CARDS */}

            <div className="overflow-hidden">
              <div
                className="flex gap-3 transition-transform duration-700 ease-out sm:gap-5 lg:gap-6"
                style={{
                  transform: `translateX(-${
                    currentIndex * (100 / VISIBLE_COUNT + 1.5 / VISIBLE_COUNT)
                  }%)`,
                }}
              >
                {categories.map((category) => (
                  <div
                    key={category._id}
                    className="w-[calc(50%-6px)] shrink-0 sm:w-[calc(50%-10px)] lg:w-[calc(25%-18px)]"
                  >
                    <CategoryCard
                      category={{
                        ...category,

                        id: category._id,

                        // USE BACKEND IMAGE
                        image: getImageUrl(category.image),
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT ARROW */}

            {categories.length > VISIBLE_COUNT && (
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next categories"
                className="absolute top-1/2 -right-4 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-300 bg-white text-black shadow-md transition-all duration-300 hover:bg-black hover:text-white sm:-right-5"
              >
                <ChevronRight size={20} strokeWidth={1.7} />
              </button>
            )}

            {/* DOTS */}

            {categories.length > VISIBLE_COUNT && (
              <div className="mt-7 flex justify-center gap-2">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to category slide ${index + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentIndex === index
                        ? "w-8 bg-black"
                        : "w-2 bg-neutral-300"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="py-16 text-center">
            <p className="text-sm tracking-widest text-neutral-500 uppercase">
              No categories available
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default CategoryGrid;
