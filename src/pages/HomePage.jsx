import { Link } from "react-router";
import CategoryCard from "../components/ui/CategoryCard";
import categories from "../features/categories/categoryData";

function HomePage() {
  return (
    <div>
      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 md:grid-cols-2 lg:px-8 lg:py-24">
        {/* Hero Content */}
        <div>
          <span className="inline-block rounded-full bg-indigo-50 px-4 py-2 text-sm font-semibold text-indigo-600">
            Welcome to RetailKart
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Discover Products
            <span className="block text-indigo-600">You'll Love.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
            Explore a wide range of products, discover great deals, and enjoy a
            seamless shopping experience with RetailKart.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              to="/products"
              className="rounded-lg bg-indigo-600 px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Shop Now
            </Link>

            <Link
              to="/categories"
              className="rounded-lg border border-slate-300 px-7 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-indigo-600 hover:text-indigo-600"
            >
              Explore Categories
            </Link>
          </div>
        </div>

        {/* Hero Visual */}
        <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-100 via-violet-50 to-slate-100 p-8 sm:min-h-96">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-200/50 blur-2xl" />

          <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-violet-200/50 blur-2xl" />

          <div className="relative max-w-sm text-center">
            <div className="mb-5 text-7xl sm:text-8xl">🛍️</div>

            <h2 className="text-2xl font-bold text-slate-800 sm:text-3xl">
              Your Shopping,
              <span className="block text-indigo-600">Made Simpler.</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              Everything you need, all in one place.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Browse by Category
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              Explore Our Categories
            </h2>

            <p className="mt-3 text-slate-600">
              Find exactly what you're looking for.
            </p>
          </div>

          <Link
            to="/categories"
            className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
          >
            View All Categories →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <CategoryCard key={category.id} {...category} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default HomePage;
