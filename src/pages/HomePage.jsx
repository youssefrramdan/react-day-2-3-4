import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const CATEGORIES = [
  { key: "allProducts", value: null },
  { key: "beauty", value: "beauty" },
  { key: "fragrances", value: "fragrances" },
  { key: "furniture", value: "furniture" },
];

function HomePage() {
  const { t } = useLanguage();
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category");
  const dispatch = useDispatch();

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((response) => response.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => {
        setError("loadError");
        setLoading(false);
      });
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesCategory = !category || product.category === category;
    return matchesSearch && matchesCategory;
  });

  const activeCategoryLabel = category
    ? t(category) || category
    : t("allProducts");

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <p>{t("loading")}</p>
      </div>
    );
  }

  if (error) {
    return <div className="error-state">{t(error)}</div>;
  }

  return (
    <>
      <section className="hero">
        <span className="hero__eyebrow">{t("heroEyebrow")}</span>
        <h1 className="hero__title">{t("heroTitle")}</h1>
        <p className="hero__subtitle">{t("heroSubtitle")}</p>
      </section>

      <div className="toolbar">
        <div className="search-box">
          <span className="search-box__icon">🔍</span>
          <input
            type="text"
            className="search-box__input"
            placeholder={t("searchPlaceholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="category-pills">
          {CATEGORIES.map(({ key, value }) => {
            const isActive = category === value || (!category && !value);
            const to = value ? `/?category=${value}` : "/";
            return (
              <Link
                key={key}
                to={to}
                className={`category-pill ${isActive ? "category-pill--active" : ""}`}
              >
                {t(key)}
              </Link>
            );
          })}
        </div>
      </div>

      <div className="results-meta">
        <span className="results-meta__count">
          <strong>{filteredProducts.length}</strong> {t("productsFound")}
        </span>
        <span className="results-meta__count">
          {t("browsing")}: <strong>{activeCategoryLabel}</strong>
        </span>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">📦</div>
          <h2 className="empty-state__title">{t("cartEmpty")}</h2>
          <p className="empty-state__text">{t("cartEmptyText")}</p>
        </div>
      ) : (
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-card__image-wrap">
                <img
                  src={product.thumbnail}
                  className="product-card__image"
                  alt={product.title}
                  loading="lazy"
                />
                <span
                  className={`product-card__badge ${
                    product.price > 100
                      ? "product-card__badge--premium"
                      : "product-card__badge--popular"
                  }`}
                >
                  {product.price > 100 ? t("premium") : t("bestSeller")}
                </span>
              </div>

              <div className="product-card__body">
                <span className="product-card__category">
                  {product.category}
                </span>
                <h3 className="product-card__title">{product.title}</h3>
                <p className="product-card__price">${product.price}</p>

                <div className="product-card__actions">
                  <button
                    className="btn btn--primary btn--sm"
                    onClick={() => dispatch(addToCart(product))}
                  >
                    {t("addToCart")}
                  </button>
                  <Link
                    to={`/product/${product.id}`}
                    className="btn btn--secondary btn--sm"
                  >
                    {t("viewDetails")}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

export default HomePage;
