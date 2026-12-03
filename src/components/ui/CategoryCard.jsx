import { Link } from "react-router";

function CategoryCard({ name, description, icon, slug }) {
  return (
    <Link
      to={`/categories/${slug}`}
      className="group rounded-2xl border border-slate-200 bg-white p-6 transition duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-3xl transition group-hover:bg-indigo-100">
        {icon}
      </div>

      <h3 className="mt-5 text-lg font-semibold text-slate-900">{name}</h3>

      <p className="mt-2 text-sm leading-6 text-slate-500">{description}</p>

      <span className="mt-4 inline-block text-sm font-semibold text-indigo-600">
        Explore →
      </span>
    </Link>
  );
}

export default CategoryCard;
