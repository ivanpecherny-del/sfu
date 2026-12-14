import { useState } from "react";
import PostForm from "./PostForm";
import PostList from "./PostList";

export default function AppComponent() {
  const [posts, setPosts] = useState([
    { id: 1, title: "Первый пост", text: "Добро пожаловать в блог!", date: new Date().toISOString() },
  ]);

  function addPost(title, text) {
    setPosts((prev) => [
      { id: Date.now(), title, text, date: new Date().toISOString() },
      ...prev,
    ]);
  }

  function deletePost(id) {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="stack">
      <PostForm onAdd={addPost} />
      <PostList posts={posts} onDelete={deletePost} />
    </div>
  );
}
