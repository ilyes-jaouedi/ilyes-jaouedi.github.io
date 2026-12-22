import { FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon, ScholarIcon } from "./Icons";

const social = [
  { href: "https://github.com/ilyes-jaouedi", icon: <GitHubIcon size={24} />, label: "GitHub" },
  { href: "https://www.linkedin.com/in/ilyes-jaouedi", icon: <LinkedInIcon size={24} />, label: "LinkedIn" },
  { href: "https://scholar.google.com/citations?user=L4gBoSkAAAAJ", icon: <ScholarIcon size={24} />, label: "Google Scholar" },
  { href: "mailto:ilyes.jaouedi@centralesupelec.fr", icon: <Mail size={24} />, label: "Email" },
];

/* Positions on the scene: 80 m wide, from 1 m to 72 m ahead of the radar. */
const at = (ahead: number, left: number) => ({ top: `${((72 - ahead) / 71) * 100}%`, left: `${((40 - left) / 80) * 100}%` });

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="wrap relative pt-24 lg:pt-28">
        <div className="lg:max-w-[33rem]">
          <h1>
            Ilyes
            <br />
            Jaouedi
          </h1>
          <p className="note mt-5 max-w-[30rem] text-pretty">PhD Researcher · L2S CentraleSupélec / CNRS / Université Paris&#8209;Saclay</p>
          <p className="muted text-lg sm:text-xl leading-normal mt-5 max-w-[32rem] text-pretty">
            Machine learning and signal processing for{" "}
            <strong className="text-[var(--ink)] font-bold">radar and camera perception</strong> at{" "}
            <a href="https://l2s.centralesupelec.fr/en/" target="_blank" rel="noopener noreferrer" className="link">
              L2S
            </a>
            , in collaboration with{" "}
            <a href="https://www.forvia.com" target="_blank" rel="noopener noreferrer" className="link">
              FORVIA
            </a>
            .
          </p>

          <div className="flex items-center gap-4 mt-7">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/photo.webp" alt="Ilyes Jaouedi" width={96} height={96} className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shrink-0" />
            <p className="font-bold leading-snug max-w-[16rem]">Available for a permanent role in Paris from mid-2027</p>
          </div>

          <div className="flex flex-wrap gap-2.5 mt-7">
            <a href="/cv.pdf" target="_blank" rel="noopener noreferrer" className="btn btn-main max-sm:w-full">
              <FileText size={18} aria-hidden="true" />
              Curriculum Vitae
            </a>
            <a href="#research" className="btn max-sm:flex-1">
              Research
            </a>
            <a href="#contact" className="btn max-sm:flex-1">
              Contact
            </a>
          </div>

          <div className="flex gap-1 mt-4 -ml-2.5">
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={s.label}
                className="icon-btn muted"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div
        className="radar"
        role="img"
        aria-label="Radar image of a road seen from above: a car 34 metres ahead, a concrete barrier on the left and a guardrail on the right"
      >
        <div className="radar-img" />
        {[20, 40, 60].map((m) => (
          <span key={m} className="range" style={{ top: at(m, 0).top }}>
            {m} m
          </span>
        ))}
        <span className="tagged tagged-up" style={at(34, 2)}>
          car
        </span>
        <span className="tagged" style={at(15, -6)}>
          guardrail
        </span>
        <span className="tagged tagged-left" style={at(15, 6.4)}>
          concrete barrier
        </span>
      </div>

      <div className="wrap credit-box">
        <p className="credit">
            What a car radar sees, from above: raw data from the public RADIal dataset (Rebut et al., CVPR 2022), processed with
            conventional beamforming. The power is normalised at each range.
          </p>
      </div>
    </section>
  );
}
