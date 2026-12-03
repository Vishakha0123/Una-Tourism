import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-content">
        <span className="eyebrow">Himachal Pradesh, India</span>
        <h1>Una, <em>the Gateway to Dev Bhoomi</em></h1>
        <p>Temples, lakes and hill-country calm on the Punjab–Himachal border.</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#places">Explore places</a>
          <a className="btn btn-ghost" href="#plan">Plan your trip</a>
        </div>
      </div>
      <a className="scroll-cue" href="#about" aria-label="Scroll down"><span /></a>
    </section>
  );
}