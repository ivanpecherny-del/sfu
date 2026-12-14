const React = require("react");
const {useSelector, useDispatch} = require("react-redux");
const {Link} = require("react-router-dom");
const {push} = require("connected-react-router");
const actions = require("../actions/index.jsx");
const {formatDate} = require("./utils.jsx");

function PostPage(props) {
    const dispatch = useDispatch();
    const id = Number(props.match.params.id);
    const post = useSelector((state) => state.posts.find((p) => p.id === id));

    if (!post) {
        return (
            <div>
                <h2>Пост не найден</h2>
                <Link className="btn btn-secondary" to="/posts">← К списку постов</Link>
            </div>
        );
    }

    return (
        <article>
            <h2>{post.title}</h2>
            <p className="post_text">{post.text}</p>
            <p className="text-muted">Опубликовано: {formatDate(post.date)}</p>
            <Link className="btn btn-secondary me-2" to="/posts">← К списку постов</Link>
            <button type="button" className="btn btn-danger"
                    onClick={() => { dispatch(actions.deletePost(post.id)); dispatch(push("/posts")); }}>
                Удалить
            </button>
        </article>
    );
}

module.exports = PostPage;
