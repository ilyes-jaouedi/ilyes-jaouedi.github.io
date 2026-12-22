const experiences = [
  {
    role: "PhD Candidate, Camera–Radar Fusion for ADAS",
    org: "L2S, CentraleSupélec / CNRS / Université Paris-Saclay",
    orgUrl: "https://l2s.centralesupelec.fr/en/",
    period: "Oct 2024 – Present",
    location: "Gif-sur-Yvette, France",
    description:
      "Industrial chair with FORVIA. Alongside the research, I co-supervised two interns and taught wave-physics tutorials.",
  },
  {
    role: "Computer Vision Research Intern, Final-Year Project",
    org: "CAOR, Mines Paris – PSL",
    period: "Feb – Jul 2024",
    location: "Paris, France",
    description:
      "Extracted and reconstructed vehicle trajectories from traffic camera video fused with LiDAR data.",
  },
  {
    role: "Computer Vision Engineer, Internship",
    org: "Enova Robotics",
    period: "Summer 2023",
    location: "Sousse, Tunisia",
    description:
      "Implemented and fine-tuned LiDAR–camera fusion models (PV-RCNN, BiProDet) for 3D object detection on custom robotic datasets.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="sec rule">
      <div className="wrap">
        <h2>Experience</h2>
        <ol>
          {experiences.map((e) => (
            <li key={e.role} className="row">
              <div>
                <p className="font-bold tabular-nums">{e.period}</p>
                <p className="muted small">{e.location}</p>
              </div>
              <div className="max-w-[46rem]">
                <h3>{e.role}</h3>
                {e.orgUrl ? (
                  <a href={e.orgUrl} target="_blank" rel="noopener noreferrer" className="link inline-block py-1">
                    {e.org}
                  </a>
                ) : (
                  <p className="font-semibold text-[var(--accent)] py-1">{e.org}</p>
                )}
                <p className="muted mt-1.5 text-pretty">{e.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
