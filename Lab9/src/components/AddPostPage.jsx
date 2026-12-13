const React = require("react");
const {useState} = React;
const {useSelector, useDispatch} = require("react-redux");
const {Link} = require("react-router-dom");
const {push} = require("connected-react-router");
const actions = require("../actions/index.jsx");

function AddPostPage() {
    const dispatch = useDispatch();
    const lastIdPost = useSelector((state) => state.lastIdPost);
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [error, setError] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if (!title.trim() || !text.trim()) {
            setError("Заполните название и текст поста");
            return;
        }
        dispatch(actions.addPost(lastIdPost + 1, title.trim(), text.trim()));
        dispatch(push("/posts")); // переход средствами connected-react-router
    }

    return (
        <form onSubmit={handleSubmit} noValidate>
            <h2>Добавление поста</h2>
            <div className="mb-3">
                <label className="form-label" htmlFor="add-title">Название</label>
                <input id="add-title" className="form-control" autoComplete="off"
                       value={title} onChange={(e) => setTitle(e.target.value)}/>
            </div>
            <div className="mb-3">
                <label className="form-label" htmlFor="add-text">Текст</label>
                <textarea id="add-text" className="form-control" rows="5"
                          value={text} onChange={(e) => setText(e.target.value)}/>
            </div>
            {error && <div className="text-danger mb-2">{error}</div>}
            <button type="submit" className="btn btn-primary me-2">Опубликовать</button>
            <Link className="btn btn-secondary" to="/posts">Отмена</Link>
        </form>
    );
}

module.exports = AddPostPage;
