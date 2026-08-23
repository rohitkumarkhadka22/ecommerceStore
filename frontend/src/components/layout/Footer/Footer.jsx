import { ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      label: "Instagram",
      icon: FaInstagram,
      href: "https://www.instagram.com/",
    },
    {
      label: "Facebook",
      icon: FaFacebookF,
      href: "https://www.facebook.com/",
    },
    {
      label: "TikTok",
      icon: FaTiktok,
      href: "https://www.tiktok.com/",
    },
  ];

  const shopLinks = [
    { label: "Shop All", to: "/shop" },
    { label: "New Arrivals", to: "/new-arrivals" },
    { label: "Categories", to: "/categories" },
  ];

  const informationLinks = [
    { label: "About Culture444", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  const customerLinks = [
    { label: "My Account", to: "/profile" },
    { label: "Wishlist", to: "/wishlist" },
    { label: "My Orders", to: "/orders" },
    { label: "Sign In", to: "/login" },
    { label: "Create Account", to: "/register" },
  ];

  const linkClass = "text-sm text-neutral-500 transition hover:text-white";

  const headingClass =
    "text-[9px] font-bold uppercase tracking-[0.3em] text-[#c6a77b]";

  return (
    <footer className="bg-[#0c0c0b] text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        {/* Main Footer */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-block">
              <h2 className="text-3xl font-black tracking-[-0.06em] uppercase">
                CULTURE444
              </h2>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-500">
              Modern menswear for everyday living. Thoughtfully selected
              essentials, timeless silhouettes and effortless style.
            </p>

            {/* Social Links */}
            <div className="mt-7 flex items-center gap-3">
              {socialLinks.map(({ label, icon: Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center border border-white/10 text-neutral-400 transition duration-300 hover:border-[#c6a77b] hover:bg-[#c6a77b] hover:text-black"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className={headingClass}>Shop</h3>

            <ul className="mt-6 space-y-4">
              {shopLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className={headingClass}>Information</h3>

            <ul className="mt-6 space-y-4">
              {informationLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer */}
          <div>
            <h3 className={headingClass}>Customer</h3>

            <ul className="mt-6 space-y-4">
              {customerLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Large Brand Text */}
        <div className="mt-16 overflow-hidden border-y border-white/10 py-7 sm:mt-20 sm:py-8">
          <p className="text-center text-[13vw] leading-none font-black tracking-[-0.08em] text-white/[0.035] uppercase select-none sm:text-[11vw] lg:text-[9vw]">
            CULTURE444
          </p>
        </div>

        {/* Bottom */}
        <div className="flex flex-col gap-5 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10px] tracking-wide text-neutral-600">
            © 2026 Culture444. All rights reserved.
          </p>

          <p className="text-[10px] tracking-wide text-neutral-600">
            Designed for the modern man.
          </p>

          {/* Back To Top */}
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 text-[9px] font-semibold tracking-[0.2em] text-neutral-500 uppercase transition hover:text-white"
          >
            Back to top
            <span className="flex h-8 w-8 items-center justify-center border border-white/10 transition group-hover:border-[#c6a77b] group-hover:bg-[#c6a77b] group-hover:text-black">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
