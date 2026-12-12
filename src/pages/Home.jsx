import CatalogueExplorer from "../components/CatalogueExplorer.jsx";
import BasketOptimizer from "../components/BasketOptimizer.jsx";
import HeroIllustration from "../components/HeroIllustration.jsx";
import Icon from "../components/ui/Icon.jsx";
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
      <section id="home" className="discovery-hero">
        <div className="container discovery-hero-grid">
          <div className="discovery-hero-copy">
            <span className="eyebrow">ROOTED IN AL DHAFRA · UAE</span>

            <h1>
              Bring a little of
              <br />
              <span>Al Dhafra home.</span>
            </h1>

            <p>
              Discover regional food businesses, explore their products and
              continue supporting them long after your visit.
            </p>

            <div className="hero-actions">
              <a href="#catalogue" className="button primary button-with-icon">
                <Icon name="store" size={21} />
                Discover local products
              </a>

              <a
                href="#optimizer"
                className="button secondary button-with-icon"
              >
                <Icon name="wallet" size={21} />
                Build my shopping basket
              </a>
            </div>
          </div>

          <HeroIllustration />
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

          <CatalogueExplorer />
        </div>
      </section>

      <section id="optimizer" className="section">
        <div className="container">
          <span className="eyebrow">SMART SHOPPING</span>

          <h2 className="section-title budget-heading">
            <Icon name="basket" size={28} />
            Build my shopping basket
          </h2>

          <p>
            Tell us what you would like to buy and your total budget. We will
            help you find a suitable combination of regional products.
          </p>

          <BasketOptimizer />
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
