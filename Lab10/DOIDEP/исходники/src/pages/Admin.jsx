import { useState } from "react";
import { ALL_DISCIPLINES, fmtDate, scoreText, useStore } from "../store.jsx";

const empty = { sport: ALL_DISCIPLINES[0], league: "", home: "", away: "", startsAt: "", o1: "", oX: "", o2: "", line: "", tu: "", to: "" };

function ResultForm({ ev }) {
  const { setResult } = useStore();
  const [h, setH] = useState("");
  const [a, setA] = useState("");
  return (
    <div className="row">
      <input className="score" type="number" min="0" placeholder="0" value={h} onChange={(e) => setH(e.target.value)} />
      <span>:</span>
      <input className="score" type="number" min="0" placeholder="0" value={a} onChange={(e) => setA(e.target.value)} />
      <button className="btn btn--ghost" disabled={h === "" || a === ""} onClick={() => setResult(ev.id, Number(h), Number(a))}>
        Завершить
      </button>
    </div>
  );
}

function EventsTab() {
  const { events, addEvent, deleteEvent } = useStore();
  const [f, setF] = useState(empty);
  const [error, setError] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    const o1 = Number(f.o1), o2 = Number(f.o2), oX = f.oX ? Number(f.oX) : null;
    if (o1 < 1.01 || o2 < 1.01 || (oX !== null && oX < 1.01)) return setError("Коэффициенты должны быть не меньше 1.01");
    const hasTotal = f.line && f.tu && f.to;
    addEvent({
      sport: f.sport, league: f.league.trim(), home: f.home.trim(), away: f.away.trim(),
      startsAt: new Date(f.startsAt).toISOString(),
      odds: { 1: o1, ...(oX ? { X: oX } : {}), 2: o2 },
      total: hasTotal ? { line: Number(f.line), under: Number(f.tu), over: Number(f.to) } : null,
      score: null,
    });
    setF(empty);
    setError(null);
  };

  return (
    <>
      <form className="form form--wide" onSubmit={submit}>
        <h3>Добавить матч</h3>
        <div className="fields">
          <label>Вид спорта
            <select value={f.sport} onChange={set("sport")}>
              {ALL_DISCIPLINES.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label>Турнир<input required value={f.league} onChange={set("league")} /></label>
          <label>Команда 1<input required value={f.home} onChange={set("home")} /></label>
          <label>Команда 2<input required value={f.away} onChange={set("away")} /></label>
          <label>Дата и время<input type="datetime-local" required value={f.startsAt} onChange={set("startsAt")} /></label>
          <label>Коэф. П1<input type="number" step="0.01" required value={f.o1} onChange={set("o1")} /></label>
          <label>Коэф. Х (если есть)<input type="number" step="0.01" value={f.oX} onChange={set("oX")} /></label>
          <label>Коэф. П2<input type="number" step="0.01" required value={f.o2} onChange={set("o2")} /></label>
          <label>Тотал: линия (необяз.)<input type="number" step="0.5" value={f.line} onChange={set("line")} /></label>
          <label>Тотал: меньше (М)<input type="number" step="0.01" value={f.tu} onChange={set("tu")} /></label>
          <label>Тотал: больше (Б)<input type="number" step="0.01" value={f.to} onChange={set("to")} /></label>
        </div>
        {error && <p className="error">{error}</p>}
        <button className="btn">Добавить</button>
      </form>

      <div className="list">
        {events.map((ev) => (
          <div key={ev.id} className="bet">
            <div>
              <b>{ev.home} — {ev.away}</b>
              <p className="muted">{ev.sport} · {ev.league} · {fmtDate(ev.startsAt)}</p>
              {ev.status === "finished" && <p className="ok">Итог: {scoreText(ev)}</p>}
            </div>
            <div className="bet__right">
              {ev.status === "open" && <ResultForm ev={ev} />}
              <button className="btn btn--danger" onClick={() => window.confirm("Удалить матч? Ставки будут возвращены.") && deleteEvent(ev.id)}>
                Удалить
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function UserRow({ u, isSelf }) {
  const { updateUser, deleteUser } = useStore();
  const [f, setF] = useState({ name: u.name, email: u.email, role: u.role, balance: u.balance });
  const [msg, setMsg] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = () => {
    const err = updateUser(u.id, { ...f, balance: Number(f.balance) });
    setMsg(err ? { type: "error", text: err } : { type: "ok", text: "Сохранено" });
  };

  return (
    <div className="bet bet--col">
      <div className="fields">
        <label>Имя<input value={f.name} onChange={set("name")} /></label>
        <label>Email<input type="email" value={f.email} onChange={set("email")} /></label>
        <label>Роль
          <select value={f.role} onChange={set("role")} disabled={isSelf}>
            <option value="user">пользователь</option>
            <option value="admin">админ</option>
          </select>
        </label>
        <label>Баланс<input type="number" value={f.balance} onChange={set("balance")} /></label>
      </div>
      <div className="row">
        <button className="btn" onClick={save}>Сохранить</button>
        {!isSelf && (
          <button className="btn btn--danger" onClick={() => window.confirm("Удалить пользователя?") && deleteUser(u.id)}>
            Удалить
          </button>
        )}
        {msg && <span className={msg.type === "ok" ? "ok" : "error"}>{msg.text}</span>}
      </div>
    </div>
  );
}

function UsersTab() {
  const { users, user } = useStore();
  return (
    <div className="list">
      {users.map((u) => <UserRow key={u.id} u={u} isSelf={u.id === user.id} />)}
    </div>
  );
}

export default function Admin() {
  const [tab, setTab] = useState("events");
  return (
    <>
      <h2>Админ-панель</h2>
      <div className="chips">
        <button className={"chip" + (tab === "events" ? " chip--active" : "")} onClick={() => setTab("events")}>Матчи</button>
        <button className={"chip" + (tab === "users" ? " chip--active" : "")} onClick={() => setTab("users")}>Пользователи</button>
      </div>
      {tab === "events" ? <EventsTab /> : <UsersTab />}
    </>
  );
}
