import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";

const STATUS = { pending: "В игре", won: "Выигрыш", lost: "Проигрыш" };
const MARK = { won: "✓", lost: "✗" };

export default function MyBets() {
  const { user, bets } = useStore();
  const mine = bets.filter((b) => b.userId === user.id);
  const won = mine.filter((b) => b.status === "won").reduce((s, b) => s + b.amount * b.odd, 0);
  const spent = mine.reduce((s, b) => s + b.amount, 0);

  return (
    <>
      <div className="stats">
        <div className="stat"><b>{mine.length}</b><span>всего ставок</span></div>
        <div className="stat"><b>{spent.toFixed(2)} ₽</b><span>поставлено</span></div>
        <div className="stat"><b>{won.toFixed(2)} ₽</b><span>выиграно</span></div>
      </div>

      {mine.length === 0 ? (
        <p className="muted">У вас пока нет ставок. <Link to="/">Перейти к линии</Link></p>
      ) : (
        <div className="list">
          {mine.map((b) => (
            <div key={b.id} className={"bet bet--" + b.status}>
              <div className="bet__legs">
                <b>{b.legs.length > 1 ? `Экспресс · ${b.legs.length} события` : "Одиночная ставка"}</b>
                {b.legs.map((l, i) => (
                  <div key={i} className="leg">
                    <span className={"leg__mark leg__mark--" + (l.res || "wait")}>{MARK[l.res] || "•"}</span>
                    <div>
                      <div>{l.title}</div>
                      <div className="muted small">{l.label} · {l.odd.toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="bet__right">
                <span className={"status status--" + b.status}>{STATUS[b.status]}</span>
                <p>Коэф. {b.odd.toFixed(2)}</p>
                <p>Ставка: {b.amount} ₽</p>
                {b.status === "won" && <p className="ok">+{(b.amount * b.odd).toFixed(2)} ₽</p>}
                {b.status === "pending" && <p className="muted small">Возможно: {(b.amount * b.odd).toFixed(2)} ₽</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
