import { MapPin, Phone, Mail, Clock, ArrowRight } from "lucide-react";
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Thanks for contacting CULTURE444. We'll get back to you soon!");

    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-[#f4f2ee] text-neutral-950">
      {/* ================= HERO ================= */}
      <section className="px-5 pt-12 pb-14 sm:px-8 lg:px-10 lg:pt-16">
        <div className="mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-3xl bg-neutral-950 lg:grid-cols-[1fr_0.8fr]">
            {/* LEFT */}
            <div className="flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-16 lg:py-20">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-8 bg-[#c99a68]" />

                <p className="text-[10px] font-semibold tracking-[0.3em] text-[#c99a68] uppercase">
                  Contact Us
                </p>
              </div>

              <h1 className="max-w-xl text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-white uppercase sm:text-5xl lg:text-6xl">
                Let&apos;s
                <br />
                <span className="text-[#c99a68]">talk.</span>
              </h1>

              <p className="mt-7 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                Have a question about an order, product, delivery or anything
                else? We&apos;re here to help.
              </p>

              <div className="mt-10 flex items-center gap-3">
                <span className="h-px w-12 bg-white/20" />

                <span className="text-[9px] font-semibold tracking-[0.25em] text-white/40 uppercase">
                  CULTURE444
                </span>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative min-h-80 lg:min-h-120">
              <img
                src="/images/man2.jpeg"
                alt="CULTURE444"
                className="absolute inset-0 h-full w-full object-cover object-top"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

              <div className="absolute right-6 bottom-6 left-6">
                <p className="text-[9px] font-semibold tracking-[0.3em] text-white/60 uppercase">
                  Customer support
                </p>

                <p className="mt-2 text-lg font-semibold tracking-tight text-white">
                  We&apos;re always happy to hear from you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CONTACT INFO ================= */}
      <section className="px-5 py-12 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {/* EMAIL */}
            <div className="rounded-2xl bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee]">
                <Mail size={20} strokeWidth={1.5} className="text-[#a8895e]" />
              </div>

              <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                Email
              </p>

              <p className="mt-2 text-sm font-semibold">hello@culture444.com</p>

              <p className="mt-2 text-xs text-neutral-500">
                We reply within 24 hours.
              </p>
            </div>

            {/* PHONE */}
            <div className="rounded-2xl bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee]">
                <Phone size={20} strokeWidth={1.5} className="text-[#a8895e]" />
              </div>

              <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                Phone
              </p>

              <p className="mt-2 text-sm font-semibold">+977 9800000000</p>

              <p className="mt-2 text-xs text-neutral-500">
                Mon – Sat, 10AM – 6PM
              </p>
            </div>

            {/* LOCATION */}
            <div className="rounded-2xl bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee]">
                <MapPin
                  size={20}
                  strokeWidth={1.5}
                  className="text-[#a8895e]"
                />
              </div>

              <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                Location
              </p>

              <p className="mt-2 text-sm font-semibold">Kathmandu, Nepal</p>

              <p className="mt-2 text-xs text-neutral-500">
                Serving customers across Nepal.
              </p>
            </div>

            {/* HOURS */}
            <div className="rounded-2xl bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee]">
                <Clock size={20} strokeWidth={1.5} className="text-[#a8895e]" />
              </div>

              <p className="mt-7 text-[10px] font-bold tracking-[0.2em] text-neutral-400 uppercase">
                Support hours
              </p>

              <p className="mt-2 text-sm font-semibold">10:00 AM – 6:00 PM</p>

              <p className="mt-2 text-xs text-neutral-500">
                Monday to Saturday.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FORM ================= */}
      <section className="px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 rounded-3xl bg-[#e9e5dd] p-7 sm:p-10 lg:grid-cols-[0.7fr_1fr] lg:p-14">
            {/* LEFT */}
            <div>
              <p className="text-[10px] font-bold tracking-[0.3em] text-[#a8895e] uppercase">
                Send us a message
              </p>

              <h2 className="mt-5 text-3xl leading-tight font-bold tracking-[-0.03em] uppercase sm:text-4xl">
                How can we
                <br />
                help you?
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-neutral-500">
                Fill out the form and our team will get back to you as soon as
                possible.
              </p>

              {/* SOCIAL */}
              <div className="mt-10 flex items-center gap-3 text-neutral-500">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[10px] font-bold text-neutral-800">
                  IG
                </div>

                <span className="text-[10px] font-semibold tracking-[0.15em] uppercase">
                  @culture444
                </span>
              </div>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {/* NAME */}
                <div>
                  <label className="mb-2 block text-[10px] font-bold tracking-[0.15em] text-neutral-600 uppercase">
                    Your name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm transition outline-none focus:border-neutral-950"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-[10px] font-bold tracking-[0.15em] text-neutral-600 uppercase">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                    className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm transition outline-none focus:border-neutral-950"
                  />
                </div>
              </div>

              {/* SUBJECT */}
              <div>
                <label className="mb-2 block text-[10px] font-bold tracking-[0.15em] text-neutral-600 uppercase">
                  Subject
                </label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What can we help with?"
                  required
                  className="w-full rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm transition outline-none focus:border-neutral-950"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="mb-2 block text-[10px] font-bold tracking-[0.15em] text-neutral-600 uppercase">
                  Message
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us what's on your mind..."
                  rows="6"
                  required
                  className="w-full resize-none rounded-xl border border-neutral-300 bg-white px-4 py-3.5 text-sm transition outline-none focus:border-neutral-950"
                />
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="group inline-flex items-center gap-3 rounded-xl bg-neutral-950 px-7 py-4 text-[10px] font-bold tracking-[0.2em] text-white uppercase transition-colors hover:bg-[#a8895e]"
              >
                Send message
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="px-5 pb-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-7xl rounded-3xl bg-neutral-950 px-7 py-12 text-center sm:px-12">
          <p className="text-[9px] font-semibold tracking-[0.3em] text-[#c99a68] uppercase">
            CULTURE444
          </p>

          <h2 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-white uppercase sm:text-3xl">
            We&apos;re here when you need us.
          </h2>
        </div>
      </section>
    </div>
  );
}

export default Contact;
