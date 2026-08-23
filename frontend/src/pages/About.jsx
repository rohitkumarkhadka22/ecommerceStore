import { ArrowRight, Award, Heart, Sparkles, Users } from "lucide-react";
import { Link } from "react-router-dom";

function About() {
  return (
    <div className="bg-[#f4f2ee] text-neutral-950">
      {/* ================= HERO ================= */}
      <section className="px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-3xl bg-neutral-950 lg:grid-cols-2">
            {/* LEFT CONTENT */}
            <div className="flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#c99a68]" />

                <p className="text-[10px] font-semibold tracking-[0.3em] text-[#c99a68] uppercase">
                  Our Story
                </p>
              </div>

              <h1 className="max-w-xl text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-white uppercase sm:text-5xl lg:text-6xl">
                More than
                <br />
                <span className="text-[#c99a68]">just clothing.</span>
              </h1>

              <p className="mt-7 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                CULTURE444 was built for people who believe style is more than
                what you wear. It is how you move, how you think, and how you
                express yourself.
              </p>

              <Link
                to="/shop"
                className="group mt-9 flex w-fit items-center gap-3 border-b border-white/40 pb-2 text-[10px] font-bold tracking-[0.2em] text-white uppercase transition-colors hover:border-[#c99a68] hover:text-[#c99a68]"
              >
                Explore collection
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative min-h-100 lg:min-h-140">
              <img
                src="/images/man3.jpeg"
                alt="CULTURE444 collection"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent" />

              <div className="absolute right-6 bottom-6 left-6 flex items-end justify-between">
                <p className="text-[9px] font-semibold tracking-[0.3em] text-white/70 uppercase">
                  CULTURE444
                </p>

                <p className="text-[9px] font-semibold tracking-[0.25em] text-white/50 uppercase">
                  EST. 2026
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= INTRO ================= */}
      <section className="px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[10px] font-bold tracking-[0.3em] text-[#a8895e] uppercase">
            The CULTURE444 mindset
          </p>

          <h2 className="mt-5 text-3xl leading-tight font-bold tracking-[-0.03em] uppercase sm:text-4xl lg:text-5xl">
            Designed for today.
            <br />
            Built for what&apos;s next.
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-7 text-neutral-500 sm:text-base">
            We create modern essentials that balance clean design, premium
            quality and everyday comfort. Every piece is made to become part of
            your identity — not just your wardrobe.
          </p>
        </div>
      </section>

      {/* ================= VALUES ================= */}
      <section className="px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
        <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Sparkles,
              number: "01",
              title: "Modern Design",
              text: "Clean silhouettes and timeless details made for everyday style.",
            },
            {
              icon: Award,
              number: "02",
              title: "Premium Quality",
              text: "We focus on materials and craftsmanship that feel as good as they look.",
            },
            {
              icon: Heart,
              number: "03",
              title: "Made With Purpose",
              text: "Every collection is thoughtfully created instead of simply following trends.",
            },
            {
              icon: Users,
              number: "04",
              title: "Our Community",
              text: "CULTURE444 is about people, confidence and expressing your own identity.",
            },
          ].map(({ icon: Icon, number, title, text }) => (
            <div
              key={number}
              className="rounded-2xl bg-white p-7 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <Icon size={22} strokeWidth={1.5} className="text-[#a8895e]" />

                <span className="text-[10px] font-bold tracking-[0.2em] text-neutral-300">
                  {number}
                </span>
              </div>

              <h3 className="mt-10 text-sm font-bold tracking-[0.12em] uppercase">
                {title}
              </h3>

              <p className="mt-3 text-xs leading-6 text-neutral-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= STATEMENT ================= */}
      <section className="bg-[#e9e5dd] px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_360px]">
            <div>
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#a8895e] uppercase">
                Our philosophy
              </p>

              <h2 className="mt-5 max-w-3xl text-3xl leading-[1.08] font-bold tracking-[-0.03em] uppercase sm:text-4xl lg:text-5xl">
                Wear what feels like you.
              </h2>

              <p className="mt-6 max-w-2xl text-sm leading-7 text-neutral-600">
                Trends come and go. Personal style stays. That is why our
                collections are built around versatile pieces that can move with
                you — from everyday moments to nights that matter.
              </p>
            </div>

            <div className="border-l border-neutral-300 pl-7">
              <p className="text-5xl font-black tracking-tighter">444</p>

              <p className="mt-3 text-[10px] font-bold tracking-[0.2em] text-neutral-500 uppercase">
                Style without limits
              </p>

              <div className="mt-7 h-px w-16 bg-[#a8895e]" />
            </div>
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-7xl rounded-3xl bg-neutral-950 px-7 py-14 text-center sm:px-12 lg:py-20">
          <p className="text-[10px] font-semibold tracking-[0.3em] text-[#c99a68] uppercase">
            Find your style
          </p>

          <h2 className="mt-5 text-3xl font-bold tracking-[-0.03em] text-white uppercase sm:text-4xl lg:text-5xl">
            Ready to wear your culture?
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-white/50">
            Explore our latest collection and find the pieces that belong in
            your wardrobe.
          </p>

          <Link
            to="/shop"
            className="group mt-8 inline-flex items-center gap-3 rounded-lg bg-white px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-black uppercase transition-all duration-300 hover:bg-[#c99a68]"
          >
            Shop the collection
            <ArrowRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default About;
