const React = require("react");
const {useState} = React;
const {useSelector, useDispatch} = require("react-redux");
const actions = require("../actions/index.jsx");

function PostForm() {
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
        setTitle("");
        setText("");
        setError("");
    }

    return (
        <form className="mb-4" onSubmit={handleSubmit} noValidate>
            <h2>Новый пост</h2>
            <div className="mb-3">
                <label className="form-label" htmlFor="post-title">Название</label>
                <input id="post-title" className="form-control" autoComplete="off"
                       value={title} onChange={(e) => setTitle(e.target.value)}/>
            </div>
            <div className="mb-3">
                <label className="form-label" htmlFor="post-text">Текст</label>
                <textarea id="post-text" className="form-control" rows="4"
                          value={text} onChange={(e) => setText(e.target.value)}/>
            </div>
            {error && <div className="text-danger mb-2">{error}</div>}
            <button type="submit" className="btn btn-primary">Опубликовать</button>
        </form>
    );
}

module.exports = PostForm;
