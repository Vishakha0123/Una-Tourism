import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <img src="/images/logo.jpg" alt="" />
          <span>Una Tourism</span>
        </div>
        <nav aria-label="Footer">
          <a href="#about">About</a>
          <a href="#places">Places</a>
          <a href="#culture">Culture</a>
          <a href="#stay">Stay</a>
          <a href="#plan">Plan</a>
        </nav>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} Explore Una Tourism · Una, Himachal Pradesh</p>
    </footer>
  );
}