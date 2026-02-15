import { useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import posts from "../data/posts";
import "../styles/blog.css";

export default function Blog() {
  const { slug } = useParams();

  const post = posts.find((p) => p.slug === slug);

  if (!post) return <p>Post not found da 😅</p>;

  return (
    <div className="single-blog">
      <h1>{post.title}</h1>
      <span>{post.category}</span>

      <ReactMarkdown>{post.content}</ReactMarkdown>
    </div>
  );
}
