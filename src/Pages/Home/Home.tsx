import { useMemo, useState } from "react";
import type { FormEvent } from "react";
import { Link } from "react-router-dom";
import { dondonAdventure } from "../../data/adventures";
import { motorcycles, rentalFaqs, rentalSteps, trustItems } from "../../data/rentals";
import "./Home.scss";

const Home = () => {
  const [requestPrepared, setRequestPrepared] = useState(false);

  const today = useMemo(() => new Date().toISOString().split("T")[0], []);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setRequestPrepared(true);
  };

  return (
    <main className="home">
      <section className="home__hero" aria-labelledby="home-title">
        <div className="home__hero-media" aria-hidden="true" />
        <div className="home__hero-content">
          <p className="home__eyebrow">Ana&apos;s Adventures motorcycle rentals</p>
          <h1 id="home-title">Pick the bike for your Moalboal ride.</h1>
          <p className="home__hero-text">
            Compare scooter rentals with clear day rates for coastal roads, town
            errands, and Cebu day trips.
          </p>
          <div className="home__hero-actions">
            <a className="home__button" href="#fleet">
              Browse bikes
            </a>
            <a className="home__button home__button--ghost" href="#booking">
              Request booking
            </a>
          </div>
        </div>
      </section>

      <section className="home__section home__fleet" id="fleet" aria-labelledby="fleet-title">
        <div className="home__section-heading">
          <p className="home__eyebrow">Fleet</p>
          <h2 id="fleet-title">Motorcycles ready to rent</h2>
          <p>Scan the fleet by category, price, and availability before sending a booking request.</p>
        </div>
        <div className="home__bike-grid">
          {motorcycles.map((motorcycle) => (
            <article className="home__bike-card" key={motorcycle.id}>
              <div className="home__bike-image">
                <img src={motorcycle.image} alt="" />
              </div>
              <div className="home__bike-body">
                <div className="home__bike-topline">
                  <span>{motorcycle.type}</span>
                  <span className="home__availability">{motorcycle.availability}</span>
                </div>
                <h3>{motorcycle.name}</h3>
                <p className="home__price">
                  {motorcycle.price} <span>{motorcycle.period}</span>
                </p>
                <dl className="home__specs">
                  <div>
                    <dt>Transmission</dt>
                    <dd>{motorcycle.transmission}</dd>
                  </div>
                  <div>
                    <dt>Seats</dt>
                    <dd>{motorcycle.seats}</dd>
                  </div>
                  <div>
                    <dt>Included</dt>
                    <dd>{motorcycle.included.join(", ")}</dd>
                  </div>
                  <div>
                    <dt>Required</dt>
                    <dd>{motorcycle.requirements.join(", ")}</dd>
                  </div>
                </dl>
                <a className="home__bike-action" href="#booking">
                  Request this bike
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="home__section home__process" aria-labelledby="process-title">
        <div className="home__section-heading">
          <p className="home__eyebrow">How it works</p>
          <h2 id="process-title">A simple rental process</h2>
        </div>
        <div className="home__process-grid">
          {rentalSteps.map((step) => (
            <article className="home__process-card" key={step.title}>
              <p>{step.eyebrow}</p>
              <h3>{step.title}</h3>
              <span>{step.text}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="home__trust" aria-labelledby="trust-title">
        <div className="home__trust-heading">
          <p className="home__eyebrow">Trust and safety</p>
          <h2 id="trust-title">Built for confident rentals</h2>
        </div>
        <div className="home__trust-grid">
          {trustItems.map((item) => (
            <article className="home__trust-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="home__section home__adventure" aria-labelledby="adventure-title">
        <div className="home__adventure-copy">
          <p className="home__eyebrow">Secondary adventure</p>
          <h2 id="adventure-title">{dondonAdventure.name}</h2>
          <p>{dondonAdventure.summary}</p>
        </div>
        <Link className="home__button home__button--dark" to="/the-dondon-adventure">
          View snorkeling tour
        </Link>
      </section>

      <section className="home__section home__faq" aria-labelledby="faq-title">
        <div className="home__section-heading">
          <p className="home__eyebrow">Questions</p>
          <h2 id="faq-title">Rental FAQ</h2>
        </div>
        <div className="home__faq-list">
          {rentalFaqs.map((faq) => (
            <details className="home__faq-item" key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="home__section home__booking" id="booking" aria-labelledby="booking-title">
        <div className="home__booking-intro">
          <p className="home__eyebrow">Book your ride</p>
          <h2 id="booking-title">Request availability</h2>
          <p>
            Share your dates and preferred bike. Contact details are coming soon,
            so this form prepares the request details without sending them.
          </p>
        </div>

        <form className="home__form" onSubmit={handleSubmit}>
          <label>
            Name
            <input name="name" type="text" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Phone (optional)
            <input name="phone" type="tel" />
          </label>
          <label>
            Motorcycle
            <select name="motorcycle" defaultValue="" required>
              <option value="" disabled>
                Select a motorcycle
              </option>
              {motorcycles.map((motorcycle) => (
                <option value={motorcycle.name} key={motorcycle.id}>
                  {motorcycle.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Start date
            <input name="start-date" type="date" min={today} required />
          </label>
          <label>
            End date
            <input name="end-date" type="date" min={today} required />
          </label>
          <label className="home__form-message">
            Message (optional)
            <textarea name="message" rows={5} />
          </label>
          <button className="home__button" type="submit">
            Prepare request
          </button>
          {requestPrepared && (
            <p className="home__form-note" role="status">
              Request details prepared. Add a live contact destination when the rental number is confirmed.
            </p>
          )}
        </form>
      </section>
    </main>
  );
};

export default Home;
