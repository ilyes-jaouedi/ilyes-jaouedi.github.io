import Certifications from "./Certifications";
import Items from "./Items";

const groups = [
  {
    name: "Signal Processing & Radar",
    items: [
      "Radar Signal Processing",
      "FMCW / MIMO Radar",
      "Array Processing",
      "Sensor Fusion",
      "LiDAR-Camera Fusion",
      "Point Cloud Processing",
      "Detection & Estimation",
      "Statistical Signal Processing",
    ],
  },
  {
    name: "Computer Vision & Deep Learning",
    items: [
      "Object Detection",
      "3D Perception",
      "Deep Learning",
      "Transformers",
      "Generative Models",
      "Vision Foundation Models",
      "Self-Supervised Learning",
    ],
  },
  {
    name: "Mathematical Foundations",
    items: [
      "Optimal Transport",
      "Probabilistic ML",
      "Convex Optimization",
      "Estimation Theory",
    ],
  },
  {
    name: "Frameworks & Libraries",
    items: [
      "PyTorch",
      "OpenCV",
      "NumPy / SciPy",
      "scikit-learn",
      "ONNX / TensorRT",
      "Hugging Face",
    ],
  },
  {
    name: "Languages & Tools",
    items: ["Python", "C++", "MATLAB", "Bash", "Docker", "FastAPI"],
  },
  {
    name: "Cloud & AI Platforms",
    items: [
      "Google Cloud Platform",
      "Vertex AI",
      "BigQuery",
      "Google ADK",
      "Claude API",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="sec rule">
      <div className="wrap">
        <h2>Skills & Technologies</h2>
        <dl className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-9">
          {groups.map((g) => (
            <div key={g.name}>
              <dt className="font-bold">{g.name}</dt>
              <dd className="muted mt-1.5"><Items items={g.items} /></dd>
            </div>
          ))}
        </dl>
        <Certifications />
      </div>
    </section>
  );
}
