import { Link } from "react-router";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Announcement Bar */}
      <div className="bg-violet-100 px-4 py-2 text-center text-xs font-semibold text-indigo-700 sm:text-sm">
        Great deals, exciting finds — discover something special today!
      </div>

      {/* Main Header */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link to="/" className="shrink-0">
          <span className="text-2xl font-extrabold tracking-tight text-indigo-600 sm:text-3xl">
            Retail<span className="text-violet-600">Kart</span>
          </span>
        </Link>

        {/* Search */}
        <form
          className="order-3 flex w-full overflow-hidden rounded-full border-2 border-slate-200 bg-slate-50 transition focus-within:border-indigo-500 md:order-none md:mx-6 md:flex-1"
          role="search"
          onSubmit={(event) => event.preventDefault()}
        >
          <input
            type="search"
            placeholder="Search for products, brands and more..."
            aria-label="Search products"
            className="min-w-0 flex-1 bg-transparent px-5 py-3 text-sm outline-none"
          />

          <button
            type="submit"
            aria-label="Search"
            className="bg-indigo-600 px-6 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Search
          </button>
        </form>

        {/* Account and Cart */}
        <div className="flex items-center gap-5 sm:gap-7">
          <Link
            to="/login"
            className="text-sm font-semibold text-slate-700 transition hover:text-indigo-600"
          >
            <span className="block text-xs text-slate-400">Welcome</span>
            Account
          </Link>

          <Link
            to="/cart"
            className="relative flex items-center gap-2 text-sm font-semibold text-slate-700 transition hover:text-indigo-600"
          >
            <span className="text-xl" aria-hidden="true">
              🛒
            </span>
            Cart
            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1 text-xs text-white">
              0
            </span>
          </Link>
        </div>
      </div>

      {/* Navigation */}
      <nav className="border-t border-violet-100 bg-indigo-50">
        <div className="mx-auto flex max-w-7xl items-center gap-8 overflow-x-auto px-4 py-3 text-sm font-semibold sm:px-6 lg:px-8">
          <Link
            to="/"
            className="whitespace-nowrap text-indigo-700 transition hover:text-violet-600"
          >
            Home
          </Link>

          <Link
            to="/products"
            className="whitespace-nowrap text-slate-700 transition hover:text-indigo-600"
          >
            Shop All
          </Link>

          <Link
            to="/categories"
            className="whitespace-nowrap text-slate-700 transition hover:text-indigo-600"
          >
            Categories
          </Link>

          <Link
            to="/products"
            className="whitespace-nowrap text-slate-700 transition hover:text-indigo-600"
          >
            Best Sellers
          </Link>

          <Link
            to="/products"
            className="whitespace-nowrap text-violet-600 transition hover:text-violet-700"
          >
            Special Offers
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Header;
