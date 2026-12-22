import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "./Icons";
import Items from "./Items";

const lagspec = {
  title: "lagspec: Fast Radar Angle Estimation",
  description:
    "Open-source Python library for fast radar angle estimation (Bartlett, Capon, MUSIC, IAA) on NumPy, PyTorch and CuPy. 200–400× faster than direct computation on a 4×4 array.",
  tags: ["Radar", "Array Processing", "PyTorch", "CuPy", "Open Source"],
  github: "https://github.com/ilyes-jaouedi/lagspec",
};

const radarProjects = [
  {
    title: "RadarFlows: Synthetic Radar Generation",
    description:
      "Generative model for realistic synthetic radar map synthesis conditioned on camera observations and 3D scene detections. Designed as a data augmentation pipeline for automotive radar perception.",
    tags: ["Generative Models", "Radar", "Data Augmentation", "Autonomous Driving"],
  },
  {
    title: "MAE and JEPA on Radar: Evaluation",
    description: "Evaluation of masked autoencoders and JEPA for self-supervised pretraining on raw radar data.",
    tags: ["Self-Supervised Learning", "MAE", "JEPA", "Radar", "PyTorch"],
  },
];

const agents = [
  {
    title: "Batbot: Personal AI Assistant",
    description:
      "Privacy-first AI assistant accessible via Telegram. Integrates local Whisper speech recognition, ChromaDB RAG for personal documents, email management (Gmail), academic paper search (arXiv, IEEE Xplore), NotebookLM automation, and safe terminal execution.",
    tags: ["Google ADK", "Whisper", "ChromaDB", "Telegram", "Python"],
    github: "https://github.com/ilyes-jaouedi/batbot",
  },
  {
    title: "FPL AI Assistant",
    description:
      "Fantasy Premier League agent combining XGBoost expected-points predictions, linear-programming squad optimisation and Gemini reasoning.",
    tags: ["Google ADK", "XGBoost", "Linear Programming", "Gemini", "Python"],
    github: "https://github.com/ilyes-jaouedi/fpl-ai-assistant",
  },
];

const Tags = ({ tags }: { tags: string[] }) => <p className="small mt-3"><Items items={tags} /></p>;

export default function Projects() {
  return (
    <section id="projects" className="sec rule">
      <div className="wrap">
        <h2>Projects</h2>

        <article className="grid lg:grid-cols-[1fr_1.55fr] gap-x-14 gap-y-8 items-center">
          <div>
            <h3 className="!text-3xl !font-extrabold">{lagspec.title}</h3>
            <p className="muted mt-4">{lagspec.description}</p>
            <Tags tags={lagspec.tags} />
            <a href={lagspec.github} target="_blank" rel="noopener noreferrer" className="btn mt-6">
              <GitHubIcon size={18} />
              GitHub
            </a>
          </div>
          <figure>
            <div
              role="img"
              aria-label="Four spectra of the same simulated scene. Bartlett blurs two close sources together; Capon, MUSIC and IAA separate them."
              className="spectra"
            >
              {["Bartlett", "Capon", "MUSIC", "IAA"].map((m, i) => (
                <div key={m}>
                  <div className="spectrum" style={{ backgroundPosition: `${(i * 100) / 3}% 50%` }} />
                  <p className="font-bold small mt-2">{m}</p>
                </div>
              ))}
            </div>
            <figcaption className="muted small mt-3">
              Computed with lagspec on simulated data: three sources seen by an 8×8 array, two of them close together.
            </figcaption>
          </figure>
        </article>

        <div className="grid md:grid-cols-2 gap-x-14 gap-y-8 mt-12 pt-8 rule">
          {radarProjects.map((p) => (
            <article key={p.title}>
              <h3>{p.title}</h3>
              <p className="muted mt-2">{p.description}</p>
              <Tags tags={p.tags} />
            </article>
          ))}
        </div>

        <div className="mt-10 pt-8 rule">
          <p className="font-bold mb-6">AI Agents</p>
          <div className="grid md:grid-cols-2 gap-x-14 gap-y-8 small">
            {agents.map((p) => (
              <article key={p.title}>
                <h3 className="!text-lg">
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1">
                    {p.title}
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </a>
                </h3>
                <p className="muted mt-1.5">{p.description}</p>
                <Tags tags={p.tags} />
              </article>
            ))}
          </div>
        </div>

        <a href="https://github.com/ilyes-jaouedi" target="_blank" rel="noopener noreferrer" className="btn mt-10">
          More on GitHub <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
