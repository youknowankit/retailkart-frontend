import { Link } from "react-router";

function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <span className="text-2xl font-bold tracking-tight text-indigo-600">
            RetailKart
          </span>
        </Link>

        {/* Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <Link
            to="/"
            className="text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Shop
          </Link>

          <Link
            to="/categories"
            className="text-base font-medium text-slate-700 hover:text-indigo-600"
          >
            Categories
          </Link>
        </nav>

        {/* Search */}
        <div className="hidden flex-1 md:block md:max-w-md">
          <input
            type="search"
            placeholder="Search products..."
            aria-label="Search products"
            className="w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {/* Account and Cart */}
        <div className="flex shrink-0 items-center gap-4">
          <Link
            to="/login"
            className="hidden text-base font-medium text-slate-700 hover:text-indigo-600 sm:block"
          >
            Account
          </Link>

          <Link
            to="/cart"
            className="text-base font-semibold text-slate-700 hover:text-indigo-600"
          >
            Cart
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Header;
