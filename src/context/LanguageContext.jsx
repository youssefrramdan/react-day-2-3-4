import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const translations = {
  en: {
    brand: "LuxeStore",
    welcome: "Welcome",
    home: "Home",
    cart: "Cart",
    register: "Register",
    theme: "Theme",
    language: "Language",
    heroEyebrow: "Curated Collection",
    heroTitle: "Discover Premium Products",
    heroSubtitle: "Explore our handpicked selection of quality items across beauty, fragrances, and furniture.",
    searchPlaceholder: "Search products...",
    allProducts: "All Products",
    beauty: "Beauty",
    fragrances: "Fragrances",
    furniture: "Furniture",
    productsFound: "products found",
    browsing: "Browsing",
    premium: "Premium",
    bestSeller: "Best Seller",
    addToCart: "Add to Cart",
    viewDetails: "View Details",
    loading: "Loading products...",
    loadError: "Failed to load products.",
    price: "Price",
    category: "Category",
    shoppingCart: "Shopping Cart",
    cartSubtitle: "Review your selected items",
    cartEmpty: "Your cart is empty",
    cartEmptyText: "Browse our collection and add items you love.",
    remove: "Remove",
    total: "Total",
    continueShopping: "Continue Shopping",
    productDetails: "Product Details",
    backToHome: "Back to Home",
    description: "Description",
    rating: "Rating",
    stock: "Stock",
    brand_label: "Brand",
    discount: "Discount",
    addToCartBtn: "Add to Cart",
    registerTitle: "Create Account",
    registerSubtitle: "Join us and start shopping today",
    name: "Full Name",
    email: "Email Address",
    username: "Username",
    password: "Password",
    confirmPassword: "Confirm Password",
    registerBtn: "Create Account",
    nameRequired: "Name is required",
    invalidEmail: "Invalid email address",
    usernameSpaces: "Username must not contain spaces",
    passwordRules: "Password must contain uppercase, lowercase, number, special character and be at least 8 characters",
    passwordsMismatch: "Passwords do not match",
    notFoundTitle: "Page Not Found",
    notFoundText: "The page you're looking for doesn't exist or has been moved.",
    backHome: "Back Home",
    footer: "© 2026 LuxeStore. All rights reserved.",
    reviews: "reviews",
    inStock: "In Stock",
    outOfStock: "Out of Stock",
    items: "items",
  },
  ar: {
    brand: "لوكس ستور",
    welcome: "مرحباً",
    home: "الرئيسية",
    cart: "السلة",
    register: "تسجيل",
    theme: "المظهر",
    language: "اللغة",
    heroEyebrow: "مجموعة مختارة",
    heroTitle: "اكتشف منتجات مميزة",
    heroSubtitle: "تصفح مجموعتنا المختارة بعناية من منتجات الجمال والعطور والأثاث.",
    searchPlaceholder: "ابحث عن منتج...",
    allProducts: "كل المنتجات",
    beauty: "الجمال",
    fragrances: "العطور",
    furniture: "الأثاث",
    productsFound: "منتج",
    browsing: "تتصفح",
    premium: "مميز",
    bestSeller: "الأكثر مبيعاً",
    addToCart: "أضف للسلة",
    viewDetails: "التفاصيل",
    loading: "جاري تحميل المنتجات...",
    loadError: "فشل تحميل المنتجات.",
    price: "السعر",
    category: "الفئة",
    shoppingCart: "سلة التسوق",
    cartSubtitle: "راجع المنتجات المختارة",
    cartEmpty: "سلتك فارغة",
    cartEmptyText: "تصفح مجموعتنا وأضف ما يعجبك.",
    remove: "إزالة",
    total: "المجموع",
    continueShopping: "متابعة التسوق",
    productDetails: "تفاصيل المنتج",
    backToHome: "العودة للرئيسية",
    description: "الوصف",
    rating: "التقييم",
    stock: "المخزون",
    brand_label: "العلامة",
    discount: "الخصم",
    addToCartBtn: "أضف للسلة",
    registerTitle: "إنشاء حساب",
    registerSubtitle: "انضم إلينا وابدأ التسوق اليوم",
    name: "الاسم الكامل",
    email: "البريد الإلكتروني",
    username: "اسم المستخدم",
    password: "كلمة المرور",
    confirmPassword: "تأكيد كلمة المرور",
    registerBtn: "إنشاء حساب",
    nameRequired: "الاسم مطلوب",
    invalidEmail: "البريد الإلكتروني غير صالح",
    usernameSpaces: "اسم المستخدم لا يجب أن يحتوي على مسافات",
    passwordRules: "كلمة المرور يجب أن تحتوي على حرف كبير وصغير ورقم ورمز خاص و8 أحرف على الأقل",
    passwordsMismatch: "كلمتا المرور غير متطابقتين",
    notFoundTitle: "الصفحة غير موجودة",
    notFoundText: "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.",
    backHome: "العودة للرئيسية",
    footer: "© 2026 لوكس ستور. جميع الحقوق محفوظة.",
    reviews: "تقييم",
    inStock: "متوفر",
    outOfStock: "غير متوفر",
    items: "منتج",
  },
};

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));
  };

  const t = (key) => translations[language][key] || key;

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
