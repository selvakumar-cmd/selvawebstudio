import { STUDIO_DATA } from "../data/studioData";

export default function EditorialMetricsLedger() {
  const items = [
    { value: "48 Hrs", label: "First Interactive Draft" },
    { value: "1 Week", label: "Flagship Launch Proven" },
    { value: "5.0 / 5.0", label: "Verified Client Rating" },
    { value: `${STUDIO_DATA.clientProjects.length} Builds`, label: "Live Launches & Showcases" }
  ];

  return (
    <section className="atelier-ledger" aria-label="Studio Track Record">
      <div className="container">
        <div className="ledger-grid">
          {items.map((item) => (
            <div key={item.label} className="ledger-cell">
              <strong className="ledger-value">{item.value}</strong>
              <span className="ledger-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
