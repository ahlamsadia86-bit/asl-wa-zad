import { useState } from "react";
import CatalogueExplorer from "../components/CatalogueExplorer.jsx";
import BasketOptimizer from "../components/BasketOptimizer.jsx";
import HeroIllustration from "../components/HeroIllustration.jsx";
import Icon from "../components/ui/Icon.jsx";
const shoppingSteps = [
  {
    number: "01", icon: "store", title: "Discover",
    description: "Find regional businesses and explore their products.",
  },
  {
    number: "02", icon: "wallet", title: "Set your budget",
    description: "Explore individual products within your spending preferences.",
  },
  {
    number: "03", icon: "basket", title: "Build your basket",
    description: "Choose what you need and find a suitable shopping plan.",
  },
  {
    number: "04", icon: "evidence", title: "Check and purchase",
    description: "Review purchasing conditions and visit the original seller.",
  },
];

export default function Home() {
  const [optimizerMode, setOptimizerMode] = useState("authentic");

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
              continue supporting them long after your visit. Save or share a business link to reconnect later.
            </p>

            <div className="hero-actions">
              <a href="#catalogue" className="button primary button-with-icon">
                <Icon name="store" size={21} />
                Discover local products
              </a>

              <a
                href="#optimizer"
                onClick={() => setOptimizerMode("authentic")}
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

      <section className="section shopping-guide" aria-labelledby="shopping-guide-title">
        <div className="container">
          <span className="eyebrow">YOUR SHOPPING JOURNEY</span>
          <h2 id="shopping-guide-title" className="section-title">How Asl wa Zad works</h2>
          <p className="shopping-guide-intro">Your journey to smarter local shopping.</p>

          <div className="feature-grid shopping-guide-grid">
            {shoppingSteps.map((step) => (
              <article className="feature-card shopping-step" key={step.number}>
                <span className="shopping-step-icon"><Icon name={step.icon} size={26} /></span>
                <span className="feature-number shopping-step-number">STEP {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>

          <aside className="shopping-guide-simulation" aria-labelledby="guide-simulation-title">
            <div>
              <h3 id="guide-simulation-title">Curious about supporting local producers?</h3>
              <p>Explore our illustrative shopping scenario to see how your budget can influence local-support options.</p>
              <small>Uses fictional demonstration data.</small>
            </div>
            <a href="#optimizer" className="button primary button-with-icon"
              onClick={() => setOptimizerMode("simulation")}>
              <Icon name="heart" size={20} /> Explore local-support simulation
            </a>
          </aside>
        </div>
      </section>

      <section id="catalogue" className="section">
        <div className="container">
          <span className="eyebrow">DISCOVER</span>

          <h2 className="section-title">Explore products</h2>

          <CatalogueExplorer onOpenBasket={() => setOptimizerMode("authentic")} />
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

          <BasketOptimizer mode={optimizerMode} onModeChange={setOptimizerMode} />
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
            Our aim is to support informed purchasing decisions without overstating community impact.
          </p>
          <p><strong>Independent student hackathon project.</strong> Asl wa Zad is not affiliated with or endorsed by listed businesses unless explicitly stated. Recorded information may change. Confirm prices, stock, delivery and final purchasing conditions directly with the seller.</p>
        </div>
      </section>
    </>
  );
}
