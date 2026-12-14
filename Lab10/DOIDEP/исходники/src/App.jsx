import { useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { CircleHelp, Gamepad2, Home as HomeIcon, Moon, Radio, Search, ShieldCheck, Sun, Ticket, User } from "lucide-react";
import { useStore } from "./store.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Profile from "./pages/Profile.jsx";
import MyBets from "./pages/MyBets.jsx";
import Admin from "./pages/Admin.jsx";
import Help from "./pages/Help.jsx";

function RailLink({ to, title, icon: Icon, active }) {
  return (
    <Link to={to} className={"rail__btn" + (active ? " active" : "")} title={title} aria-label={title}>
      <Icon size={22} />
    </Link>
  );
}

function Rail({ theme, setTheme }) {
  const { user } = useStore();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const onHome = pathname === "/";
  const live = onHome && params.get("when") === "live";
  const cyber = onHome && params.get("sport") === "cyber";
  return (
    <nav className="rail">
      <Link to="/" className="rail__logo" title="DOIDEP">D</Link>
      <RailLink to="/" title="Линия" icon={HomeIcon} active={onHome && !live && !cyber} />
      <RailLink to="/?when=live" title="Live" icon={Radio} active={live} />
      <RailLink to="/?sport=cyber" title="Киберспорт" icon={Gamepad2} active={cyber} />
      <RailLink to="/my-bets" title="Мои ставки" icon={Ticket} active={pathname === "/my-bets"} />
      <RailLink to="/profile" title="Профиль" icon={User} active={pathname === "/profile" || pathname === "/login" || pathname === "/register"} />
      {user?.role === "admin" && <RailLink to="/admin" title="Админ-панель" icon={ShieldCheck} active={pathname === "/admin"} />}
      <RailLink to="/help" title="Как делать ставки" icon={CircleHelp} active={pathname === "/help"} />
      <div className="rail__space" />
      <div className="theme">
        <button className={theme === "light" ? "on" : ""} onClick={() => setTheme("light")} title="Светлая тема"><Sun size={20} /></button>
        <button className={theme === "dark" ? "on" : ""} onClick={() => setTheme("dark")} title="Тёмная тема"><Moon size={20} /></button>
      </div>
    </nav>
  );
}

const TITLES = { "/": "Линия", "/login": "Вход", "/register": "Регистрация", "/profile": "Профиль", "/my-bets": "Мои ставки", "/admin": "Админ-панель", "/help": "Как делать ставки" };

function TopBar() {
  const { user, logout } = useStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const onSearch = (v) => {
    if (pathname !== "/") return navigate(v ? `/?q=${encodeURIComponent(v)}` : "/");
    setParams((p) => { const n = new URLSearchParams(p); v ? n.set("q", v) : n.delete("q"); return n; }, { replace: true });
  };
  return (
    <div className="topbar">
      <div className="crumb">{TITLES[pathname]} <span>/</span></div>
      <label className="search">
        <Search size={18} />
        <input
          placeholder="Поиск"
          value={params.get("q") || ""}
          onChange={(e) => onSearch(e.target.value)}
        />
      </label>
      {user ? (
        <>
          <NavLink to="/profile" className="balance-pill">{user.balance.toFixed(2)} ₽</NavLink>
          <button className="btn btn--ghost" onClick={() => { logout(); navigate("/"); }}>Выйти</button>
        </>
      ) : (
        <>
          <Link to="/register" className="btn btn--outline">Регистрация</Link>
          <Link to="/login" className="btn">Вход</Link>
        </>
      )}
    </div>
  );
}

function RequireAuth({ children }) {
  const { user } = useStore();
  return user ? children : <Navigate to="/login" replace />;
}
function RequireAdmin({ children }) {
  const { user } = useStore();
  return user?.role === "admin" ? children : <Navigate to="/" replace />;
}

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("doidep4_theme") || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light")
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("doidep4_theme", theme);
  }, [theme]);

  return (
    <div className="app">
      <Rail theme={theme} setTheme={setTheme} />
      <div className="app__main">
        <TopBar />
        <main className="page">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
            <Route path="/my-bets" element={<RequireAuth><MyBets /></RequireAuth>} />
            <Route path="/help" element={<Help />} />
            <Route path="/admin" element={<RequireAdmin><Admin /></RequireAdmin>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <footer className="foot">DOIDEP — учебный проект. Ставки на виртуальные средства, реальных денег нет.</footer>
      </div>
    </div>
  );
}
