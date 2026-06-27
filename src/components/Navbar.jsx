import useThemeStore from "../store/useThemeStore";
import { useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function Navbar() {
  const { t, language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useThemeStore();
  const location = useLocation();

  const count = useSelector((state) => state.cart.cartItems.length);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          <div className="navbar__logo">L</div>
          <span>{t("brand")}</span>
        </Link>

        <div className="navbar__links">
          <Link
            to="/"
            className={`navbar__link ${isActive("/") ? "navbar__link--active" : ""}`}
          >
            {t("home")}
          </Link>
          <Link
            to="/register"
            className={`navbar__link ${isActive("/register") ? "navbar__link--active" : ""}`}
          >
            {t("register")}
          </Link>
        </div>

        <div className="navbar__actions">
          <button
            className="icon-btn"
            onClick={toggleLanguage}
            title={t("language")}
            aria-label={t("language")}
          >
            {language === "en" ? "ع" : "En"}
          </button>

          <button
            className="icon-btn"
            onClick={toggleTheme}
            title={t("theme")}
            aria-label={t("theme")}
          >
            {theme === "light" ? "☾" : "☀"}
          </button>

          <Link to="/cart" className="navbar__cart-badge">
            <button className="icon-btn" aria-label={t("cart")}>
              🛒
            </button>
            {count > 0 && (
              <span className="navbar__cart-count">{count}</span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
