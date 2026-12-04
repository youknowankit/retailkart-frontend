import { Link } from "react-router";

function ProductCard({ product }) {
  const { name, slug, price, discountPrice, images, category, stock } = product;

  const displayPrice = discountPrice ?? price;

  const discount = discountPrice
    ? Math.round((1 - discountPrice / price) * 100)
    : null;

  const image = images?.[0]?.url;

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl">
      <Link to={`/products/${slug}`}>
        <div className="relative aspect-square overflow-hidden bg-slate-100">
          {image ? (
            <img
              src={image}
              alt={name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-slate-400">
              No image available
            </div>
          )}

          {stock === 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-slate-900 px-3 py-1 text-xs font-bold text-white">
              Out of Stock
            </span>
          )}

          {discount > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-indigo-700">
              {discount}% OFF
            </span>
          )}
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            {category?.name ?? "Uncategorized"}
          </p>

          <h3 className="mt-2 truncate text-base font-bold text-slate-900 transition group-hover:text-indigo-600">
            {name}
          </h3>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xl font-extrabold text-slate-900">
              ₹{(displayPrice / 100).toLocaleString("en-IN")}
            </span>

            {discountPrice && (
              <span className="text-sm text-slate-400 line-through">
                ₹{(price / 100).toLocaleString("en-IN")}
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
