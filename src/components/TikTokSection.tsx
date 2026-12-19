import { useEffect, useRef, useState } from 'react';
import SectionHead from './SectionHead';

const VIDEOS = [
  'https://www.tiktok.com/@webkecilstudio/video/0000000000000000001',
  'https://www.tiktok.com/@webkecilstudio/video/0000000000000000002',
  'https://www.tiktok.com/@webkecilstudio/video/0000000000000000003',
];

function TikTokCard({ url, index }: { url: string; index: number }) {
  const cardRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const id = url.match(/\/video\/(\d+)/)?.[1];

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    if (!('IntersectionObserver' in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' },
    );
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="tiktok-card rv" ref={cardRef}>
      {ready && id ? (
        <iframe
          title={`Video TikTok ${index + 1}`}
          src={`https://www.tiktok.com/embed/v2/${id}`}
          loading="lazy"
          allow="encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="tiktok-placeholder" aria-label={`Video TikTok ${index + 1}`}>
          <span>TikTok</span>
        </div>
      )}
    </article>
  );
}

export default function TikTokSection() {
  return (
    <section className="tiktok-section" aria-label="Konten TikTok">
      <div className="wrap">
        <SectionHead eyebrow="Di TikTok" title="Lihat karya dan prosesnya">
          Ikuti konten terbaru dari websitekecil studio.
        </SectionHead>
        <div className="tiktok-grid">
          {VIDEOS.map((url, index) => (
            <TikTokCard key={url} url={url} index={index} />
          ))}
        </div>
        <a
          className="btn ghost tiktok-cta"
          href="https://www.tiktok.com/@webkecilstudio"
          target="_blank"
          rel="noopener noreferrer"
        >
          Lihat semua di TikTok
        </a>
      </div>
    </section>
  );
}
