import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Castle, CircleDot, Crosshair, Dribbble, Gamepad2, Gift, Goal, Layers, Shield, Snowflake, Swords, Target, Trophy, Zap } from "lucide-react";
import { CYBER, SPORTS, isLive, oddOf, pickLabel, useStore } from "../store.jsx";

const SPORT_ICON = {
  Футбол: Goal, Хоккей: Snowflake, Баскетбол: Dribbble, Теннис: CircleDot, MMA: Swords,
  CS2: Crosshair, "Dota 2": Shield, Valorant: Target, "League of Legends": Castle,
};
const iconOf = (s) => SPORT_ICON[s] || Trophy;
const STATUS = { pending: "В игре", won: "Выигрыш", lost: "Проигрыш" };
const hue = (s) => [...s].reduce((a, c) => a + c.charCodeAt(0), 0) % 360;
const MAX_SELS = 10;

const Crest = ({ name }) => (
  <span className="crest" style={{ background: `hsl(${hue(name)} 50% 40%)` }}>{name[0]}</span>
);

const dayLabel = (iso) => {
  const t = new Date(iso), n = new Date(), tm = new Date(n);
  tm.setDate(n.getDate() + 1);
  const hm = t.toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
  if (t.toDateString() === n.toDateString()) return `Сегодня в ${hm}`;
  if (t.toDateString() === tm.toDateString()) return `Завтра в ${hm}`;
  return `${t.toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" })} в ${hm}`;
};

function Cell({ ev, k, label, sels, onPick }) {
  const on = sels.some((s) => s.eventId === ev.id && s.pick === k);
  return (
    <button className={"cell" + (on ? " cell--on" : "")} onClick={() => onPick(ev.id, k)}>
      <span>{label}</span>
      <b>{oddOf(ev, k).toFixed(2)}</b>
    </button>
  );
}

function Match({ ev, sels, onPick }) {
  const keys = ["1", "X", "2"].filter((k) => ev.odds[k] !== undefined);
  const done = ev.status === "finished";
  const p = { ev, sels, onPick };
  return (
    <article className="mc">
      <div className="mc__info">
        <div className="mc__meta">{ev.sport} · {ev.league}</div>
        <div className="mc__time">{done ? "Завершён" : isLive(ev) ? <span className="live">Live</span> : dayLabel(ev.startsAt)}</div>
        <div className="mc__teams">
          <span className="crests"><Crest name={ev.home} /><Crest name={ev.away} /></span>
          <div><div>{ev.home}</div><div>{ev.away}</div></div>
        </div>
      </div>
      {done ? (
        <div className="mc__score">{ev.score.h} : {ev.score.a}</div>
      ) : (
        <div className="mc__mk">
          <div className="mk">
            <div className="mk__t">Победитель. Осн. время</div>
            <div className="mk__row" style={{ gridTemplateColumns: `repeat(${keys.length}, 1fr)` }}>
              {keys.map((k) => <Cell key={k} k={k} label={k} {...p} />)}
            </div>
          </div>
          {ev.total && (
            <div className="mk">
              <div className="mk__t">Тотал. Осн. время</div>
              <div className="mk__row" style={{ gridTemplateColumns: "1fr auto 1fr" }}>
                <Cell k="U" label="М" {...p} />
                <span className="cell cell--line">{ev.total.line}</span>
                <Cell k="O" label="Б" {...p} />
              </div>
            </div>
          )}
        </div>
      )}
    </article>
  );
}

function MiniBets() {
  const { user, bets } = useStore();
  if (!user) return <p className="muted">Войдите, чтобы видеть свои ставки. <Link to="/login">Войти</Link></p>;
  const mine = bets.filter((b) => b.userId === user.id).slice(0, 6);
  if (!mine.length) return <p className="muted">Ставок пока нет.</p>;
  return (
    <>
      {mine.map((b) => (
        <div key={b.id} className="mini">
          <b>{b.legs.length > 1 ? `Экспресс · ${b.legs.length} соб.` : b.legs[0].title}</b>
          <div className="muted small">
            {b.legs.length > 1 ? `коэф. ${b.odd.toFixed(2)}` : `${b.legs[0].label} · ${b.odd.toFixed(2)}`} · {b.amount} ₽
          </div>
          <span className={"status status--" + b.status}>{STATUS[b.status]}</span>
        </div>
      ))}
      <Link to="/my-bets" className="small">Все ставки →</Link>
    </>
  );
}

