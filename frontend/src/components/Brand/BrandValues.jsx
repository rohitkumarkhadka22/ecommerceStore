import { Gem, Ruler, ShieldCheck, Truck } from "lucide-react";

const values = [
  {
    icon: Gem,
    number: "01",
    title: "Premium Materials",
    description:
      "We choose quality fabrics and refined textures designed to feel as good as they look.",
  },
  {
    icon: Ruler,
    number: "02",
    title: "Thoughtful Design",
    description:
      "Clean silhouettes and considered details create pieces that work beyond a single season.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Made to Last",
    description:
      "Every piece is selected with durability, versatility and everyday wear in mind.",
  },
  {
    icon: Truck,
    number: "04",
    title: "Easy Experience",
    description:
      "From checkout to delivery, we keep your shopping experience simple and reliable.",
  },
];

function BrandValues() {
  return (
    <section className="bg-white px-5 py-20 sm:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center sm:mb-16">
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#a8895e]" />

            <p className="text-[9px] font-semibold tracking-[0.3em] text-neutral-500 uppercase">
              Why CULTURE444
            </p>

            <span className="h-px w-8 bg-[#a8895e]" />
          </div>

          <h2 className="text-3xl font-bold tracking-[-0.04em] text-neutral-950 uppercase sm:text-4xl lg:text-5xl">
            Designed with intention.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-neutral-500">
            CULTURE444 is built around a simple idea: better clothes, fewer
            compromises, and a wardrobe that works every day.
          </p>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 border-y border-neutral-200 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <div
                key={value.number}
                className={`group px-6 py-9 sm:px-7 sm:py-10 lg:px-8 lg:py-12 ${
                  index !== values.length - 1
                    ? "border-b border-neutral-200 sm:border-r lg:border-b-0"
                    : ""
                } ${index === 1 ? "sm:border-b" : ""} ${
                  index === 2 ? "lg:border-r" : ""
                }`}
              >
                {/* Number */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-medium tracking-[0.2em] text-neutral-400">
                    / {value.number}
                  </span>

                  <Icon
                    size={21}
                    strokeWidth={1.4}
                    className="text-neutral-400 transition-colors duration-300 group-hover:text-[#a8895e]"
                  />
                </div>

                {/* Title */}
                <h3 className="mt-8 text-lg font-semibold tracking-[-0.02em] text-neutral-950 uppercase sm:text-xl">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-sm leading-6 text-neutral-500">
                  {value.description}
                </p>

                {/* Bottom line */}
                <div className="mt-8 h-px w-8 bg-neutral-300 transition-all duration-500 group-hover:w-16 group-hover:bg-[#a8895e]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BrandValues;
