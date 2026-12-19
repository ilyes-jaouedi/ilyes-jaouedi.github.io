import { ReactNode } from "react";

function Var({ children }: { children: ReactNode }) {
  return <span className="font-[Cambria_Math,Cambria,Times_New_Roman,serif] font-bold">{children}</span>;
}

function SigmaHat() {
  return (
    <span className="relative inline-block font-[Cambria_Math,Cambria,Times_New_Roman,serif] font-bold" aria-label="Sigma hat">
      Σ
      <span aria-hidden="true" className="absolute inset-x-0 -top-[0.45em] text-center">
        ˆ
      </span>
    </span>
  );
}

function Step({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-700/60 text-center">
      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{title}</p>
      <p className="text-sm text-slate-600 dark:text-slate-300 mt-0.5">{children}</p>
    </div>
  );
}

function Arrow() {
  return (
    <p aria-hidden="true" className="text-center leading-none py-1.5 text-slate-400 dark:text-slate-500">
      ↓
    </p>
  );
}

function Term({ math, label }: { math: ReactNode; label: string }) {
  return (
    <div className="text-center">
      <p className="font-[Cambria_Math,Cambria,Times_New_Roman,serif] text-lg text-slate-900 dark:text-white whitespace-nowrap">{math}</p>
      <p className="text-xs text-blue-700 dark:text-blue-300 mt-1 pt-1 border-t border-blue-300 dark:border-blue-600">
        {label}
      </p>
    </div>
  );
}

const plus = (
  <span aria-hidden="true" className="font-[Cambria_Math,Cambria,Times_New_Roman,serif] text-lg text-slate-500 dark:text-slate-400">
    +
  </span>
);

/** Array-camera fusion: objective of the published CMF-UOT method (public code: cmf-uot-fusion). */
export default function FusionDiagram() {
  return (
    <figure className="p-5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
      <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-4">
        Sensor array and camera fusion
      </p>

      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <div>
          <Step title="Sensor array">signals from all channels</Step>
          <Arrow />
          <Step title="Sample covariance">
            <SigmaHat />
          </Step>
        </div>
        <div>
          <Step title="Camera">image</Step>
          <Arrow />
          <Step title="Object detection">
            detections <Var>a</Var>, angular cost <Var>C</Var>
          </Step>
        </div>
      </div>
      <Arrow />

      <div className="p-4 rounded-lg border-2 border-blue-400 dark:border-blue-500 bg-blue-50 dark:bg-blue-900/30">
        <p className="text-sm font-semibold text-center text-blue-800 dark:text-blue-200 mb-3">
          Joint estimation of the source powers <Var>b</Var> and the transport plan <Var>P</Var>
        </p>
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4 sm:gap-x-3">
          <p className="font-[Cambria_Math,Cambria,Times_New_Roman,serif] text-lg text-slate-900 dark:text-white whitespace-nowrap">
            min<sub className="text-xs"> b, P ≥ 0</sub>
          </p>
          <Term
            math={
              <>
                <i>λ</i>/2 ‖<Var>G</Var> diag(<Var>b</Var>) <Var>G</Var>
                <sup className="text-xs">H</sup> − <SigmaHat />‖²
              </>
            }
            label="fit to the array data"
          />
          {plus}
          <Term
            math={
              <>
                ⟨<Var>C</Var>, <Var>P</Var>⟩
              </>
            }
            label="transport cost"
          />
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-3">
          {plus}
          <Term
            math={
              <>
                <i>μ</i>
                <sub className="text-xs">1</sub>/2 ‖<Var>P</Var>
                <sup className="text-xs">⊤</sup>1 − <Var>a</Var>‖² + <i>μ</i>
                <sub className="text-xs">2</sub>/2 ‖<Var>b</Var> − <Var>P</Var>1‖²
              </>
            }
            label="relaxed agreement between sensors"
          />
          </div>
        </div>
      </div>
      <Arrow />
      <Step title="3D source map">
        position and power of each source, linked to its camera detection
      </Step>

      <figcaption className="text-sm text-slate-500 dark:text-slate-400 mt-4 leading-relaxed">
        Covariance matrix fitting regularised by unbalanced optimal transport. <Var>G</Var> holds the steering
        vectors of the array. No training data is needed for the fusion.{" "}
        <a
          href="https://github.com/ilyes-jaouedi/cmf-uot-fusion"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 dark:text-blue-400 hover:underline"
        >
          Code and data ↗
        </a>
      </figcaption>
    </figure>
  );
}
