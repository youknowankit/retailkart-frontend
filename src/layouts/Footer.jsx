import { Link } from "react-router";

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight text-white"
          >
            Retail<span className="text-violet-400">Kart</span>
          </Link>

          <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
            Discover great products, explore exciting collections and enjoy a
            simpler, more convenient shopping experience.
          </p>

          <div className="mt-6 h-1 w-16 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500" />
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-semibold text-white">Quick Links</h3>

          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link to="/" className="transition-colors hover:text-violet-400">
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/products"
                className="transition-colors hover:text-violet-400"
              >
                Shop
              </Link>
            </li>
            <li>
              <Link
                to="/categories"
                className="transition-colors hover:text-violet-400"
              >
                Categories
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="font-semibold text-white">Customer Support</h3>

          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link
                to="/contact"
                className="transition-colors hover:text-violet-400"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                to="/faq"
                className="transition-colors hover:text-violet-400"
              >
                FAQs
              </Link>
            </li>
            <li>
              <Link
                to="/shipping"
                className="transition-colors hover:text-violet-400"
              >
                Shipping Information
              </Link>
            </li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="font-semibold text-white">Policies</h3>

          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link
                to="/privacy-policy"
                className="transition-colors hover:text-violet-400"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms"
                className="transition-colors hover:text-violet-400"
              >
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link
                to="/refund-policy"
                className="transition-colors hover:text-violet-400"
              >
                Refund Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-6 text-center text-sm text-slate-500 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} RetailKart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
