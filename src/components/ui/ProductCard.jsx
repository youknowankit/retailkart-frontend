import { Link } from "react-router";

function ProductCard({
  name,
  category,
  price,
  originalPrice,
  image,
  slug,
  badge,
  rating,
  reviewCount,
}) {
  const discount = originalPrice
    ? Math.round((1 - price / originalPrice) * 100)
    : null;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl">
      <Link to={`/products/${slug}`}>
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          {badge && (
            <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
              {badge}
            </span>
          )}

          {discount && (
            <span className="absolute right-3 top-3 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-indigo-700">
              {discount}% OFF
            </span>
          )}
        </div>

        {/* Product Details */}
        <div className="p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {category}
          </p>

          <h3 className="mt-2 truncate text-base font-bold text-slate-900 transition group-hover:text-indigo-600">
            {name}
          </h3>

          {/* Rating */}
          {rating != null && (
            <div className="mt-3 flex items-center gap-2 text-sm">
              <span className="rounded-md bg-amber-50 px-2 py-1 font-semibold text-amber-700">
                ★ {rating}
              </span>

              <span className="text-xs text-slate-500">
                ({reviewCount ?? 0} reviews)
              </span>
            </div>
          )}

          {/* Pricing */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xl font-extrabold text-slate-900">
              ₹{price.toLocaleString("en-IN")}
            </span>

            {originalPrice && (
              <span className="text-sm text-slate-400 line-through">
                ₹{originalPrice.toLocaleString("en-IN")}
              </span>
            )}
          </div>

          <div className="mt-4 border-t border-slate-100 pt-4">
            <span className="text-sm font-semibold text-indigo-600">
              View Product →
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}

export default ProductCard;
