import { dondonAdventure } from "../../data/adventures";
import "./TheDondonAdventure.scss";

const TheDondonAdventure = () => {
  return (
    <main className="dondon">
      <section className="dondon__hero" aria-labelledby="dondon-title">
        <div className="dondon__hero-content">
          <p className="dondon__eyebrow">Snorkeling tour</p>
          <h1 id="dondon-title">{dondonAdventure.name}</h1>
          <p>{dondonAdventure.summary}</p>
          <div className="dondon__actions">
            <a className="dondon__button" href={dondonAdventure.whatsappUrl}>
              Book on WhatsApp
            </a>
            <span>{dondonAdventure.phoneDisplay}</span>
          </div>
        </div>
        <div className="dondon__route" aria-label="Tour stops">
          {dondonAdventure.highlights.map((highlight, index) => (
            <article className="dondon__route-stop" key={highlight.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h2>{highlight.title}</h2>
            </article>
          ))}
        </div>
      </section>

      <section className="dondon__section" aria-labelledby="dondon-highlights">
        <div className="dondon__section-heading">
          <p className="dondon__eyebrow">In the water</p>
          <h2 id="dondon-highlights">Tour highlights</h2>
        </div>
        <div className="dondon__card-grid">
          {dondonAdventure.highlights.map((highlight) => (
            <article className="dondon__card" key={highlight.title}>
              <h3>{highlight.title}</h3>
              <p>{highlight.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="dondon__section dondon__section--light" aria-labelledby="included-title">
        <div className="dondon__section-heading">
          <p className="dondon__eyebrow">Included</p>
          <h2 id="included-title">Snorkel gear provided</h2>
        </div>
        <ul className="dondon__included-list">
          {dondonAdventure.inclusions.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="dondon__section" aria-labelledby="rentals-title">
        <div className="dondon__section-heading">
          <p className="dondon__eyebrow">Optional add-ons</p>
          <h2 id="rentals-title">Rentals available on request</h2>
        </div>
        <div className="dondon__rental-grid">
          {dondonAdventure.rentals.map((rental) => (
            <article className="dondon__rental" key={rental.title}>
              <h3>{rental.title}</h3>
              <p>{rental.text}</p>
              <ul>
                {rental.options.map((option) => (
                  <li key={option}>{option}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="dondon__cta" aria-label="Book The Dondon Adventure">
        <div>
          <p className="dondon__eyebrow">Book direct</p>
          <h2>Ask for tour availability and optional rental rates.</h2>
        </div>
        <a className="dondon__button" href={dondonAdventure.whatsappUrl}>
          Message on WhatsApp
        </a>
      </section>
    </main>
  );
};

export default TheDondonAdventure;
