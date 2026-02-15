import { Link } from "react-router-dom";
import "../styles/blog.css";

export default function BlogCard({ post }) {
  const preview = post.content
    .replace(/[#*_`>-]/g, "") // remove markdown symbols
    .slice(0, 130);

  return (
    <div className="blog-card">
      <h3>{post.title}</h3>

      <span className="category">{post.category}</span>

      <p className="excerpt">{preview}...</p>

      <Link to={`/blog/${post.slug}`}>Read More →</Link>
    </div>
  );
}
