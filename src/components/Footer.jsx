import "../styles/footer.css";


export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/* Brand */}
        <div className="footer-brand">
          <h2>MD Blog</h2>
          <p>Sharing knowledge through blogs & markdown.</p>
        </div>

        {/* Links */}
        <div className="footer-links">
          <a href="/">Home</a>
          <a href="/editor">Write</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

        {/* Social */}
        <div className="footer-social">
          <a href="#">🌐</a>
          <a href="#">🐦</a>
          <a href="#">💼</a>
          <a href="#">📸</a>
        </div>

      </div>

      <p className="copyright">
        © {new Date().getFullYear()} MyBlog. All rights reserved.
      </p>
    </footer>
  );
}
