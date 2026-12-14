export function formatDate(iso) {
  return new Date(iso).toLocaleString("ru-RU", {
    day: "2-digit", month: "2-digit", year: "numeric",
    hour: "2-digit", minute: "2-digit",
  });
}

export default function PostList({ posts, onDelete }) {
  return (
    <section className="stack">
      <h2>Посты ({posts.length})</h2>
      {posts.length === 0 && <p className="empty">Пока нет ни одного поста</p>}
      {posts.map((p) => (
        <article className="card post" key={p.id}>
          <h3>{p.title}</h3>
          <p className="post-text">{p.text}</p>
          <div className="post-footer">
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <button type="button" className="btn danger" onClick={() => onDelete(p.id)}>Удалить</button>
          </div>
        </article>
      ))}
    </section>
  );
}
