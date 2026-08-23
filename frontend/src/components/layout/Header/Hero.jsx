import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: "/images/hero-men.jpeg",
    collection: "Autumn / Winter 2026",
    title: "Made",
    secondTitle: "For",
    highlight: "Men.",
    description:
      "Refined essentials designed for modern living. Premium fabrics, considered details and effortless everyday style.",
    position: "right center",
    scale: "scale-100",
  },
  {
    image: "/images/hero-men2.jpeg",
    collection: "The New Collection",
    title: "Built",
    secondTitle: "To",
    highlight: "Last.",
    description:
      "Timeless pieces crafted with quality materials and designed to become part of your everyday uniform.",
    position: "right center",
    scale: "scale-100",
  },
  {
    image: "/images/hero-men3.jpeg",
    collection: "Modern Essentials",
    title: "Every",
    secondTitle: "Day",
    highlight: "Better.",
    description:
      "Clean silhouettes, effortless layers and premium comfort made for the modern man.",
    position: "right center",
    scale: "scale-100",
  },
  {
    image: "/images/hero-men4.jpeg",
    collection: "CULTURE444 Tailored",
    title: "Own",
    secondTitle: "Your",
    highlight: "Style.",
    description:
      "Confident fits and considered details for men who know exactly how they want to look.",
    position: "right center",
    scale: "scale-100",
  },
  {
    image: "/images/hero-men5.jpeg",
    collection: "CULTURE444 Essentials",
    title: "Simple",
    secondTitle: "Looks",
    highlight: "Sharper.",
    description:
      "Less noise. Better clothes. A refined wardrobe built around pieces that never go out of style.",
    position: "right center",
    scale: "scale-100",
  },
];

function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative min-h-170 overflow-hidden bg-[#11110f] sm:min-h-175 lg:min-h-180">
      {/* Background + Men's Images */}
      {slides.map((item, index) => (
        <div
          key={item.image}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-[#11110f]" />

          {/* Desktop Image */}
          <img
            src={item.image}
            alt="CULTURE444 men's fashion"
            className={`absolute top-1/2 right-0 hidden h-[94%] w-auto max-w-[65%] -translate-y-1/2 object-contain object-right transition-transform duration-1500 lg:block ${item.scale}`}
            style={{ objectPosition: item.position }}
          />

          {/* Mobile / Tablet Image */}
          <img
            src={item.image}
            alt="CULTURE444 men's fashion"
            className="right-7.5h-[58%] absolute bottom-0 w-auto max-w-[85%] object-contain object-bottom-right sm:right-5 sm:h-[68%] sm:max-w-[70%] md:right-0 md:h-[75%] md:max-w-[65%] lg:hidden"
          />
        </div>
      ))}

      {/* Left Dark Gradient */}
      <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-transparent" />

      {/* Bottom Darkening */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-black/50 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-170 max-w-7xl items-center px-5 sm:min-h-175 sm:px-8 lg:min-h-180 lg:px-10">
        <div
          key={currentSlide}
          className="max-w-130 animate-[fadeIn_0.8s_ease-out] pt-10 text-white sm:pt-0"
        >
          {/* Collection */}
          <div className="mb-5 flex items-center gap-3 sm:mb-7">
            <span className="h-px w-8 bg-[#c6a77b] sm:w-10" />

            <p className="text-[8px] tracking-[0.3em] text-neutral-300 uppercase sm:text-[10px]">
              {slide.collection}
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="text-[58px] leading-[0.86] font-black tracking-tighter uppercase sm:text-[72px] md:text-[82px] lg:text-[92px] xl:text-[100px]">
            <span className="block">{slide.title}</span>
            <span className="block">{slide.secondTitle}</span>
            <span className="block text-[#c6a77b]">{slide.highlight}</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-82.5 text-xs leading-6 text-neutral-200 sm:mt-7 sm:max-w-md sm:text-sm sm:leading-7 lg:mt-8 lg:text-base">
            {slide.description}
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap gap-3 sm:mt-9 sm:gap-4">
            <Link
              to="/shop"
              className="group inline-flex items-center gap-4 bg-white px-5 py-3.5 text-[9px] font-bold tracking-[0.18em] text-black uppercase transition-all duration-300 hover:bg-[#c6a77b] sm:px-7 sm:py-4 sm:text-[10px]"
            >
              Shop Collection
              <ArrowRight
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/categories"
              className="inline-flex items-center border border-white/60 px-5 py-3.5 text-[9px] font-bold tracking-[0.18em] text-white uppercase transition-all duration-300 hover:bg-white hover:text-black sm:px-7 sm:py-4 sm:text-[10px]"
            >
              Explore
            </Link>
          </div>
        </div>

        {/* Year Badge */}
        <div className="absolute right-5 bottom-20 flex h-20 w-20 items-center justify-center rounded-full border border-white/35 text-white sm:right-10 sm:bottom-20 sm:h-24 sm:w-24 lg:right-16 lg:bottom-16 lg:h-28 lg:w-28">
          <div className="text-center">
            <p className="text-[6px] tracking-[0.3em] text-neutral-300 sm:text-[8px]">
              EST.
            </p>

            <p className="text-base font-bold sm:text-xl">2026</p>

            <p className="text-[6px] tracking-[0.25em] text-neutral-300 sm:text-[7px]">
              CULTURE444
            </p>
          </div>
        </div>

        {/* Previous / Next Buttons */}
        <div className="absolute right-5 bottom-8 hidden gap-2 sm:right-10 lg:flex">
          <button
            type="button"
            onClick={previousSlide}
            aria-label="Previous slide"
            className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            <ChevronLeft size={17} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next slide"
            className="flex h-10 w-10 items-center justify-center border border-white/30 text-white transition duration-300 hover:border-white hover:bg-white hover:text-black"
          >
            <ChevronRight size={17} />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-7 left-5 flex items-center gap-2 sm:left-8 lg:left-10">
          {slides.map((_, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Go to slide ${index + 1}`}
              onClick={() => setCurrentSlide(index)}
              className={`h-0.5transition-all duration-500 ${
                index === currentSlide
                  ? "w-10 bg-white"
                  : "w-5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>

        {/* Slide Number */}
        <div className="absolute right-5 bottom-7 text-[9px] tracking-[0.2em] text-white/60 sm:right-10">
          0{currentSlide + 1}
          <span className="mx-1 text-white/30">/</span>0{slides.length}
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
          <span className="text-[7px] tracking-[0.35em] text-white/60 uppercase">
            Scroll
          </span>

          <span className="h-8 w-px bg-white/40 lg:h-10" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
