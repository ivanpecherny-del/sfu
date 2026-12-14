const React = require("react");
const {useSelector, useDispatch} = require("react-redux");
const actions = require("../actions/index.jsx");
const {formatDate} = require("./utils.jsx");

function PostList() {
    const dispatch = useDispatch();
    const posts = useSelector((state) => state.posts);

    return (
        <section className="blog_posts">
            <h2>Посты ({posts.length})</h2>
            {posts.length === 0 && <p className="text-muted">Пока нет ни одного поста</p>}
            {posts.map((p) => (
                <div className="card mb-3" key={p.id}>
                    <div className="card-body">
                        <h5 className="card-title">{p.title}</h5>
                        <p className="card-text post_text">{p.text}</p>
                        <div className="d-flex justify-content-between align-items-center">
                            <small className="text-muted">{formatDate(p.date)}</small>
                            <button type="button" className="btn btn-sm btn-danger"
                                    onClick={() => dispatch(actions.deletePost(p.id))}>Удалить</button>
                        </div>
                    </div>
                </div>
            ))}
        </section>
    );
}

module.exports = PostList;
