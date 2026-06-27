import { useLanguage } from "../context/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      {t("footer")}
    </footer>
  );
}

export default Footer;