function Coupon({ sels, events, remove, clear, tab, setTab, notice, onPlaced }) {
  const { user, placeBet } = useStore();
  const [mode, setMode] = useState("express");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState(null);

  const rows = sels
    .map((s) => ({ ...s, ev: events.find((e) => e.id === s.eventId) }))
    .filter((r) => r.ev && r.ev.status === "open")
    .map((r) => ({ ...r, odd: oddOf(r.ev, r.pick) }));
  const express = mode === "express" && rows.length > 1;
  const stake = Number(amount) || 0;
  const totalOdd = rows.reduce((p, r) => p * r.odd, 1);
  const win = express ? stake * totalOdd : rows.reduce((s, r) => s + stake * r.odd, 0);
  const cost = express ? stake : stake * rows.length;

  const submit = () => {
    const err = placeBet(rows.map((r) => ({ eventId: r.eventId, pick: r.pick })), stake, mode);
    if (err) return setError(err);
    setAmount("");
    onPlaced("Ставка принята!");
  };

  return (
    <aside className={"coupon" + (!rows.length && tab === "coupon" ? " coupon--empty" : "")}>
      <div className="tabs">
        <button className={tab === "coupon" ? "on" : ""} onClick={() => setTab("coupon")}>Купон{rows.length ? ` · ${rows.length}` : ""}</button>
        <button className={tab === "bets" ? "on" : ""} onClick={() => setTab("bets")}>Мои ставки</button>
      </div>

      {tab === "bets" ? <MiniBets /> : !rows.length ? (
        <>
          <p className="muted">Купон пуст. Нажмите на коэффициенты, чтобы собрать экспресс из нескольких исходов.</p>
          {notice && <p className="ok">{notice}</p>}
        </>
      ) : (
        <>
          {rows.length > 1 && (
            <div className="tabs tabs--small">
              <button className={mode === "express" ? "on" : ""} onClick={() => setMode("express")}>Экспресс</button>
              <button className={mode === "single" ? "on" : ""} onClick={() => setMode("single")}>Одиночные</button>
            </div>
          )}
          <div className="sel-list">
            {rows.map((r) => (
              <div key={r.eventId} className="sel">
                <div className="sel__txt">
                  <div className="small muted">{r.ev.home} — {r.ev.away}</div>
                  <div>{pickLabel(r.ev, r.pick)}</div>
                </div>
                <b className="sel__odd">{r.odd.toFixed(2)}</b>
                <button className="icon-btn" onClick={() => remove(r.eventId)} title="Убрать">✕</button>
              </div>
            ))}
          </div>
          {express && <div className="coupon__pick"><span>Общий коэффициент</span><b>{totalOdd.toFixed(2)}</b></div>}
          {user ? (
            <>
              <input type="number" min="1" placeholder={express || rows.length === 1 ? "Сумма ставки, ₽" : "Сумма на каждую, ₽"} value={amount} onChange={(e) => { setAmount(e.target.value); setError(null); }} />
              <div className="row">
                {[100, 500, 1000].map((n) => <button key={n} className="chip" onClick={() => setAmount(String(n))}>{n}</button>)}
              </div>
              {!express && rows.length > 1 && <p className="muted small">Итого спишется: {cost.toFixed(2)} ₽</p>}
              <p className="muted">Возможный выигрыш: <b>{win.toFixed(2)} ₽</b></p>
              {error && <p className="error">{error}</p>}
              <button className="btn btn--block" onClick={submit}>Сделать ставку</button>
            </>
          ) : (
            <Link to="/login" className="btn btn--block">Войдите, чтобы поставить</Link>
          )}
          <button className="link-btn" onClick={clear}>Очистить купон</button>
        </>
      )}
    </aside>
  );
}

const WHEN = [["all", "Все"], ["live", "Live"], ["today", "Сегодня"], ["1h", "1 час"], ["3h", "3 часа"], ["tomorrow", "Завтра"]];
const PAGE = 15;

