import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

function CategoryCard({ category }) {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className="group relative block aspect-4/5 overflow-hidden bg-neutral-200"
    >
      {/* Image */}
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/20 to-transparent transition-all duration-500 group-hover:from-black/85" />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6 lg:p-7">
        <p className="mb-2 text-[8px] font-medium tracking-[0.3em] text-white/70 uppercase sm:text-[9px]">
          CULTURE444 COLLECTION
        </p>

        <div className="flex items-end justify-between gap-3">
          <div>
            <h3 className="text-2xl font-bold tracking-[-0.03em] uppercase sm:text-3xl lg:text-4xl">
              {category.name}
            </h3>

            <p className="mt-2 text-[9px] font-medium tracking-[0.18em] text-white/70 uppercase">
              Shop collection
            </p>
          </div>

          {/* Arrow */}
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/50 bg-white/10 backdrop-blur-sm transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black sm:h-11 sm:w-11">
            <ArrowUpRight
              size={17}
              strokeWidth={1.7}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default CategoryCard;
