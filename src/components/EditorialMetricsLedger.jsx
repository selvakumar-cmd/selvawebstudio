import { STUDIO_DATA } from "../data/studioData";

export default function EditorialMetricsLedger() {
  const items = [
    { value: "48 Hrs", label: "First Draft" },
    { value: "Fast", label: "Quick Delivery" },
    { value: "5.0 / 5.0", label: "Client Rating" },
    {
      value: `${STUDIO_DATA.clientProjects.length} Builds`,
      label: "Live Work"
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
