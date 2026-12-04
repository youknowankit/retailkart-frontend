import { Link } from "react-router";
import CategoryCard from "../components/ui/CategoryCard";
import categories from "../features/categories/categoryData";
import { useEffect, useState } from "react";
import ProductCard from "../components/ui/ProductCard";
import { getProducts } from "../features/products/productService";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [productError, setProductError] = useState("");

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const data = await getProducts({
          page: 1,
          limit: 4,
          sort: "newest",
        });

        setProducts(data.products);
      } catch (error) {
        setProductError(
          error.response?.data?.message ||
            "Unable to load products. Please try again.",
        );
      } finally {
        setIsLoadingProducts(false);
      }
    };

    fetchFeaturedProducts();
  }, []);
  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-800 via-indigo-700 to-violet-600 px-6 py-12 shadow-xl sm:px-10 lg:px-14 lg:py-16">
          {/* Decorative Background */}
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-violet-400/30 blur-3xl" />
          <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            {/* Hero Content */}
            <div className="text-white">
              <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-violet-100 backdrop-blur">
                Discover something wonderful
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Shop Smarter.
                <span className="block text-violet-200">Live Better.</span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-indigo-100 sm:text-lg">
                Explore exciting products, discover everyday essentials and find
                something you'll love. All in one place.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-violet-50"
                >
                  Shop Now
                  <span aria-hidden="true">→</span>
                </Link>

                <Link
                  to="/categories"
                  className="inline-flex items-center rounded-xl border border-white/30 bg-white/10 px-7 py-4 font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  Explore Categories
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-indigo-100">
                <span>✓ Curated Collections</span>
                <span>✓ Secure Shopping</span>
                <span>✓ Easy Ordering</span>
              </div>
            </div>

            {/* Product Showcase */}
            <div className="relative mx-auto w-full max-w-lg">
              {/* Discount Badge */}
              <div className="absolute -right-2 -top-5 z-20 flex h-24 w-24 rotate-12 flex-col items-center justify-center rounded-full bg-violet-200 text-indigo-800 shadow-xl sm:-right-4">
                <span className="text-xs font-bold">GREAT</span>
                <span className="text-xl font-extrabold">DEALS</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Headphones */}
                <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-xl sm:p-4">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=80"
                    alt="Wireless headphones"
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                  <p className="mt-3 text-center text-sm font-bold text-slate-800">
                    Electronics
                  </p>
                </div>

                {/* Watch */}
                <div className="mt-10 overflow-hidden rounded-3xl bg-white p-3 shadow-xl sm:p-4">
                  <img
                    src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=80"
                    alt="Classic wrist watch"
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                  <p className="mt-3 text-center text-sm font-bold text-slate-800">
                    Accessories
                  </p>
                </div>

                {/* Sneakers */}
                <div className="-mt-6 overflow-hidden rounded-3xl bg-white p-3 shadow-xl sm:p-4">
                  <img
                    src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80"
                    alt="Sports sneakers"
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                  <p className="mt-3 text-center text-sm font-bold text-slate-800">
                    Fashion
                  </p>
                </div>

                {/* Smartphone */}
                <div className="overflow-hidden rounded-3xl bg-white p-3 shadow-xl sm:p-4">
                  <img
                    src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500&auto=format&fit=crop&q=80"
                    alt="Modern smartphone"
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                  <p className="mt-3 text-center text-sm font-bold text-slate-800">
                    Technology
                  </p>
                </div>
              </div>
            </div>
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

      {/* Featured Products */}
      <section className="bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                Handpicked for You
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
                Featured Products
              </h2>

              <p className="mt-3 text-slate-600">
                Check out some of our popular picks.
              </p>
            </div>

            <Link
              to="/products"
              className="text-sm font-semibold text-indigo-600 transition hover:text-indigo-700"
            >
              View All Products →
            </Link>
          </div>

          {isLoadingProducts ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white"
                >
                  <div className="aspect-square animate-pulse bg-slate-200" />

                  <div className="space-y-3 p-5">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
                    <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                    <div className="h-6 w-1/2 animate-pulse rounded bg-slate-200" />
                    <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
                  </div>
                </div>
              ))}
            </div>
          ) : productError ? (
            <div className="rounded-xl bg-red-50 px-6 py-8 text-center text-red-600">
              {productError}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl bg-white px-6 py-8 text-center text-slate-500">
              No products are available right now.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 via-indigo-600 to-blue-600 px-6 py-12 shadow-xl sm:px-12 sm:py-16">
          {/* Decorative Circles */}
          <div className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-32 right-1/3 h-72 w-72 rounded-full bg-violet-300/20 blur-3xl" />

          <div className="relative flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
            <div className="max-w-2xl text-white">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-violet-100">
                A little something special
              </span>

              <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                Make Every Purchase
                <span className="block text-violet-200">Worth It.</span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-indigo-100">
                Explore our collections, discover exciting finds and bring home
                products you'll love.
              </p>

              <Link
                to="/products"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-violet-50"
              >
                Explore Products
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            {/* Decorative Offer Graphic */}
            <div className="relative flex h-48 w-48 shrink-0 items-center justify-center self-center rounded-full border-2 border-dashed border-white/40 bg-white/10 text-center text-white backdrop-blur-sm md:mr-10 md:h-56 md:w-56">
              <div>
                <span className="block text-sm font-semibold uppercase tracking-widest text-violet-200">
                  Discover
                </span>

                <span className="mt-1 block text-4xl font-extrabold tracking-tight sm:text-5xl">
                  MORE
                </span>

                <span className="mt-1 block text-sm font-semibold">
                  Every Day
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
