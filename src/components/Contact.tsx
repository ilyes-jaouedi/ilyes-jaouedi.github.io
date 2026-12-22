import { GitHubIcon, LinkedInIcon, ScholarIcon } from "./Icons";

const EMAIL = "ilyes.jaouedi@centralesupelec.fr";

export default function Contact() {
  return (
    <section id="contact" className="close pt-14 lg:pt-20 pb-12">
      <div className="wrap">
        <h2>Contact</h2>
        <p className="muted text-lg max-w-[38rem] text-pretty">
          I am open to academic collaborations, research discussions, and relevant engineering opportunities. Feel free to reach
          out.
        </p>
        <a href={`mailto:${EMAIL}`} className="email">
          ilyes.jaouedi<wbr />@centralesupelec.fr
        </a>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 mt-10 font-semibold">
          <a href="https://www.linkedin.com/in/ilyes-jaouedi" target="_blank" rel="noopener noreferrer" className="close-link">
            <LinkedInIcon size={22} /> LinkedIn
          </a>
          <a href="https://github.com/ilyes-jaouedi" target="_blank" rel="noopener noreferrer" className="close-link">
            <GitHubIcon size={22} /> GitHub
          </a>
          <a href="https://scholar.google.com/citations?user=L4gBoSkAAAAJ" target="_blank" rel="noopener noreferrer" className="close-link">
            <ScholarIcon size={22} /> Google Scholar
          </a>
          <span className="muted">Paris, France</span>
        </div>
      </div>
    </section>
  );
}
