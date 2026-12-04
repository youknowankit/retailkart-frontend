import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProductBySlug } from "../features/products/productService";

function ProductDetailsPage() {
  const { slug } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      setIsLoading(true);
      setError("");
      setProduct(null);
      setSelectedImage(0);

      try {
        const data = await getProductBySlug(slug);
        setProduct(data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Unable to load this product. Please try again.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [slug]);

  if (isLoading) {
    return (
      <section className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-1/3 rounded bg-slate-200" />
          <div className="h-5 w-1/2 rounded bg-slate-100" />
          <div className="h-64 rounded-2xl bg-slate-200" />
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="mx-auto flex min-h-[60vh] max-w-7xl items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-slate-900">
            Product Not Found
          </h1>
          <p className="mt-3 text-slate-600">
            {error || "This product may no longer be available."}
          </p>
        </div>
      </section>
    );
  }

  const displayPrice = product.discountPrice ?? product.price;
  const images = product.images ?? [];
  const activeImage = images[selectedImage]?.url;

  return (
    <section className="mx-auto min-h-screen max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 md:grid-cols-2">
        {/* Product Image Gallery */}
        <div className="relative">
          <div className="h-full w-full object-contain transition duration-300">
            {activeImage ? (
              <img
                src={activeImage}
                alt={product.name}
                className="h-full w-full object-contain transition duration-300"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-slate-400">
                <span className="text-5xl">📷</span>
                <span className="text-sm font-medium">No image available</span>
              </div>
            )}
          </div>

          {/* Floating Vertical Thumbnails */}
          {images.length > 1 && (
            <div className="absolute left-3 top-1/2 flex max-h-[85%] -translate-y-1/2 flex-col gap-3 overflow-y-auto rounded-2xl border border-white/50 bg-white/65 p-2 shadow-lg shadow-slate-900/10 backdrop-blur-md sm:left-4">
              {images.map((image, index) => (
                <button
                  key={image.publicId}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View product image ${index + 1}`}
                  aria-pressed={selectedImage === index}
                  className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border-2 bg-white/70 p-1 transition-all duration-200 sm:h-16 sm:w-16 ${
                    selectedImage === index
                      ? "border-indigo-600 opacity-100 shadow-md"
                      : "border-white/70 opacity-65 hover:border-indigo-300 hover:opacity-100"
                  }`}
                >
                  <img
                    src={image.url}
                    alt={`${product.name} view ${index + 1}`}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Information */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            {product.category?.name ?? "Uncategorized"}
          </p>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {product.name}
          </h1>

          {product.brand && (
            <p className="mt-2 text-slate-500">Brand: {product.brand}</p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-extrabold text-slate-900">
              ₹{(displayPrice / 100).toLocaleString("en-IN")}
            </span>

            {product.discountPrice != null && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  ₹{(product.price / 100).toLocaleString("en-IN")}
                </span>

                <span className="rounded-full bg-violet-100 px-3 py-1 text-sm font-bold text-indigo-700">
                  {Math.round(
                    (1 - product.discountPrice / product.price) * 100,
                  )}
                  % OFF
                </span>
              </>
            )}
          </div>

          <div className="mt-6 border-t border-slate-200 pt-6">
            <h2 className="font-bold text-slate-900">Product Description</h2>

            <p className="mt-3 leading-7 text-slate-600">
              {product.description || "No description available."}
            </p>
          </div>

          <p className="mt-6 text-sm font-semibold">
            {product.stock > 0 ? (
              <span className="text-emerald-600">
                In Stock ({product.stock} available)
              </span>
            ) : (
              <span className="text-red-600">Out of Stock</span>
            )}
          </p>

          <p className="mt-3 text-sm text-slate-500">SKU: {product.sku}</p>
        </div>
      </div>
    </section>
  );
}

export default ProductDetailsPage;
