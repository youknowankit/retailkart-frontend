import { Link } from "react-router";

function CategoryCard({ name, description, image, slug, theme }) {
  return (
    <Link
      to={`/categories/${slug}`}
      className={`group overflow-hidden rounded-2xl border border-transparent ${theme} transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl`}
    >
      <div className="relative aspect-[5/4] overflow-hidden">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent" />

        <span className="absolute bottom-4 left-4 text-xl font-bold text-white drop-shadow-md">
          {name}
        </span>
      </div>

      <div className="p-5">
        <p className="text-sm leading-6 text-slate-600">{description}</p>

        <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-indigo-700 transition group-hover:gap-3">
          Explore Collection
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

export default CategoryCard;
