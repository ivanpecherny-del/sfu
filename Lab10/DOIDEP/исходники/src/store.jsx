import { createContext, useContext, useEffect, useState } from "react";

// ---------- вспомогательное ----------
export const SPORTS = ["Футбол", "Хоккей", "Баскетбол", "Теннис", "MMA"];
export const CYBER = ["CS2", "Dota 2", "Valorant", "League of Legends"];
export const ALL_DISCIPLINES = [...SPORTS, ...CYBER];

const K = "doidep4_";
const load = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(K + key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, v) => localStorage.setItem(K + key, JSON.stringify(v));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const inHours = (n) => new Date(Date.now() + n * 3600e3).toISOString();
const round2 = (n) => Math.round(n * 100) / 100;

export const oddOf = (ev, pick) =>
  pick === "O" ? ev.total?.over : pick === "U" ? ev.total?.under : ev.odds[pick];

export const pickLabel = (ev, pick) =>
  pick === "1" ? ev.home
  : pick === "2" ? ev.away
  : pick === "X" ? "Ничья"
  : pick === "O" ? `Тотал больше ${ev.total.line}`
  : `Тотал меньше ${ev.total.line}`;

export const scoreText = (ev) => `${ev.home} ${ev.score.h}:${ev.score.a} ${ev.away}`;
export const isLive = (e) => e.status === "open" && new Date(e.startsAt) <= new Date();
export const fmtDate = (iso) =>
  new Date(iso).toLocaleString("ru-RU", { day: "2-digit", month: "long", hour: "2-digit", minute: "2-digit" });

// ---------- начальные данные (генерируем линию) ----------
const seedUsers = [
  { id: "admin", name: "Администратор", email: "admin@doidep.ru", password: "admin123", role: "admin", balance: 10000 },
  { id: "u1", name: "Иван", email: "user@doidep.ru", password: "user123", role: "user", balance: 1000 },
];

const L = (sport, league, teams, o = {}) => ({ sport, league, teams, draw: false, line: null, ...o });
const LEAGUES = [
  L("Футбол", "Лига чемпионов", ["Барселона", "Бавария", "Реал Мадрид", "Манчестер Сити", "Интер", "ПСЖ", "Арсенал", "Ливерпуль"], { draw: true, line: [2.5] }),
  L("Футбол", "АПЛ", ["Челси", "Тоттенхэм", "Ньюкасл", "Астон Вилла", "Вест Хэм", "Брайтон"], { draw: true, line: [2.5] }),
  L("Футбол", "Ла Лига", ["Атлетико", "Севилья", "Валенсия", "Вильярреал", "Сосьедад", "Бетис"], { draw: true, line: [2.5] }),
  L("Футбол", "Серия А", ["Ювентус", "Милан", "Наполи", "Рома", "Лацио", "Аталанта"], { draw: true, line: [2.5] }),
  L("Футбол", "Бундеслига", ["Боруссия Д", "Байер", "Лейпциг", "Айнтрахт", "Штутгарт", "Вольфсбург"], { draw: true, line: [2.5, 3.5] }),
  L("Футбол", "РПЛ", ["Зенит", "Спартак", "ЦСКА", "Краснодар", "Динамо", "Локомотив"], { draw: true, line: [2.5] }),
  L("Хоккей", "КХЛ", ["СКА", "ЦСКА", "Ак Барс", "Авангард", "Металлург", "Динамо М", "Салават Юлаев", "Локомотив"], { draw: true, line: [5.5] }),
  L("Хоккей", "НХЛ", ["Рейнджерс", "Бостон", "Эдмонтон", "Колорадо", "Торонто", "Вегас"], { line: [5.5, 6.5] }),
  L("Баскетбол", "НБА", ["Лейкерс", "Бостон", "Голден Стэйт", "Денвер", "Майами", "Милуоки"], { line: [219.5, 221.5, 224.5] }),
  L("Баскетбол", "Евролига", ["Реал", "Барселона", "Фенербахче", "Олимпиакос", "Панатинаикос", "Монако"], { line: [158.5, 161.5] }),
  L("Теннис", "ATP Masters", ["Медведев", "Алькарас", "Синнер", "Джокович", "Рублёв", "Зверев", "Руне", "Хуркач"]),
  L("MMA", "UFC", ["Setanta", "Dvalishvili", "Makhachev", "Oliveira", "Volkov", "Aspinall", "Pereira", "Hill"]),
  L("CS2", "IEM Katowice", ["NAVI", "FaZe", "Vitality", "Spirit", "G2", "MOUZ", "Falcons", "Heroic"], { line: [2.5] }),
  L("Dota 2", "The International", ["Team Spirit", "Gaimin Gladiators", "Tundra", "Liquid", "BetBoom", "Falcons"], { line: [2.5] }),
  L("Valorant", "VCT Champions", ["Sentinels", "Fnatic", "LOUD", "Paper Rex", "G2 Esports", "DRX"], { line: [2.5] }),
  L("League of Legends", "Worlds", ["T1", "Gen.G", "JD Gaming", "BLG", "G2", "Fnatic"], { line: [2.5] }),
];

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const odd = (p) => Math.max(1.05, round2(0.94 / p));

