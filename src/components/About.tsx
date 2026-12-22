const ext = { target: "_blank", rel: "noopener noreferrer", className: "link" };

const path = [
  { when: "2024 – Present", title: "PhD Candidate", sub: "CentraleSupélec, L2S / CNRS / Université Paris-Saclay" },
  { when: "2021 – 2024", title: "Multidisciplinary Engineering Degree", sub: "Ecole Polytechnique de Tunisie" },
  { when: "2019 – 2021", title: "Preparatory Cycle, Math & Physics", sub: "IPEIM Monastir" },
];

export default function About() {
  return (
    <section id="about" className="sec rule">
      <div className="wrap">
        <h2>About Me</h2>
        <div className="grid lg:grid-cols-[1.35fr_1fr] gap-x-20 gap-y-12">
          <div className="space-y-5 max-w-[42rem] text-pretty">
            <p className="lead">
              I am a PhD candidate at the{" "}
              <a href="https://l2s.centralesupelec.fr/en/" {...ext}>
                Laboratory of Signals and Systems (L2S)
              </a>
              , CentraleSupélec / CNRS / Université Paris-Saclay. My research sits at the intersection of computer vision, radar
              signal processing, and mathematical optimization.
            </p>
            <p className="font-semibold">
              I am looking for a permanent role in machine learning for radar and perception in Paris, starting mid-2027.
            </p>
          </div>

          <ol className="self-start">
            {path.map((p) => (
              <li key={p.title} className="border-t border-[var(--line)] py-5 last:border-b">
                <p className="note tabular-nums">{p.when}</p>
                <p className="font-bold leading-snug mt-1">{p.title}</p>
                <p className="muted small mt-0.5">{p.sub}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
