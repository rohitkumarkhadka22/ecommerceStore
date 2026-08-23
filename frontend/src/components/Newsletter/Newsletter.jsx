import { ArrowRight } from "lucide-react";
import { useState } from "react";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email.trim()) return;

    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-[#11110f] px-5 py-20 text-white sm:px-8 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden border border-white/10 bg-[#1a1916] px-6 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
          {/* Decorative circles */}

          <div className="pointer-events-none absolute -top-32 -right-32 h-72 w-72 rounded-full border border-[#c6a77b]/10 sm:h-96 sm:w-96" />

          <div className="pointer-events-none absolute -bottom-40 -left-40 h-80 w-80 rounded-full border border-white/5" />

          {/* Content */}

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            {/* Eyebrow */}

            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#c6a77b]" />

              <p className="text-[9px] font-semibold tracking-[0.3em] text-[#c6a77b] uppercase">
                Stay in the know
              </p>

              <span className="h-px w-8 bg-[#c6a77b]" />
            </div>

            {/* Heading */}

            <h2 className="text-3xl leading-[0.95] font-bold tracking-[-0.04em] uppercase sm:text-4xl lg:text-5xl">
              Join the CULTURE444 list.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-neutral-400 sm:text-[15px]">
              Be the first to discover new collections, exclusive releases and
              stories from CULTURE444.
            </p>

            {/* Form */}

            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:mt-10 sm:flex-row"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="h-13 min-w-0 flex-1 border border-white/15 bg-white/4 px-5 text-sm text-white transition outline-none placeholder:text-neutral-600 focus:border-[#c6a77b] focus:bg-white/[0.07]"
                />

                <button
                  type="submit"
                  className="group inline-flex h-13 items-center justify-center gap-3 bg-white px-6 text-[9px] font-bold tracking-[0.2em] text-black uppercase transition-all duration-300 hover:bg-[#c6a77b] sm:px-7"
                >
                  Subscribe
                  <ArrowRight
                    size={15}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </form>
            ) : (
              <div className="mx-auto mt-8 max-w-xl border border-[#c6a77b]/30 bg-[#c6a77b]/5 px-6 py-5 text-sm text-[#c6a77b]">
                You're on the list. Welcome to CULTURE444.
              </div>
            )}

            {/* Small note */}

            <p className="mt-5 text-[9px] tracking-wide text-neutral-600">
              No spam. Just good clothes and occasional inspiration.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Newsletter;
