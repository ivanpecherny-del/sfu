import { useState } from "react";

const EMPTY = { name: "", price: "", qty: "" };

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = "Введите название";
  else if (v.name.trim().length < 2) e.name = "Минимум 2 символа";

  const price = Number(String(v.price).replace(",", "."));
  if (String(v.price).trim() === "") e.price = "Введите цену";
  else if (Number.isNaN(price)) e.price = "Цена должна быть числом";
  else if (price <= 0) e.price = "Цена должна быть больше 0";

  const qty = Number(v.qty);
  if (String(v.qty).trim() === "") e.qty = "Введите количество";
  else if (!Number.isInteger(qty)) e.qty = "Количество должно быть целым числом";
  else if (qty <= 0) e.qty = "Количество должно быть больше 0";
  return e;
}

const money = (n) =>
  n.toLocaleString("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function Task1() {
  const [items, setItems] = useState([
    { id: 1, name: "Хлеб", price: 45.5, qty: 2 },
    { id: 2, name: "Молоко", price: 89, qty: 3 },
  ]);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    setErrors(validate(next));
  }

  function handleBlur(e) {
    setTouched({ ...touched, [e.target.name]: true });
    setErrors(validate(values));
  }

  function resetForm() {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setEditingId(null);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, price: true, qty: true });
    if (Object.keys(errs).length) return;

    const item = {
      name: values.name.trim(),
      price: Number(String(values.price).replace(",", ".")),
      qty: Number(values.qty),
    };
    if (editingId === null) {
      setItems([...items, { id: Date.now(), ...item }]);
    } else {
      setItems(items.map((it) => (it.id === editingId ? { ...it, ...item } : it)));
    }
    resetForm();
  }

  function startEdit(item) {
    setEditingId(item.id);
    setValues({ name: item.name, price: String(item.price), qty: String(item.qty) });
    setErrors({});
    setTouched({});
  }

  function remove(id) {
    setItems(items.filter((it) => it.id !== id));
    if (editingId === id) resetForm();
  }

  const total = items.reduce((sum, it) => sum + it.price * it.qty, 0);
  const err = (f) => touched[f] && errors[f];

  return (
    <section className="card">
      <h2>Калькулятор продуктов</h2>

      <form className="grid-form" onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="name">Название</label>
          <input id="name" name="name" value={values.name}
            onChange={handleChange} onBlur={handleBlur}
            className={err("name") ? "invalid" : ""} autoComplete="off" />
          {err("name") && <span className="error">{errors.name}</span>}
        </div>
        <div className="field">
          <label htmlFor="price">Цена за единицу, ₽</label>
          <input id="price" name="price" inputMode="decimal" value={values.price}
            onChange={handleChange} onBlur={handleBlur}
            className={err("price") ? "invalid" : ""} autoComplete="off" />
          {err("price") && <span className="error">{errors.price}</span>}
        </div>
        <div className="field">
          <label htmlFor="qty">Количество</label>
          <input id="qty" name="qty" inputMode="numeric" value={values.qty}
            onChange={handleChange} onBlur={handleBlur}
            className={err("qty") ? "invalid" : ""} autoComplete="off" />
          {err("qty") && <span className="error">{errors.qty}</span>}
        </div>
        <div className="actions">
          <button type="submit" className="btn primary">
            {editingId === null ? "Добавить" : "Сохранить"}
          </button>
          {editingId !== null && (
            <button type="button" className="btn" onClick={resetForm}>Отмена</button>
          )}
        </div>
      </form>

      <table className="table">
        <thead>
          <tr>
            <th>Название</th><th>Цена, ₽</th><th>Кол-во</th><th>Стоимость, ₽</th><th></th>
          </tr>
        </thead>
        <tbody>
          {items.length === 0 && (
            <tr><td colSpan="5" className="empty">Список покупок пуст</td></tr>
          )}
          {items.map((it) => (
            <tr key={it.id}
              className={it.id === editingId ? "editing" : ""}
              onDoubleClick={() => startEdit(it)}
              title="Двойной клик — редактировать">
              <td>{it.name}</td>
              <td>{money(it.price)}</td>
              <td>{it.qty}</td>
              <td>{money(it.price * it.qty)}</td>
              <td className="row-actions">
                <button type="button" className="btn" onClick={() => startEdit(it)}>Редактировать</button>
                <button type="button" className="btn danger" onClick={() => remove(it.id)}>Удалить</button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3">Итого</td>
            <td colSpan="2"><strong>{money(total)} ₽</strong></td>
          </tr>
        </tfoot>
      </table>
    </section>
  );
}
