import { useState } from "react";
import posts from "../data/posts";
import BlogCard from "../components/BlogCard";
import "../styles/blog.css";

export default function Home() {
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(posts.map((p) => p.category))];

  const filtered =
    category === "All"
      ? posts
      : posts.filter((p) => p.category === category);

  return (
    <div className="container">
      <h1 className="page-title">Latest Blogs</h1>

      <div className="categories">
        {categories.map((c) => (
          <button
            key={c}
            className={category === c ? "active" : ""}
            onClick={() => setCategory(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid">
        {filtered.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
        