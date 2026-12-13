const React = require("react");
const {useSelector, useDispatch} = require("react-redux");
const {Link} = require("react-router-dom");
const actions = require("../actions/index.jsx");
const {formatDate} = require("./utils.jsx");

function PostsPage() {
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.posts);

    return (
        <section>
            <div className="d-flex justify-content-between align-items-center">
                <h2>Список постов ({posts.length})</h2>
                <Link className="btn btn-primary" to="/posts/add">Добавить пост</Link>
            </div>
            {posts.length === 0 && <p className="text-muted">Пока нет ни одного поста</p>}
            {posts.map((p) => (
                <div className="card mb-3" key={p.id}>
                    <div className="card-body">
                        <h5 className="card-title"><Link to={"/posts/" + p.id}>{p.title}</Link></h5>
                        <p className="card-text post_text">
                            {p.text.length > 150 ? p.text.slice(0, 150) + "…" : p.text}
                        </p>
                        <div className="d-flex justify-content-between align-items-center">
                            <small className="text-muted">{formatDate(p.date)}</small>
                            <div>
                                <Link className="btn btn-sm btn-outline-secondary me-2" to={"/posts/" + p.id}>Открыть</Link>
                                <button type="button" className="btn btn-sm btn-danger"
                                        onClick={() => dispatch(actions.deletePost(p.id))}>Удалить</button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}

module.exports = PostsPage;
