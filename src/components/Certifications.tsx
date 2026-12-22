import { ArrowUpRight } from "lucide-react";

const certifications = [
  {
    name: "Professional Machine Learning Engineer",
    issuer: "Google Cloud",
    date: "2025",
    badgeImage: "/PMLE.webp",
    verifyUrl:
      "https://www.credly.com/badges/55072af5-5964-455b-9310-0a770916e7f5/public_url",
  },
  {
    name: "Generative AI Leader",
    issuer: "Google Cloud",
    date: "2026",
    badgeImage: "/GAIL.webp",
    verifyUrl:
      "https://www.credly.com/badges/27745c52-ea91-48d1-8070-5bc5424ce931/public_url",
  },
  {
    name: "Associate Data Practitioner",
    issuer: "Google Cloud",
    date: "2026",
    badgeImage: "/ADP.webp",
    verifyUrl:
      "https://www.credly.com/badges/f98a92be-76c2-45b0-b820-17678cf4b580/public_url",
  },
];

export default function Certifications() {
  return (
    <div id="certifications" className="mt-12">
      <h3>Certifications</h3>
      <ul className="grid md:grid-cols-3 gap-x-12 gap-y-6 mt-6">
        {certifications.map((c) => (
          <li key={c.name} className="flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={c.badgeImage} alt="" width={72} height={72} loading="lazy" className="w-[4.5rem] h-[4.5rem] object-contain shrink-0" />
            <div>
              <p className="font-bold leading-snug">{c.name}</p>
              <p className="muted small">
                {c.issuer} · {c.date}
              </p>
              <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="link small inline-flex items-center gap-1 py-1">
                Verify on Credly <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
