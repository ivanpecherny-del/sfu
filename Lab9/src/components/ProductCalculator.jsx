const React = require("react");
const {useState} = React;
const {useSelector, useDispatch} = require("react-redux");
const actions = require("../actions/index.jsx");
const {money} = require("./utils.jsx");

const EMPTY = {name: "", price: "", quantity: ""};

function validate(v) {
    const e = {};
    if (!v.name.trim()) e.name = "Введите название";
    else if (v.name.trim().length < 2) e.name = "Минимум 2 символа";

    const price = Number(String(v.price).replace(",", "."));
    if (String(v.price).trim() === "") e.price = "Введите цену";
    else if (Number.isNaN(price)) e.price = "Цена должна быть числом";
    else if (price <= 0) e.price = "Цена должна быть больше 0";

    const qty = Number(v.quantity);
    if (String(v.quantity).trim() === "") e.quantity = "Введите количество";
    else if (!Number.isInteger(qty)) e.quantity = "Количество должно быть целым числом";
    else if (qty <= 0) e.quantity = "Количество должно быть больше 0";
    return e;
}

function ProductCalculator() {
    const dispatch = useDispatch();
    const products = useSelector((state) => state.products);
    const editingId = useSelector((state) => state.editingId);
    const lastIdProduct = useSelector((state) => state.lastIdProduct);

    // состояние полей формы — локальное, остальное хранится в Redux
    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const total = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
    const err = (f) => touched[f] && errors[f];

    function handleChange(e) {
        const next = {...values, [e.target.name]: e.target.value};
        setValues(next);
        setErrors(validate(next));
    }

    function handleBlur(e) {
        setTouched({...touched, [e.target.name]: true});
        setErrors(validate(values));
    }

    function resetForm() {
        setValues(EMPTY);
        setErrors({});
        setTouched({});
        dispatch(actions.stopEditProduct());
    }

    function handleSubmit(e) {
        e.preventDefault();
        const errs = validate(values);
        setErrors(errs);
        setTouched({name: true, price: true, quantity: true});
        if (Object.keys(errs).length) return;

        const name = values.name.trim();
        const price = Number(String(values.price).replace(",", "."));
        const quantity = Number(values.quantity);

        if (editingId === null) {
            dispatch(actions.addProduct(lastIdProduct + 1, name, price, quantity));
        } else {
            dispatch(actions.updateProduct(editingId, name, price, quantity));
        }
        setValues(EMPTY);
        setErrors({});
        setTouched({});
    }

    function startEdit(p) {
        dispatch(actions.startEditProduct(p.id));
        setValues({name: p.name, price: String(p.price), quantity: String(p.quantity)});
        setErrors({});
        setTouched({});
    }

    function remove(id) {
        dispatch(actions.deleteProduct(id));
        if (editingId === id) resetForm();
    }

    const field = (name, label, extra) => (
        <div className="col-md-4">
            <label className="form-label" htmlFor={name}>{label}</label>
            <input id={name} name={name} value={values[name]} autoComplete="off"
                   className={"form-control" + (err(name) ? " is-invalid" : "")}
                   onChange={handleChange} onBlur={handleBlur} {...extra}/>
            {err(name) && <div className="invalid-feedback">{errors[name]}</div>}
        </div>
    );

    return (
        <section>
            <h2>Калькулятор продуктов</h2>

            <form className="row g-3 mb-4" onSubmit={handleSubmit} noValidate>
                {field("name", "Название")}
                {field("price", "Цена за единицу, ₽", {inputMode: "decimal"})}
                {field("quantity", "Количество", {inputMode: "numeric"})}
                <div className="col-12">
                    <button type="submit" className="btn btn-primary me-2">
                        {editingId === null ? "Добавить" : "Сохранить"}
                    </button>
                    {editingId !== null &&
                        <button type="button" className="btn btn-secondary" onClick={resetForm}>Отмена</button>}
                </div>
            </form>

            <table className="table align-middle">
                <thead>
                <tr>
                    <th></th><th>Название</th><th>Цена, ₽</th><th>Кол-во</th><th>Стоимость, ₽</th><th></th>
                </tr>
                </thead>
                <tbody>
                {products.length === 0 &&
                    <tr><td colSpan="6" className="text-center text-muted">Список покупок пуст</td></tr>}
                {products.map((p) => (
                    <tr key={p.id}
                        className={p.id === editingId ? "row-editing" : ""}
                        onDoubleClick={() => startEdit(p)}
                        title="Двойной клик — редактировать">
                        <td>
                            <button type="button" title="В избранное"
                                    className={p.favorite ? "button_unfavorite" : "button_favorite"}
                                    onClick={() => dispatch(actions.toggleFavorite(p.id))}>
                                {p.favorite ? "★" : "☆"}
                            </button>
                        </td>
                        <td>{p.name}</td>
                        <td>{money(p.price)}</td>
                        <td>{p.quantity}</td>
                        <td>{money(p.price * p.quantity)}</td>
                        <td className="text-end">
                            <button type="button" className="btn btn-sm btn-outline-secondary me-2"
                                    onClick={() => startEdit(p)}>Редактировать</button>
                            <button type="button" className="button_trash" title="Удалить"
                                    onClick={() => remove(p.id)}>🗑</button>
                        </td>
                    </tr>
                ))}
                </tbody>
                <tfoot>
                <tr>
                    <td colSpan="4" className="fs-5">Итого</td>
                    <td colSpan="2" className="fs-5"><strong>{money(total)} ₽</strong></td>
                </tr>
                </tfoot>
            </table>
        </section>
    );
}

module.exports = ProductCalculator;
