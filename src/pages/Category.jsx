import { useParams } from "react-router-dom";
import posts from "../data/posts";
import BlogCard from "../components/BlogCard";

export default function Category() {
  const { name } = useParams();

  const filtered = posts.filter(
    (post) => post.category.toLowerCase() === name.toLowerCase()
  );

  return (
    <div>
     <h2 className="category-title">Category: {name}</h2>


      <div className="blog-grid">
        {filtered.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
