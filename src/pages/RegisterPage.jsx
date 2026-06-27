import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = t("nameRequired");
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = t("invalidEmail");
    }

    if (!/^\S+$/.test(formData.username)) {
      newErrors.username = t("usernameSpaces");
    }

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(
        formData.password
      )
    ) {
      newErrors.password = t("passwordRules");
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = t("passwordsMismatch");
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      alert(JSON.stringify(formData, null, 2));
      navigate("/");
    }
  };

  const fields = [
    { name: "name", type: "text", label: t("name") },
    { name: "email", type: "email", label: t("email") },
    { name: "username", type: "text", label: t("username") },
    { name: "password", type: "password", label: t("password") },
    { name: "confirmPassword", type: "password", label: t("confirmPassword") },
  ];

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-card__header">
          <h1 className="auth-card__title">{t("registerTitle")}</h1>
          <p className="auth-card__subtitle">{t("registerSubtitle")}</p>
        </div>

        <form onSubmit={handleSubmit}>
          {fields.map(({ name, type, label }) => (
            <div className="form-group" key={name}>
              <label className="form-label" htmlFor={name}>
                {label}
              </label>
              <input
                id={name}
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="form-input"
                placeholder={label}
              />
              {errors[name] && (
                <p className="form-error">{errors[name]}</p>
              )}
            </div>
          ))}

          <button type="submit" className="btn btn--primary btn--full btn--lg">
            {t("registerBtn")}
          </button>
        </form>
      </div>
    </div>
  );
}

export default RegisterPage;