export default function Home() {
  const { events, user } = useStore();
  const [params, setParams] = useSearchParams();
  const q = (params.get("q") || "").trim().toLowerCase();
  const sport = params.get("sport") || "all";
  const when = params.get("when") || "all";
  const league = params.get("league");
  const setP = (k, v) =>
    setParams((p) => { const n = new URLSearchParams(p); v && v !== "all" ? n.set(k, v) : n.delete(k); return n; }, { replace: true });

  const [sels, setSels] = useState([]);
  const [tab, setTab] = useState("coupon");
  const [notice, setNotice] = useState(null);
  const [limit, setLimit] = useState(PAGE);

  const now = new Date();
  const inSport = (e) => sport === "all" || (sport === "cyber" ? CYBER.includes(e.sport) : e.sport === sport);
  const inWhen = (e) => {
    const t = new Date(e.startsAt), h = (t - now) / 36e5, tm = new Date(now);
    tm.setDate(now.getDate() + 1);
    return when === "all" ? true
      : when === "live" ? isLive(e)
      : when === "today" ? t.toDateString() === now.toDateString()
      : when === "tomorrow" ? t.toDateString() === tm.toDateString()
      : when === "1h" ? h > 0 && h <= 1
      : h > 0 && h <= 3;
  };
  const text = (e) => !q || `${e.home} ${e.away} ${e.league} ${e.sport}`.toLowerCase().includes(q);
  const base = (e) => inSport(e) && (!league || e.league === league);

  const open = events.filter((e) => e.status === "open" && base(e) && inWhen(e) && text(e))
    .sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt));
  const done = when === "all" ? events.filter((e) => e.status === "finished" && base(e) && text(e)) : [];
  const leagues = [...new Map(events.filter((e) => e.status === "open").map((e) => [e.league, e.sport])).entries()].slice(0, 12);

  const pick = (eventId, p) => {
    setNotice(null);
    setTab("coupon");
    setSels((cur) => {
      if (cur.some((s) => s.eventId === eventId && s.pick === p)) return cur.filter((s) => s.eventId !== eventId);
      const rest = cur.filter((s) => s.eventId !== eventId);
      return rest.length >= MAX_SELS ? rest : [...rest, { eventId, pick: p }];
    });
  };

  return (
    <div className="home">
      <section className="home__main">
        <div className="banners">
          <div className="banner b1"><Gift size={90} /><h3>Бонус 1000 ₽</h3><p>Новым игрокам на виртуальный счёт</p></div>
          <button className="banner b2" onClick={() => setP("sport", "cyber")}><Gamepad2 size={90} /><h3>Киберспорт</h3><p>CS2, Dota 2, Valorant, LoL</p></button>
          <div className="banner b3"><Zap size={90} /><h3>Экспресс</h3><p>Собери купон из нескольких исходов</p></div>
        </div>

        <div className="tiles">
          {leagues.map(([lg, sp]) => {
            const Icon = iconOf(sp), h = hue(lg);
            return (
              <button key={lg} className={"tile" + (league === lg ? " tile--on" : "")}
                style={{ background: `linear-gradient(135deg, hsl(${h} 60% 40%), hsl(${h} 60% 22%))` }}
                onClick={() => setP("league", league === lg ? null : lg)}>
                {lg}<Icon size={64} />
              </button>
            );
          })}
        </div>

        <div className="pills">
          {WHEN.map(([id, label]) => (
            <button key={id} className={"pill" + (when === id ? " pill--on" : "")} onClick={() => setP("when", id)}>{label}</button>
          ))}
        </div>

        <div className="sports">
          {[["all", "Весь спорт", Layers], ["cyber", "Киберспорт", Gamepad2], ...[...SPORTS, ...CYBER].map((s) => [s, s, iconOf(s)])].map(([id, label, Icon]) => (
            <button key={id} className={"sp" + (sport === id ? " sp--on" : "")} onClick={() => setP("sport", id)}>
              <Icon size={24} />{label}
            </button>
          ))}
        </div>

        {open.length === 0 && done.length === 0 && <p className="muted">Ничего не найдено. Попробуйте сбросить фильтры.</p>}
        {open.slice(0, limit).map((ev) => <Match key={ev.id} ev={ev} sels={sels} onPick={pick} />)}
        {open.length > limit && (
          <button className="btn btn--ghost btn--block" onClick={() => setLimit(limit + PAGE)}>Показать ещё ({open.length - limit})</button>
        )}
        {done.length > 0 && <h2 className="sec-title">Завершённые</h2>}
        {done.map((ev) => <Match key={ev.id} ev={ev} sels={sels} onPick={pick} />)}
      </section>

      <div className="side-col">
        <div className="vip">
          {user ? (
            <><h3>Ваш баланс</h3><p className="balance">{user.balance.toFixed(2)} ₽</p><Link to="/profile" className="btn btn--ghost">Пополнить</Link></>
          ) : (
            <><h3>Получи 1000 ₽ в подарок</h3><p className="muted">Зарегистрируйся и сделай первую ставку.</p><Link to="/register" className="btn">Регистрация</Link></>
          )}
        </div>
        <Coupon
          sels={sels} events={events} tab={tab} setTab={setTab} notice={notice}
          remove={(id) => setSels((c) => c.filter((s) => s.eventId !== id))}
          clear={() => setSels([])}
          onPlaced={(m) => { setNotice(m); setSels([]); }}
        />
      </div>
    </div>
  );
}
