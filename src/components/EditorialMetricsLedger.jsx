import { STUDIO_DATA } from "../data/studioData";

export default function EditorialMetricsLedger() {
  const items = [
    { value: "48 Hrs", label: "First Interactive Draft", sub: "Shareable live preview link" },
    { value: "Fast", label: "Rapid Production Delivery", sub: "Zero slow agency handoffs" },
    { value: "5.0 / 5.0", label: "Verified Client Rating", sub: "Safiullah Hussain · Chennai" },
    {
      value: `${STUDIO_DATA.clientProjects.length} Builds`,
      label: "Live Launches & Showcases",
      sub: "Inspect every build online"
    }
  ];

  return (
    <section className="atelier-ledger" aria-label="Studio Track Record">
      <div className="container">
        <div className="ledger-grid">
          {items.map((item) => (
            <div key={item.label} className="ledger-cell">
              <strong className="ledger-value">{item.value}</strong>
              <span className="ledger-label">{item.label}</span>
              <span className="ledger-sub">{item.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
