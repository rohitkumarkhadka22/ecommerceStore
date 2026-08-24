import axios from "axios";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ArrowRight,
  Send,
  MessageCircle,
  CheckCircle2,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";
import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    if (sent) setSent(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:8000/api/contact",
        form
      );

      if (response.data.success) {
        setSent(true);

        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
        });

        setTimeout(() => {
          setSent(false);
        }, 3500);
      }
    } catch (error) {
      console.error("CONTACT FORM ERROR:", error);

      alert(
        error.response?.data?.message ||
          "Failed to send message. Please try again."
      );
    }
  };
  return (
    <div className="bg-[#f4f2ee] text-neutral-950">
      {/* HERO  */}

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

      {/* CONTACT INFO */}

      <section className="px-5 py-10 sm:px-8 lg:px-10 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* EMAIL */}
            <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c99a68] hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee] text-[#a8895e] transition group-hover:bg-black group-hover:text-white">
                <Mail size={19} strokeWidth={1.7} />
              </div>

              <p className="mt-6 text-[9px] font-bold tracking-[0.22em] text-neutral-400 uppercase">
                Email
              </p>

              <p className="mt-2 text-sm font-bold text-neutral-900">
                hello@culture444.com
              </p>

              <p className="mt-2 text-xs leading-5 text-neutral-500">
                We reply within 24 hours.
              </p>
            </div>

            {/* PHONE */}
            <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c99a68] hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee] text-[#a8895e] transition group-hover:bg-black group-hover:text-white">
                <Phone size={19} strokeWidth={1.7} />
              </div>

              <p className="mt-6 text-[9px] font-bold tracking-[0.22em] text-neutral-400 uppercase">
                Phone
              </p>

              <p className="mt-2 text-sm font-bold text-neutral-900">
                +977 9800000000
              </p>

              <p className="mt-2 text-xs leading-5 text-neutral-500">
                Mon – Sat, 10AM – 6PM
              </p>
            </div>

            {/* LOCATION */}
            <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c99a68] hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee] text-[#a8895e] transition group-hover:bg-black group-hover:text-white">
                <MapPin size={19} strokeWidth={1.7} />
              </div>

              <p className="mt-6 text-[9px] font-bold tracking-[0.22em] text-neutral-400 uppercase">
                Location
              </p>

              <p className="mt-2 text-sm font-bold text-neutral-900">
                Kathmandu, Nepal
              </p>

              <p className="mt-2 text-xs leading-5 text-neutral-500">
                Serving customers across Nepal.
              </p>
            </div>

            {/* HOURS */}
            <div className="group relative overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#c99a68] hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f4f2ee] text-[#a8895e] transition group-hover:bg-black group-hover:text-white">
                <Clock size={19} strokeWidth={1.7} />
              </div>

              <p className="mt-6 text-[9px] font-bold tracking-[0.22em] text-neutral-400 uppercase">
                Support Hours
              </p>

              <p className="mt-2 text-sm font-bold text-neutral-900">
                10:00 AM – 6:00 PM
              </p>

              <p className="mt-2 text-xs leading-5 text-neutral-500">
                Monday to Saturday.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* GET IN TOUCH + FORM */}

      <section className="px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid overflow-hidden rounded-3xl border border-neutral-200 bg-white lg:grid-cols-[0.82fr_1.18fr]">
            {/* LEFT SIDE  */}

            <div className="relative overflow-hidden bg-neutral-950 px-7 py-10 text-white sm:px-10 lg:px-12 lg:py-14">
              <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full border border-white/10" />

              <div className="absolute -right-20 -bottom-20 h-56 w-56 rounded-full border border-[#c99a68]/30" />

              <div className="relative z-10 flex h-full flex-col">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="h-px w-8 bg-[#c99a68]" />

                    <p className="text-[9px] font-bold tracking-[0.28em] text-[#c99a68] uppercase">
                      Get In Touch
                    </p>
                  </div>

                  <h2 className="mt-7 max-w-sm text-4xl leading-[1.02] font-black tracking-[-0.04em] uppercase sm:text-5xl">
                    Let&apos;s start a
                    <span className="block text-[#c99a68]">conversation.</span>
                  </h2>

                  <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
                    Have something in mind? Send us a message and our team will
                    get back to you as soon as possible.
                  </p>
                </div>

                {/* INSTAGRAM */}
                <a
                  href="https://www.instagram.com/culture444/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Follow CULTURE444 on Instagram"
                  className="group mt-10 flex w-fit items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-3 pr-5 transition-all duration-300 hover:border-[#c99a68] hover:bg-white/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#c99a68] text-black transition-transform duration-300 group-hover:scale-105">
                    <FaInstagram size={21} />
                  </div>

                  <div>
                    <p className="text-[8px] font-bold tracking-[0.2em] text-white/40 uppercase">
                      Follow us on Instagram
                    </p>

                    <p className="mt-1 text-sm font-bold">@culture444</p>
                  </div>

                  <ArrowRight
                    size={16}
                    className="ml-2 text-white/50 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </a>

                {/* BOTTOM MESSAGE */}
                <div className="mt-auto pt-12">
                  <div className="flex items-center gap-3 border-t border-white/10 pt-6">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10">
                      <MessageCircle size={16} className="text-[#c99a68]" />
                    </div>

                    <div>
                      <p className="text-[9px] font-bold tracking-[0.16em] text-white/40 uppercase">
                        Quick response
                      </p>

                      <p className="mt-1 text-xs text-white/70">
                        Usually within 24 hours
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT FORM */}

            <div className="relative overflow-hidden bg-[#f7f5f0] p-7 sm:p-10 lg:p-12">
              {/* Decorative background */}

              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full border border-[#c99a68]/10" />

              <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full border border-neutral-200/70" />

              <div className="relative z-10">
                {/* FORM HEADER */}

                <div className="mb-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="h-px w-8 bg-[#c99a68]" />

                      <p className="text-[9px] font-bold tracking-[0.25em] text-[#a8895e] uppercase">
                        Send A Message
                      </p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#a8895e] shadow-sm">
                      <Send size={16} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h3 className="mt-5 max-w-md text-2xl font-black tracking-[-0.035em] text-neutral-950 sm:text-3xl">
                    Tell us what you need.
                  </h3>

                  <p className="mt-3 max-w-lg text-xs leading-6 text-neutral-500">
                    Whether you have a question about an order, product or
                    delivery, send us a message and we&apos;ll take care of the
                    rest.
                  </p>
                </div>

                {/* SUCCESS MESSAGE */}
                {sent && (
                  <div className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3.5">
                    <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle2 size={16} className="text-green-600" />
                    </div>

                    <div>
                      <p className="text-xs font-bold text-green-700">
                        Message sent successfully
                      </p>

                      <p className="mt-0.5 text-[10px] leading-5 text-green-600">
                        Our support team will get back to you soon.
                      </p>
                    </div>
                  </div>
                )}

                {/* FORM */}
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* NAME + EMAIL */}
                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* NAME */}
                    <div>
                      <label className="mb-2 block text-[9px] font-bold tracking-[0.16em] text-neutral-500 uppercase">
                        Your Name
                      </label>

                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                        className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-900 shadow-sm transition-all outline-none placeholder:text-neutral-400 hover:border-neutral-300 focus:border-[#a8895e] focus:ring-2 focus:ring-[#a8895e]/10"
                      />
                    </div>

                    {/* EMAIL */}
                    <div>
                      <label className="mb-2 block text-[9px] font-bold tracking-[0.16em] text-neutral-500 uppercase">
                        Email Address
                      </label>

                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        required
                        className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-900 shadow-sm transition-all outline-none placeholder:text-neutral-400 hover:border-neutral-300 focus:border-[#a8895e] focus:ring-2 focus:ring-[#a8895e]/10"
                      />
                    </div>
                  </div>

                  {/* SUBJECT */}
                  <div>
                    <label className="mb-2 block text-[9px] font-bold tracking-[0.16em] text-neutral-500 uppercase">
                      Subject
                    </label>

                    <input
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What can we help you with?"
                      required
                      className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-900 shadow-sm transition-all outline-none placeholder:text-neutral-400 hover:border-neutral-300 focus:border-[#a8895e] focus:ring-2 focus:ring-[#a8895e]/10"
                    />
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <label className="block text-[9px] font-bold tracking-[0.16em] text-neutral-500 uppercase">
                        Your Message
                      </label>

                      <span className="text-[8px] tracking-[0.12em] text-neutral-400 uppercase">
                        Required
                      </span>
                    </div>

                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us what's on your mind..."
                      rows="5"
                      required
                      className="w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3.5 text-sm leading-6 text-neutral-900 shadow-sm transition-all outline-none placeholder:text-neutral-400 hover:border-neutral-300 focus:border-[#a8895e] focus:ring-2 focus:ring-[#a8895e]/10"
                    />
                  </div>

                  {/* SEND BUTTON */}
                  <button
                    type="submit"
                    className="group relative flex w-full items-center justify-between overflow-hidden rounded-xl bg-neutral-950 px-5 py-4 text-white transition-all duration-300 hover:bg-[#a8895e] hover:shadow-xl"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 transition-colors duration-300 group-hover:bg-black/10">
                        <Send size={15} strokeWidth={1.8} />
                      </span>

                      <span className="text-[10px] font-bold tracking-[0.2em] uppercase">
                        Send Message
                      </span>
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-all duration-300 group-hover:translate-x-1 group-hover:border-black/20">
                      <ArrowRight size={15} />
                    </span>
                  </button>

                  {/* RESPONSE INFO */}
                  <div className="flex items-center justify-center gap-2 pt-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#c99a68]" />

                    <p className="text-[9px] tracking-[0.12em] text-neutral-400 uppercase">
                      Usually replies within 24 hours
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM SECTION  */}

      <section className="px-5 pb-16 sm:px-8 lg:px-10 lg:pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-neutral-950 px-7 py-12 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            <div className="absolute -top-20 right-10 h-64 w-64 rounded-full border border-white/5" />

            <div className="absolute right-40 -bottom-28 h-72 w-72 rounded-full border border-[#c99a68]/20" />

            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#c99a68]" />

                  <p className="text-[9px] font-bold tracking-[0.3em] text-[#c99a68] uppercase">
                    CULTURE444 Support
                  </p>
                </div>

                <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-black tracking-[-0.03em] text-white uppercase sm:text-4xl lg:text-5xl">
                  We&apos;re here when
                  <span className="text-[#c99a68]"> you need us.</span>
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-white/55">
                  Questions about your order, products or delivery? Our team is
                  always ready to help you.
                </p>
              </div>

              <a
                href="https://www.instagram.com/culture444/"
                target="_blank"
                rel="noreferrer"
                aria-label="Follow CULTURE444 on Instagram"
                className="group inline-flex w-fit items-center gap-3 rounded-xl bg-white px-6 py-4 text-[10px] font-bold tracking-[0.16em] text-black uppercase transition-all duration-300 hover:bg-[#c99a68]"
              >
                <FaInstagram size={18} />
                Follow @culture444
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
