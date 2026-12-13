import { useState } from "react";

export default function PostForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !text.trim()) {
      setError("Заполните название и текст поста");
      return;
    }
    onAdd(title.trim(), text.trim());
    setTitle("");
    setText("");
    setError("");
  }

  return (
    <form className="card stack" onSubmit={handleSubmit} noValidate>
      <h2>Новый пост</h2>
      <div className="field">
        <label htmlFor="p-title">Название</label>
        <input id="p-title" value={title} onChange={(e) => setTitle(e.target.value)} autoComplete="off" />
      </div>
      <div className="field">
        <label htmlFor="p-text">Текст</label>
        <textarea id="p-text" rows="4" value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      {error && <span className="error">{error}</span>}
      <div><button type="submit" className="btn primary">Опубликовать</button></div>
    </form>
  );
}
