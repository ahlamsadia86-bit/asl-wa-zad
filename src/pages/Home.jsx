const features = [
  {
    number: "01",
    title: "Know the origin",
    description:
      "Understand where products come from and what evidence supports their origin.",
  },
  {
    number: "02",
    title: "Stay within budget",
    description:
      "Compare purchasing options while considering prices, delivery and your spending limits.",
  },
  {
    number: "03",
    title: "Support local producers",
    description:
      "Discover purchasing opportunities involving independent Al Dhafra food producers.",
  },
];

export default function Home() {
  return (
    <>
      <section id="home" className="hero">
        <div className="container hero-inner">
          <div className="hero-content">
            <span className="eyebrow">ROOTED IN AL DHAFRA · UAE</span>

            <h1>
              Know the origin.
              <br />
              <span>Support the community.</span>
            </h1>

            <p>
              Discover local food producers, understand product origins and make
              informed purchasing decisions within your budget.
            </p>

            <div className="hero-actions">
              <a href="#optimizer" className="button primary">
                Optimize my basket
              </a>

              <a href="#catalogue" className="button secondary">
                Explore products
              </a>
            </div>

            <small className="development-note">
              Hackathon prototype — purchasing recommendations are under
              development.
            </small>
          </div>

          <div className="hero-panel">
            <span className="eyebrow">OUR PURPOSE</span>

            <p className="arabic-display" lang="ar" dir="rtl">
              أصل وزاد
            </p>

            <h2>From visitors to opportunity.</h2>

            <p>
              Turning seasonal interest in Liwa into year-round opportunities
              for local food producers across Al Dhafra.
            </p>

            <div className="panel-divider" />

            <p className="panel-note">Origin · Affordability · Community</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="eyebrow">OUR APPROACH</span>
          <h2 className="section-title">Shop smarter. Support local.</h2>

          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.number}>
                <span className="feature-number">{feature.number}</span>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="catalogue" className="section">
        <div className="container">
          <span className="eyebrow">DISCOVER</span>
          <h2 className="section-title">Explore products</h2>

          <div className="placeholder">
            <h3>Evidence-aware product catalogue</h3>
            <p>
              Product listings, provenance details and seller purchasing
              channels are being integrated.
            </p>
          </div>
        </div>
      </section>

      <section id="optimizer" className="section">
        <div className="container">
          <span className="eyebrow">OUR CORE INNOVATION</span>
          <h2 className="section-title">Local Basket Optimizer</h2>

          <div className="placeholder">
            <h3>Compare purchasing plans</h3>
            <p>
              Our working optimization engine will compare the least-cost basket
              against the basket that maximizes eligible local purchasing.
            </p>
            <p>Browser integration is in development.</p>
          </div>
        </div>
      </section>

      <section id="evidence" className="section">
        <div className="container evidence-panel">
          <span className="eyebrow">TRANSPARENCY FIRST</span>
          <h2>Evidence before assumptions.</h2>

          <p>
            We distinguish documented product information from unconfirmed
            origin, availability, delivery conditions and producer eligibility.
          </p>

          <p>
            Our aim is to support informed purchasing decisions without
            overstating community impact.
          </p>
        </div>
      </section>
    </>
  );
}
