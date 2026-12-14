import { useState } from "react";
import { useStore } from "../store.jsx";

export default function Profile() {
  const { user, updateUser } = useStore();
  const [f, setF] = useState({ name: user.name, email: user.email, password: "" });
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (f.password && f.password.length < 6) return setMsg({ type: "error", text: "Пароль слишком короткий" });
    const patch = { name: f.name.trim(), email: f.email };
    if (f.password) patch.password = f.password;
    const err = updateUser(user.id, patch);
    if (err) return setMsg({ type: "error", text: err });
    setF({ ...f, password: "" });
    setMsg({ type: "ok", text: "Данные сохранены" });
  };

  return (
    <div className="two-col">
      <form className="form" onSubmit={submit}>
        <h2>Мой профиль</h2>
        <label>Имя
          <input required value={f.name} onChange={set("name")} />
        </label>
        <label>Email
          <input type="email" required value={f.email} onChange={set("email")} />
        </label>
        <label>Новый пароль (необязательно)
          <input type="password" value={f.password} onChange={set("password")} />
        </label>
        {msg && <p className={msg.type === "ok" ? "ok" : "error"}>{msg.text}</p>}
        <button className="btn">Сохранить</button>
      </form>

      <div className="form">
        <h2>Баланс</h2>
        <p className="balance">{user.balance.toFixed(2)} ₽</p>
        <p className="muted">Виртуальные средства. Пополни счёт, чтобы продолжить игру.</p>
        <div className="row">
          {[500, 1000, 5000].map((n) => (
            <button key={n} className="btn btn--ghost" onClick={() => updateUser(user.id, { balance: user.balance + n })}>
              +{n}
            </button>
          ))}
        </div>
        <p className="muted">Роль: {user.role === "admin" ? "администратор" : "пользователь"}</p>
      </div>
    </div>
  );
}
