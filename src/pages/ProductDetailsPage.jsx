import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "../store/cartSlice";
import { useLanguage } from "../context/LanguageContext";

function ProductDetailsPage() {
  const { id } = useParams();
  const { t } = useLanguage();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch(() => {
        setError(t("loadError"));
        setLoading(false);
      });
  }, [id, t]);

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        <p>{t("loading")}</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="empty-state">
        <div className="empty-state__icon">⚠️</div>
        <h2 className="empty-state__title">{error || t("notFoundTitle")}</h2>
        <Link to="/" className="btn btn--primary">
          {t("backToHome")}
        </Link>
      </div>
    );
  }

  const stars = "★".repeat(Math.round(product.rating)) +
    "☆".repeat(5 - Math.round(product.rating));

  return (
    <>
      <nav className="breadcrumb">
        <Link to="/">{t("home")}</Link>
        <span className="breadcrumb__sep">/</span>
        <span>{product.title}</span>
      </nav>

      <div className="product-detail">
        <div className="product-detail__gallery">
          <img src={product.images?.[0] || product.thumbnail} alt={product.title} />
        </div>

        <div className="product-detail__info">
          <span className="product-detail__category">{product.category}</span>
          <h1 className="product-detail__title">{product.title}</h1>

          <div className="product-detail__rating">
            <span className="product-detail__rating-stars">{stars}</span>
            <span>
              {product.rating} ({product.reviews?.length || 0} {t("reviews")})
            </span>
          </div>

          <p className="product-detail__price">${product.price}</p>

          <p className="product-detail__description">{product.description}</p>

          <div className="product-detail__meta">
            <div className="product-detail__meta-item">
              <span className="product-detail__meta-label">{t("brand_label")}</span>
              <span className="product-detail__meta-value">{product.brand}</span>
            </div>
            <div className="product-detail__meta-item">
              <span className="product-detail__meta-label">{t("stock")}</span>
              <span className="product-detail__meta-value">
                {product.stock > 0 ? t("inStock") : t("outOfStock")} ({product.stock})
              </span>
            </div>
            <div className="product-detail__meta-item">
              <span className="product-detail__meta-label">{t("discount")}</span>
              <span className="product-detail__meta-value">{product.discountPercentage}%</span>
            </div>
            <div className="product-detail__meta-item">
              <span className="product-detail__meta-label">{t("category")}</span>
              <span className="product-detail__meta-value">{product.category}</span>
            </div>
          </div>

          <div className="product-detail__actions">
            <button
              className="btn btn--primary btn--lg"
              onClick={() => dispatch(addToCart(product))}
            >
              {t("addToCartBtn")}
            </button>
            <Link to="/" className="btn btn--secondary btn--lg">
              {t("backToHome")}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetailsPage;
