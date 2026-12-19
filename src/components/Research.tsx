import Image from "next/image";
import SectionWrapper from "./SectionWrapper";
import SectionTitle from "./SectionTitle";
import FusionDiagram from "./FusionDiagram";

const keywords = [
  "Optimal Transport",
  "Camera-Radar Fusion",
  "Automotive Radar",
  "3D Radar Imaging",
  "Vision Foundation Models",
  "Array Processing",
  "Estimation Theory",
  "ADAS",
  "PyTorch",
];

const contributions = [
  {
    title: "Sensor array and camera fusion",
    text: "Combines a microphone array with a camera to locate sources in 3D, using unbalanced optimal transport. Cramér–Rao bounds show that fusion improves on either sensor alone. Validated on real recordings.",
    tag: "GRETSI 2025 · IEEE ICASSP 2026 · Journal paper under review",
  },
  {
    title: "Fast 3D radar imaging",
    text: "Builds 3D images directly from raw radar data, without a prior detection step. Tested in an anechoic chamber and on real driving data (RADIal).",
    tag: "Patent application filed with FORVIA",
  },
  {
    title: "Radar reflectivity from a single image",
    text: "Predicts how strongly each surface reflects radar from one camera image, learning from what the radar detects and from what it misses.",
    tag: "Paper under review",
  },
  {
    title: "Camera-guided radar",
    text: "Uses camera detections to guide radar angle estimation, with no training. Evaluated on real driving data (RADIal).",
    tag: "Patent application filed with FORVIA",
  },
];

export default function Research() {
  return (
    <SectionWrapper id="research" className="bg-slate-50 dark:bg-slate-800/40">
      <SectionTitle label="PhD Research" title="Research" />

      <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed max-w-3xl mb-10 pl-4 border-l-2 border-blue-500">
        My PhD improves what cars can see with radar, alone and together with a camera. It covers fast 3D radar
        imaging, fusion of the two sensors with optimal transport, and a model that predicts from an image how
        strongly objects reflect radar.
      </p>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 min-w-0 space-y-8">
          <figure className="rounded-xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <Image
              src="/figures/radar-birdseye.webp"
              alt="Bird's-eye radar image of a road: a car 33 metres ahead, a concrete barrier on the left and a guardrail on the right"
              width={1530}
              height={807}
              className="w-full h-auto"
            />
            <figcaption className="p-4 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              What a car radar sees, from above: raw data from the public RADIal dataset (Rebut et al., CVPR 2022),
              processed with conventional beamforming. The power is normalised at each range.
            </figcaption>
          </figure>

          <div className="grid sm:grid-cols-2 gap-4">
            {contributions.map((c) => (
              <div
                key={c.title}
                className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col"
              >
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-2">{c.title}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">{c.text}</p>
                <p className="text-xs font-mono text-blue-600 dark:text-blue-400 mt-3">{c.tag}</p>
              </div>
            ))}
          </div>

          <FusionDiagram />
        </div>

        <div className="space-y-4">
          <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-3">Affiliation</p>
            <a
              href="https://l2s.centralesupelec.fr/en/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-800 dark:text-slate-100 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              Laboratory of Signals and Systems (L2S) ↗
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              CentraleSupélec · CNRS · Université Paris-Saclay
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Signal & Statistics Group (GME)</p>
            <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
              <p className="text-xs font-mono text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">Supervisors</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">Gilles Chardon</p>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-medium mt-0.5">José Picheral</p>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-3">Industrial Partner</p>
            <a
              href="https://www.forvia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-slate-800 dark:text-slate-100 font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              FORVIA ↗
            </a>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">FAURECIA · HELLA — Tier-1 Automotive Supplier</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">4D Radar · Camera Fusion · ADAS Perception</p>
          </div>

          <div className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm">
            <p className="text-xs font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-3">Keywords</p>
            <div className="flex flex-wrap gap-2">
              {keywords.map((k) => (
                <span
                  key={k}
                  className="text-xs px-2.5 py-1 rounded bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-700/50 text-blue-700 dark:text-blue-300"
                >
                  {k}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
