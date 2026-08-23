import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function FeaturedCollection() {
  return (
    <section className="bg-[#11110f] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="grid overflow-hidden lg:grid-cols-2">
          {/* Image */}
          <div className="group relative aspect-4/5 overflow-hidden bg-neutral-800 lg:aspect-auto lg:min-h-170">
            <img
              src="/images/featured-man.jpeg"
              alt="MANOR featured men's collection"
              className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-black/10" />

            {/* Label */}
            <div className="absolute top-5 left-5 sm:top-7 sm:left-7">
              <span className="border border-white/40 bg-black/20 px-3 py-2 text-[8px] font-semibold tracking-[0.25em] uppercase backdrop-blur-sm">
                CULTURE444 EDIT
              </span>
            </div>
          </div>

          {/* Content */}
          <div className="flex min-h-125 flex-col justify-center bg-[#1a1916] px-7 py-14 sm:px-12 sm:py-16 lg:min-h-170 lg:px-16 xl:px-20">
            {/* Eyebrow */}
            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-9 bg-[#c6a77b]" />

              <p className="text-[9px] font-semibold tracking-[0.3em] text-[#c6a77b] uppercase">
                The Autumn Edit
              </p>
            </div>

            {/* Heading */}
            <h2 className="max-w-xl text-5xl leading-[0.88] font-black tracking-[-0.055em] uppercase sm:text-6xl lg:text-7xl xl:text-[82px]">
              The art of
              <br />
              <span className="text-[#c6a77b]">everyday</span>
              <br />
              dressing.
            </h2>

            {/* Description */}
            <p className="mt-7 max-w-md text-sm leading-7 text-neutral-400 sm:mt-9 sm:text-[15px]">
              A considered collection of timeless layers, premium textures and
              effortless silhouettes. Designed to move with you from morning to
              night.
            </p>

            {/* Divider */}
            <div className="my-8 h-px w-full max-w-md bg-white/10 sm:my-10" />

            {/* Details */}
            <div className="mb-8 grid max-w-md grid-cols-2 gap-6">
              <div>
                <p className="text-[8px] tracking-[0.25em] text-neutral-500 uppercase">
                  Collection
                </p>

                <p className="mt-2 text-sm font-medium">Autumn / Winter</p>
              </div>

              <div>
                <p className="text-[8px] tracking-[0.25em] text-neutral-500 uppercase">
                  Pieces
                </p>

                <p className="mt-2 text-sm font-medium">24 Essentials</p>
              </div>
            </div>

            {/* Button */}
            <Link
              to="/shop"
              className="group inline-flex w-fit items-center gap-4 border border-white/40 px-6 py-4 text-[9px] font-bold tracking-[0.2em] uppercase transition-all duration-300 hover:border-white hover:bg-white hover:text-black sm:px-7"
            >
              Explore Collection
              <ArrowRight
                size={15}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCollection;
