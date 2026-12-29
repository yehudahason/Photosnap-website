import { useState } from "react";

const plans = [
  {
    name: "Basic",
    price: 19,
    description: "Includes basic usage of our platform. Recommended for new and aspiring photographers.",
  },
  {
    name: "Pro",
    price: 39,
    description: "More advanced features available. Recommended for photography veterans and professionals.",
  },
  {
    name: "Business",
    price: 99,
    description: "Additional features available such as more detailed metrics. Recommended for business owners.",
  },
] as const;

const comparisons = [
  ["Unlimited Story Posting", 0],
  ["Unlimited Photo Upload", 0],
  ["Embedding Custom Content", 1],
  ["Customize Metadata", 1],
  ["Advanced Metrics", 2],
  ["Photo Downloads", 2],
  ["SEARCH ENGINE INDEXING", 2],
  ["Custom Analytics", 2],
] as const;

export default function Pricing() {
  const baseUrl = import.meta.env.BASE_URL;
  const [yearly, setYearly] = useState(false);
  const [selected, setSelected] = useState<(typeof plans)[number]["name"]>("Pro");
  const period = yearly ? "Year" : "Month";

  return (
    <main id="main-content" tabIndex={-1} aria-labelledby="page-title">
      <section className="img-container-4">
        <div className="grid-4">
          <div className="item">
            <div className="text">
              <h1 id="page-title" tabIndex={-1}>Pricing</h1>
              <p>
                Create a your stories, Photosnap is a platform for photographers
                and visual storytellers. It’s the simple way to create and share
                your photos.
              </p>
            </div>
          </div>
          <div className="item-img p">
            <picture>
              <source media="(max-width: 47.9375rem)" srcSet={`${baseUrl}assets/pricing/mobile/hero.jpg`} />
              <source media="(max-width: 64rem)" srcSet={`${baseUrl}assets/pricing/tablet/hero.jpg`} />
              <img src={`${baseUrl}assets/pricing/desktop/hero.jpg`} alt="" />
            </picture>
          </div>
        </div>
      </section>
      <section className="plan-container" aria-label="Subscription plans">
        <div className="plan-btn">
          <span className={`monthly ${!yearly ? "active" : ""}`} aria-hidden="true">Monthly</span>
          <div className={`checkbox-container ${yearly ? "active" : ""}`}>
            <input
              id="plan"
              type="checkbox"
              checked={yearly}
              role="switch"
              aria-label="Yearly billing"
              aria-describedby="billing-description"
              onChange={(event) => setYearly(event.target.checked)}
            />
            <span className="checkmark" aria-hidden="true"></span>
          </div>
          <span className={`monthly ${yearly ? "active" : ""}`} aria-hidden="true">Yearly</span>
          <span id="billing-description" className="sr-only">Turn off for monthly billing, or on for yearly billing.</span>
        </div>
        <p className="sr-only" role="status">
          {yearly ? "Yearly" : "Monthly"} prices: {plans.map(({ name, price }) => `${name} $${price * (yearly ? 10 : 1)}`).join(", ")} per {period.toLowerCase()}.
        </p>
        <div className="subscriptions" role="group" aria-label="Choose a plan">
          {plans.map(({ name, price, description }) => (
            <div key={name} className={`item ${selected === name ? "active" : ""}`}>
              <div className="devision">
                <div className="left">
                  <h2>{name}</h2>
                  <p>{description}</p>
                </div>
                <div className="right" id={`price-${name.toLowerCase()}`}>
                  <span className="price">${price * (yearly ? 10 : 1)}</span>{" "}
                  <span className="per">Per {period}</span>
                </div>
              </div>
              <button
                type="button"
                aria-label={`Pick Plan: ${name}`}
                aria-pressed={selected === name}
                aria-describedby={`price-${name.toLowerCase()}`}
                onClick={() => setSelected(name)}
              >
                Pick Plan
              </button>
            </div>
          ))}
        </div>
      </section>
      <section className="table">
        <h2 id="compare-heading">Compare</h2>
        <table role="table" aria-labelledby="compare-heading">
          <thead role="rowgroup">
            <tr className="head" role="row">
              <th role="columnheader" scope="col">The Features</th>
              {plans.map(({ name }) => (
                <th key={name} id={`column-${name.toLowerCase()}`} role="columnheader" scope="col">{name}</th>
              ))}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {comparisons.map(([feature, minimumPlan], row) => (
              <tr key={feature} role="row">
                <th id={`feature-${row}`} role="rowheader" scope="row">{feature}</th>
                {plans.map(({ name }, index) => (
                  <td key={name} role="cell" headers={`feature-${row} column-${name.toLowerCase()}`}>
                    <span className="mobile-plan-label" aria-hidden="true">{name}</span>
                    <span className="sr-only">{index >= minimumPlan ? "Included" : "Not included"}</span>
                    {index >= minimumPlan && (
                      <img src={`${baseUrl}assets/pricing/desktop/check.svg`} alt="" />
                    )}
                    {index >= minimumPlan && <span className="contrast-label" aria-hidden="true">✓</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </main>
  );
}