function makeSeedEvents() {
  const times = [-0.6, 0.4, 1.5, 3, 5, 8, 12, 20, 26, 32, 40];
  const out = [];
  let n = 0;
  LEAGUES.forEach((lg) => {
    const teams = [...lg.teams].sort(() => Math.random() - 0.5);
    for (let i = 0; i + 1 < teams.length; i += 2) {
      const a = 0.25 + Math.random() * 0.5;
      const d = lg.draw ? 0.2 + Math.random() * 0.08 : 0;
      const odds = { 1: odd((1 - d) * a) };
      if (lg.draw) odds.X = odd(d);
      odds[2] = odd((1 - d) * (1 - a));
      let total = null;
      if (lg.line) {
        const under = round2(1.75 + Math.random() * 0.4);
        total = { line: pick(lg.line), under, over: round2(1 / (1.06 - 1 / under)) };
      }
      out.push({
        id: "e" + ++n, sport: lg.sport, league: lg.league, home: teams[i], away: teams[i + 1],
        startsAt: inHours(i === 0 && n % 5 === 1 ? -0.5 : pick(times.slice(1))), odds, total, status: "open", score: null,
      });
    }
  });
  return out;
}

// ---------- ставки: расчёт ----------
const calcOdd = (legs) => round2(legs.reduce((p, l) => p * l.odd, 1));
const resolve = (legs) =>
  legs.some((l) => l.res === "lost") ? "lost" : legs.every((l) => l.res === "won") ? "won" : "pending";

