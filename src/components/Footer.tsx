export default function Footer() {
  return (
    <footer className="close pb-8 small">
      <div className="wrap muted flex flex-col sm:flex-row justify-between gap-2 pt-6 border-t border-[#2a3f70]">
        <p>&copy; {new Date().getFullYear()} Ilyes Jaouedi</p>
        <p>PhD Candidate · L2S, CentraleSupélec / CNRS / Université Paris-Saclay</p>
      </div>
    </footer>
  );
}
