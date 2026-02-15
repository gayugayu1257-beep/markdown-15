import { useState } from "react";
import ReactMarkdown from "react-markdown";
import "../styles/editor.css";
import "../styles/mark.css";

export default function MarkdownEditor({ onSave }) {
  const [markdown, setMarkdown] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("publish"); // publish | draft

  const insertSyntax = (syntax, wrap = false) => {
    const textarea = document.getElementById("md-editor");
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;

    const selected = markdown.slice(start, end);

    const newText = wrap
      ? markdown.slice(0, start) +
        syntax +
        selected +
        syntax +
        markdown.slice(end)
      : markdown.slice(0, start) +
        syntax +
        markdown.slice(start);

    setMarkdown(newText);
  };

  const handleSave = () => {
    if (!title || !category || !markdown) {
      alert("Fill all fields 😅");
      return;
    }

    const newPost = {
      id: Date.now(),
      title,
      category,
      slug: title.toLowerCase().replace(/\s+/g, "-"),
      content: markdown,
      date: new Date().toDateString(),
      status, // publish / draft
    };

    onSave(newPost);

    setTitle("");
    setCategory("");
    setMarkdown("");
    setStatus("publish");
  };

  return (
    <div className="editor-wrapper">
      {/* LEFT */}
      <div className="editor-input">
        <h2>✍ Write Blog</h2>

        <input
          type="text"
          placeholder="Blog Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />

        {/* TOOLBAR */}
        <div className="toolbar">
          <button onClick={() => insertSyntax("# ")}>H1</button>
          <button onClick={() => insertSyntax("**", true)}>Bold</button>
          <button onClick={() => insertSyntax("`", true)}>Code</button>
          <button onClick={() => insertSyntax("> ")}>Quote</button>
          <button onClick={() => insertSyntax("- ")}>List</button>
        </div>

        <textarea
          id="md-editor"
          placeholder="Write markdown here..."
          value={markdown}
          onChange={(e) => setMarkdown(e.target.value)}
        />

        {/* STATUS */}
        <div className="status-toggle">
          <span>Status:</span>

          <button
            className={status === "publish" ? "active" : ""}
            onClick={() => setStatus("publish")}
          >
            Publish
          </button>

          <button
            className={status === "draft" ? "active" : ""}
            onClick={() => setStatus("draft")}
          >
            Draft
          </button>
        </div>

        <button className="save-btn" onClick={handleSave}>
          Save Post
        </button>
      </div>

      {/* RIGHT */}
      <div className="editor-preview">
        <h2>👀 Preview</h2>
        <ReactMarkdown>{markdown}</ReactMarkdown>
      </div>
    </div>
  );
}
