import { useState } from "react";
import MarkdownEditor from "../components/MarkdownEditor";
import postsData from "../data/posts";

export default function Editor() {
  const [posts, setPosts] = useState(postsData);

  const handleSave = (newPost) => {
    setPosts([newPost, ...posts]);
    console.log("Saved:", newPost);
  };

  return <MarkdownEditor onSave={handleSave} />;
}
