import { ReactNode } from "react";
import { GuidedDiagram, ImagingDiagram, ReflectivityDiagram } from "./ResearchDiagrams";
import RadarLoop from "./RadarLoop";

const radarWork: { title: string; text: string; tag?: string; diagram: ReactNode }[] = [
  {
    title: "Fast 3D radar imaging",
    text: "Builds 3D images directly from raw radar data, without a prior detection step. Tested in an anechoic chamber and on real driving data (RADIal).",
    tag: "Patent application filed with FORVIA",
    diagram: <ImagingDiagram />,
  },
  {
    title: "Radar reflectivity from a single image",
    text: "Predicts how strongly each surface reflects radar from one camera image, learning from what the radar detects and from what it misses.",
    diagram: <ReflectivityDiagram />,
  },
  {
    title: "Camera-guided radar",
    text: "Uses camera detections to guide radar angle estimation, with no training. Evaluated on real driving data (RADIal).",
    tag: "Patent application filed with FORVIA",
    diagram: <GuidedDiagram />,
  },
];

export default function Research() {
  return (
    <section id="research" className="sec rule">
      <div className="wrap">
        <h2>Research</h2>
        <p className="lead">
          My PhD improves what cars can see with radar, alone and together with a camera. It covers fast 3D radar imaging,
          fusion of the two sensors with optimal transport, and a model that predicts from an image how strongly objects reflect
          radar.
        </p>

        <div className="grid md:grid-cols-3 gap-x-8 gap-y-10 mt-10 lg:mt-12">
          {radarWork.map((c) => (
            <article key={c.title} className="max-md:max-w-[30rem]">
              {c.diagram}
              <h3 className="mt-5">{c.title}</h3>
              <p className="muted mt-2">{c.text}</p>
              {c.tag && <p className="note mt-3">{c.tag}</p>}
            </article>
          ))}
        </div>

        <RadarLoop />

        <dl className="grid sm:grid-cols-2 gap-x-14 gap-y-6 mt-12 lg:mt-16 pt-8 rule small">
          <div>
            <dt className="font-bold text-base">Affiliation</dt>
            <dd className="mt-2">
              <a href="https://l2s.centralesupelec.fr/en/" target="_blank" rel="noopener noreferrer" className="link">
                Laboratory of Signals and Systems (L2S)
              </a>
              <p className="muted mt-1">CentraleSupélec · CNRS · Université Paris-Saclay</p>
              <p className="muted">Signal & Statistics Group (GME)</p>
              <p className="mt-2">Supervisors: Gilles Chardon, José Picheral</p>
            </dd>
          </div>
          <div>
            <dt className="font-bold text-base">Industrial Partner</dt>
            <dd className="mt-2">
              <a href="https://www.forvia.com" target="_blank" rel="noopener noreferrer" className="link">
                FORVIA
              </a>
              <p className="muted mt-1">FAURECIA · HELLA, Tier-1 Automotive Supplier</p>
              <p className="muted">4D Radar · Camera Fusion · ADAS Perception</p>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
