import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../store/cartSlice";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function CartPage() {
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();
  const { t } = useLanguage();

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <div className="page-header">
        <h1 className="page-header__title">{t("shoppingCart")}</h1>
        <p className="page-header__subtitle">
          {cartItems.length} {t("items")} · ${total.toFixed(2)}
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__icon">🛒</div>
          <h2 className="empty-state__title">{t("cartEmpty")}</h2>
          <p className="empty-state__text">{t("cartEmptyText")}</p>
          <Link to="/" className="btn btn--primary">
            {t("continueShopping")}
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.map((item, index) => (
              <div className="cart-item" key={`${item.id}-${index}`}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="cart-item__image"
                />
                <div className="cart-item__info">
                  <h3 className="cart-item__title">{item.title}</h3>
                  <p className="cart-item__price">${item.price}</p>
                </div>
                <button
                  className="btn btn--danger btn--sm"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  {t("remove")}
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <span className="cart-summary__total">
              {t("total")}: <strong>${total.toFixed(2)}</strong>
            </span>
            <Link to="/" className="btn btn--primary">
              {t("continueShopping")}
            </Link>
          </div>
        </>
      )}
    </>
  );
}

export default CartPage;
