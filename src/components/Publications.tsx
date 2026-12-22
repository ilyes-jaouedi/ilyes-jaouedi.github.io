"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: string;
  url?: string;
  type: "conference" | "journal" | "preprint";
}

const patents = ["Fast 3D radar imaging", "Camera–radar fusion"];

/* Public code, keyed by HAL id. */
const code: Record<string, string> = {
  "hal-05572212": "https://github.com/ilyes-jaouedi/cmf-uot-fusion",
};

function docTypeToKind(s: string): Publication["type"] {
  if (s === "ART")  return "journal";
  if (s === "COMM") return "conference";
  return "preprint";
}

function extractHalId(url: string): string | null {
  const match = url.match(/hal-\d+/);
  return match ? match[0] : null;
}

const HAL_LIST = "https://hal.science/search/index/?q=jaouedi&rows=30";

/* Shown at once, then replaced by the live HAL list when it arrives. */
const known: Publication[] = [
  {
    title: "Sensor Array and Camera Fusion Via Unbalanced Optimal Transport for 3D Source Localization",
    authors: ["Ilyes Jaouedi", "Gilles Chardon", "José Picheral"],
    venue: "IEEE International Conference on Acoustics, Speech, and Signal Processing",
    year: "2026",
    url: "https://hal.science/hal-05572212v1",
    type: "conference",
  },
  {
    title: "Fusion Acoustique-Visuelle par Transport Optimal pour la Localisation de Sources",
    authors: ["Ilyes Jaouedi", "Gilles Chardon", "José Picheral"],
    venue: "XXXe Colloque Francophone de Traitement du Signal et des Images (GRETSI 2025)",
    year: "2025",
    url: "https://hal.science/hal-05273990v1",
    type: "conference",
  },
];

function PublicationRow({ pub }: { pub: Publication }) {
  const [imgFailed, setImgFailed] = useState(false);
  const halId = pub.url ? extractHalId(pub.url) : null;

  return (
    <li className="row row-pub">
      <div className="max-md:hidden">
        {halId && !imgFailed && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={`/papers/${halId}.webp`}
            alt=""
            width={960}
            height={600}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="w-full max-w-[26rem] h-auto rounded-md border border-[var(--line)] bg-white mb-3 md:mb-0"
          />
        )}
      </div>
      <div className="max-w-[44rem]">
        <p className="note">
          <span className="capitalize">{pub.type}</span>
          {pub.year && ` · ${pub.year}`}
        </p>
        <h3 className="mt-1.5">{pub.title}</h3>
        <p className="mt-2">{pub.authors.join(", ")}</p>
        {pub.venue && <p className="muted">{pub.venue}</p>}
        <div className="flex flex-wrap gap-x-6 mt-2">
          {pub.url && (
            <a href={pub.url} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 py-1.5">
              View on HAL <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
          {halId && code[halId] && (
            <a href={code[halId]} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1 py-1.5">
              Code and data <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Publications() {
  const [pubs, setPubs] = useState<Publication[]>(known);

  useEffect(() => {
    fetch(
      "https://api.archives-ouvertes.fr/search/?q=authLastName_t:jaouedi" +
        "&fl=title_s,authFullName_s,producedDate_s,uri_s,journalTitle_s,conferenceTitle_s,docType_s" +
        "&wt=json&rows=30&sort=producedDate_s+desc"
    )
      .then((r) => r.json())
      .then((data) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const docs: any[] = data?.response?.docs ?? [];
        if (docs.length === 0) return;
        setPubs(
          docs.map((d) => ({
            title:   Array.isArray(d.title_s) ? d.title_s[0] : (d.title_s ?? "Untitled"),
            authors: d.authFullName_s ?? [],
            venue:   d.conferenceTitle_s ?? d.journalTitle_s ?? "",
            year:    d.producedDate_s ? String(d.producedDate_s).slice(0, 4) : "",
            url:     d.uri_s,
            type:    docTypeToKind(d.docType_s ?? ""),
          }))
        );
      })
      .catch(() => {}); // HAL unreachable: the known list stays
  }, []);

  return (
    <section id="publications" className="sec rule">
      <div className="wrap">
        <h2>Publications & Patents</h2>
        <ul>
          {pubs.map((p) => (
            <PublicationRow key={p.url ?? p.title} pub={p} />
          ))}
        </ul>
        <a href={HAL_LIST} target="_blank" rel="noopener noreferrer" className="btn mt-4">
          View full list on HAL <ArrowUpRight size={18} aria-hidden="true" />
        </a>

        <h3 className="sub mt-14 lg:mt-20">Patents</h3>
        <ul className="grid md:grid-cols-2 gap-4 lg:gap-6 mt-6">
          {patents.map((t) => (
            <li key={t} className="patent">
              <p className="patent-title">{t}</p>
              <p className="muted mt-3">French patent application, filed in 2026 with FORVIA and CentraleSupélec</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
