const WORDS = ['Website Produk', 'Website UMKM', 'Personal Branding', 'Web Request', 'Landing Page'];
const SPANS = Array.from({ length: 4 }).flatMap(() => WORDS);

export default function Marquee() {
  return (
    <div className="marq" aria-hidden="true">
      <div className="tk" id="tk">
        {SPANS.map((w, i) => (
          <span key={i}>{w}</span>
        ))}
      </div>
    </div>
  );
}
