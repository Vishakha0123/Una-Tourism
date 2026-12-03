import "./About.css";

const facts = ["Gateway to Dev Bhoomi", "Swan River", "Chintpurni Shakti Peeth", "Pong Dam nearby"];

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="about-grid">
        <div className="about-photo reveal">
          <img src="/images/Una.jpg" alt="Temple on the water near Una, Himachal Pradesh" loading="lazy" />
        </div>
        <div className="about-text reveal">
          <span className="eyebrow">About</span>
          <h2>Where the plains meet the <em>hills</em></h2>
          <p>
            Una, known as the Gateway to Dev Bhoomi, is a beautiful city on the Punjab–Himachal border. Nestled along the Swan River, it offers a unique blend of plains and surrounding hills, rich spiritual heritage and vibrant Himachali culture.
          </p>
          <p>
            Home to the famous Chintpurni Shakti Peeth and close to scenic spots like Pong Dam, Una is an ideal destination for pilgrims, nature lovers and peaceful travelers alike.
          </p>
          <div className="chips">{facts.map((f) => <span className="chip" key={f}>{f}</span>)}</div>
        </div>
      </div>
    </section>
  );
}