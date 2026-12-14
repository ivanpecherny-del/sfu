import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "../store.jsx";

export default function Register() {
  const { register } = useStore();
  const navigate = useNavigate();
  const [f, setF] = useState({ name: "", email: "", password: "", repeat: "" });
  const [error, setError] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (f.password.length < 6) return setError("Пароль должен быть не короче 6 символов");
    if (f.password !== f.repeat) return setError("Пароли не совпадают");
    const err = register(f);
    if (err) setError(err);
    else navigate("/");
  };

  return (
    <form className="form" onSubmit={submit}>
      <h2>Регистрация</h2>
      <p className="muted">После регистрации на счёт зачисляется 1000 ₽ виртуальных средств.</p>
      <label>Имя
        <input required value={f.name} onChange={set("name")} />
      </label>
      <label>Email
        <input type="email" required value={f.email} onChange={set("email")} />
      </label>
      <label>Пароль
        <input type="password" required value={f.password} onChange={set("password")} />
      </label>
      <label>Повторите пароль
        <input type="password" required value={f.repeat} onChange={set("repeat")} />
      </label>
      {error && <p className="error">{error}</p>}
      <button className="btn">Создать аккаунт</button>
      <p className="muted">
        Уже есть аккаунт? <Link to="/login">Войти</Link>
      </p>
    </form>
  );
}
