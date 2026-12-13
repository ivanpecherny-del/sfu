import { useState } from "react";
import { Routes, Route, NavLink, Link, useNavigate, useParams } from "react-router-dom";
import { formatDate } from "../task2/PostList";

function PostsPage({ posts, onDelete }) {
  return (
    <section className="stack">
      <h2>Список постов ({posts.length})</h2>
      {posts.length === 0 && <p className="empty">Пока нет ни одного поста</p>}
      {posts.map((p) => (
        <article className="card post" key={p.id}>
          <h3><Link to={`post/${p.id}`}>{p.title}</Link></h3>
          <p className="post-text preview">{p.text}</p>
          <div className="post-footer">
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <div className="row-actions">
              <Link className="btn" to={`post/${p.id}`}>Открыть</Link>
              <button type="button" className="btn danger" onClick={() => onDelete(p.id)}>Удалить</button>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

function AddPostPage({ onAdd }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError("Заполните название и текст поста");
      return;
    }
    onAdd(title.trim(), text.trim());
    navigate("/task3");
  }

  return (
    <form className="card stack" onSubmit={handleSubmit} noValidate>
      <h2>Добавление поста</h2>
      <div className="field">
        <label htmlFor="a-title">Название</label>
        <input id="a-title" value={title} onChange={(e) => setTitle(e.target.value)} autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="a-text">Текст</label>
        <textarea id="a-text" rows="5" value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      {error && <span className="error">{error}</span>}
      <div className="row-actions">
        <button type="submit" className="btn primary">Опубликовать</button>
        <Link className="btn" to="/task3">Отмена</Link>
      </div>
    </form>
  );
}

function PostPage({ posts, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => String(p.id) === id);

  if (!post) {
    return (
      <div className="card stack">
        <h2>Пост не найден</h2>
        <Link className="btn" to="/task3">← К списку постов</Link>
      </div>
    );
  }

  return (
    <article className="card stack">
      <h2>{post.title}</h2>
      <p className="post-text">{post.text}</p>
      <time dateTime={post.date}>Опубликовано: {formatDate(post.date)}</time>
      <div className="row-actions">
        <Link className="btn" to="/task3">← К списку постов</Link>
        <button type="button" className="btn danger"
          onClick={() => { onDelete(post.id); navigate("/task3"); }}>
          Удалить
        </button>
      </div>
    </article>
  );
}

export default function Task3() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Первый пост", text: "Добро пожаловать в блог!", date: new Date().toISOString() },
  ]);

  const addPost = (title, text) =>
    setPosts((prev) => [{ id: Date.now(), title, text, date: new Date().toISOString() }, ...prev]);
  const deletePost = (id) => setPosts((prev) => prev.filter((p) => p.id !== id));

  return (
    <div className="stack">
      <nav className="subnav">
        <NavLink to="/task3" end>Все посты</NavLink>
        <NavLink to="/task3/add">Добавить пост</NavLink>
      </nav>
      <Routes>
        <Route index element={<PostsPage posts={posts} onDelete={deletePost} />} />
        <Route path="add" element={<AddPostPage onAdd={addPost} />} />
        <Route path="post/:id" element={<PostPage posts={posts} onDelete={deletePost} />} />
      </Routes>
    </div>
  );
}
