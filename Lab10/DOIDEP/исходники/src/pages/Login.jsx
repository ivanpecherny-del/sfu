import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";

export default function Login() {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const submit = (e) => {
    e.preventDefault();
    const err = login(email, password);
    if (err) setError(err);
    else navigate("/");
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Вход</h2>
      <label>Email
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
      </label>
      <label>Пароль
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn">Войти</button>
      <p className="muted">
        Нет аккаунта? <Link to="/register">Зарегистрироваться</Link>
      </p>
      <p className="muted small">
        Тест: admin@doidep.ru / admin123 — админ, user@doidep.ru / user123 — пользователь
      </p>
    </form>
  );
}
