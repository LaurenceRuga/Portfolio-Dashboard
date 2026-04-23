import "./style.css";

type LinkCard = {
  title: string;
  description: string;
  href: string;
  tag: string;
};

const memberPortfolios: LinkCard[] = [
  {
    title: "Gatdula",
    description: "UI/UX Designer",
    href: "https://my-portfolio-lemon-kappa-46.vercel.app/",
    tag: "UI/UX Designer",
  },
  {
    title: "Ruga",
    description: "Developer",
    href: "https://portfolio-19cz.vercel.app/",
    tag: "Developer",
  },
  {
    title: "Evangelista",
    description: "Documentation",
    href: "https://evangelistaportfolio.vercel.app/",
    tag: "Documentation",
  },
];

const weddingEnvelope = {
  href: "https://wedding-rsvp-82ff.vercel.app/",
};

function CardGrid({ cards, mode }: { cards: LinkCard[]; mode: "portfolio" | "wedding" }) {
  return (
    <div className={`grid ${mode}`}>
      {cards.map((card) => (
        <a
          className="card"
          href={card.href}
          key={card.title}
          target="_blank"
          rel="noreferrer"
        >
          <div className="card-top">
            <span className="tag">{card.tag}</span>
            <span className="open-link">
              Open
              <span aria-hidden="true">→</span>
            </span>
          </div>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </a>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <main className="dashboard">
      <header className="hero">
        <p className="kicker">Members Showcase</p>
        <h1>Our Members Dashboard</h1>
        <p>
          Explore each portfolio, then open the wedding envelopes below for the
          complete event websites.
        </p>
        <div className="hero-stats">
          <div>
            <strong>3</strong>
            <span>Portfolio Sites</span>
          </div>
          <div>
            <strong>1</strong>
            <span>Wedding Envelope</span>
          </div>
        </div>
      </header>

      <section className="section">
        <div className="section-head">
          <h2>Members Portfolio</h2>
          <span className="section-chip">Professional Work</span>
        </div>
        <CardGrid cards={memberPortfolios} mode="portfolio" />
      </section>

      <div className="featured-divider" aria-hidden="true">
        <span>Our Featured Project</span>
      </div>

      <section className="section">
        <a
          className="envelope-link"
          href={weddingEnvelope.href}
          target="_blank"
          rel="noreferrer"
          aria-label="Open wedding envelope website"
        >
          <div className="envelope">
            <div className="envelope-flap">
              <div className="envelope-crease" />
            </div>
            <div className="envelope-body">
              <div className="envelope-left-fold" />
              <div className="envelope-right-fold" />
              <div className="envelope-seal" />
            </div>
          </div>
          <p className="envelope-heading">Open our Wedding RSVP</p>
        </a>
      </section>
    </main>
  );
}