// ---------- контекст ----------
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [users, setUsers] = useState(() => load("users", seedUsers));
  const [events, setEvents] = useState(() => load("events", null) || makeSeedEvents());
  const [bets, setBets] = useState(() => load("bets", []));
  const [currentId, setCurrentId] = useState(() => load("current", null));

  useEffect(() => save("users", users), [users]);
  useEffect(() => save("events", events), [events]);
  useEffect(() => save("bets", bets), [bets]);
  useEffect(() => save("current", currentId), [currentId]);

  const user = users.find((u) => u.id === currentId) || null;

  const pay = (payouts) =>
    setUsers((us) => us.map((u) => (payouts[u.id] ? { ...u, balance: round2(u.balance + payouts[u.id]) } : u)));

  // --- авторизация ---
  const register = ({ name, email, password }) => {
    email = email.trim().toLowerCase();
    if (users.some((u) => u.email === email)) return "Пользователь с таким email уже существует";
    const u = { id: uid(), name: name.trim(), email, password, role: "user", balance: 1000 };
    setUsers([...users, u]);
    setCurrentId(u.id);
    return null;
  };
  const login = (email, password) => {
    const u = users.find((x) => x.email === email.trim().toLowerCase() && x.password === password);
    if (!u) return "Неверный email или пароль";
    setCurrentId(u.id);
    return null;
  };
  const logout = () => setCurrentId(null);

  // --- пользователи ---
  const updateUser = (id, patch) => {
    if (patch.email) {
      patch = { ...patch, email: patch.email.trim().toLowerCase() };
      if (users.some((u) => u.id !== id && u.email === patch.email)) return "Этот email уже занят";
    }
    setUsers((us) => us.map((u) => (u.id === id ? { ...u, ...patch } : u)));
    return null;
  };
  const deleteUser = (id) => {
    setUsers((us) => us.filter((u) => u.id !== id));
    setBets((bs) => bs.filter((b) => b.userId !== id));
  };

  // --- матчи ---
  const addEvent = (ev) => setEvents((es) => [{ ...ev, id: uid(), status: "open", score: null }, ...es]);

  // удаление матча: исход выпадает из экспрессов, одиночные ставки возвращаются
  const deleteEvent = (id) => {
    const payouts = {};
    const next = [];
    bets.forEach((b) => {
      if (b.status !== "pending" || !b.legs.some((l) => l.eventId === id)) return next.push(b);
      const legs = b.legs.filter((l) => l.eventId !== id);
      if (!legs.length) {
        payouts[b.userId] = (payouts[b.userId] || 0) + b.amount;
        return;
      }
      const o = calcOdd(legs), status = resolve(legs);
      if (status === "won") payouts[b.userId] = (payouts[b.userId] || 0) + round2(b.amount * o);
      next.push({ ...b, legs, odd: o, status });
    });
    setBets(next);
    pay(payouts);
    setEvents((es) => es.filter((e) => e.id !== id));
  };

  // админ вводит счёт -> считаем исходы (1/X/2 и тотал) и рассчитываем ставки
  const setResult = (eventId, h, a) => {
    const e0 = events.find((e) => e.id === eventId);
    if (!e0) return;
    const wins = [h > a ? "1" : h < a ? "2" : "X"];
    if (e0.total) wins.push(h + a > e0.total.line ? "O" : "U");
    const payouts = {};
    setBets(
      bets.map((b) => {
        if (b.status !== "pending" || !b.legs.some((l) => l.eventId === eventId)) return b;
        const legs = b.legs.map((l) => (l.eventId === eventId ? { ...l, res: wins.includes(l.pick) ? "won" : "lost" } : l));
        const status = resolve(legs);
        if (status === "won") payouts[b.userId] = (payouts[b.userId] || 0) + round2(b.amount * b.odd);
        return { ...b, legs, status };
      })
    );
    pay(payouts);
    setEvents((es) => es.map((e) => (e.id === eventId ? { ...e, status: "finished", score: { h, a } } : e)));
  };

  // --- ставки: sels = [{eventId, pick}], mode = "express" | "single" ---
  const placeBet = (sels, amount, mode) => {
    if (!user) return "Войдите, чтобы сделать ставку";
    if (!sels.length) return "Купон пуст";
    if (!(amount > 0)) return "Введите сумму ставки";
    const legs = [];
    for (const s of sels) {
      const ev = events.find((e) => e.id === s.eventId);
      if (!ev || ev.status !== "open") return "Одно из событий уже закрыто";
      const o = oddOf(ev, s.pick);
      if (!o) return "Исход недоступен";
      legs.push({ eventId: ev.id, pick: s.pick, odd: o, res: null, title: `${ev.home} — ${ev.away}`, label: pickLabel(ev, s.pick) });
    }
    const groups = mode === "express" && legs.length > 1 ? [legs] : legs.map((l) => [l]);
    const total = amount * groups.length;
    if (total > user.balance) return "Недостаточно средств на балансе";
    const now = new Date().toISOString();
    setBets((bs) => [
      ...groups.map((g) => ({ id: uid(), userId: user.id, legs: g, odd: calcOdd(g), amount, status: "pending", createdAt: now })),
      ...bs,
    ]);
    setUsers((us) => us.map((u) => (u.id === user.id ? { ...u, balance: round2(u.balance - total) } : u)));
    return null;
  };

  const value = { user, users, events, bets, register, login, logout, updateUser, deleteUser, addEvent, deleteEvent, setResult, placeBet };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
