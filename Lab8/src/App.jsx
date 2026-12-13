import { NavLink, Routes, Route, Navigate } from "react-router-dom";
import Task1 from "./task1/Task1";
import AppComponent from "./task2/AppComponent";
import Task3 from "./task3/Task3";

export default function App() {
  return (
    <div className="layout">
      <header className="topbar">
        <h1>Практика 8</h1>
        <nav>
          <NavLink to="/task1">Задание 1: калькулятор</NavLink>
          <NavLink to="/task2">Задание 2: посты</NavLink>
          <NavLink to="/task3">Задание 3: посты (страницы)</NavLink>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/task1" replace />} />
          <Route path="/task1" element={<Task1 />} />
          <Route path="/task2" element={<AppComponent />} />
          <Route path="/task3/*" element={<Task3 />} />
          <Route path="*" element={<Navigate to="/task1" replace />} />
        </Routes>
      </main>
    </div>
  );
}
