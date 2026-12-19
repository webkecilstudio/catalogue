import { useEffect, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { PROMO_PRICE_NEW, rupiahRibu } from '../config/promo';
import catalog from '../data/catalog.json';
import { reduceMotion } from '../lib/media';

const WORDS = ['produk kamu', 'UMKM kamu', 'personal brand', 'ide gokil kamu'];
const ASSET_BASE = import.meta.env.BASE_URL;
const FLORIST = catalog.find((c) => /florist/.test(c.url)) ?? catalog[0];
const FLORIST_IMG = `${ASSET_BASE}${FLORIST.img.replace(/^\//, '')}`;

function SwapWord() {
  const [active, setActive] = useState(0);
  const [leaving, setLeaving] = useState(-1);
  const activeRef = useRef(0);

  useEffect(() => {
    if (reduceMotion) return;
    let clearTimer: number | undefined;
    const id = setInterval(() => {
      const cur = activeRef.current;
      const next = (cur + 1) % WORDS.length;
      activeRef.current = next;
      setLeaving(cur);
      setActive(next);
      clearTimeout(clearTimer);
      clearTimer = setTimeout(() => setLeaving(-1), 650);
    }, 2400);
    return () => {
      clearInterval(id);
      clearTimeout(clearTimer);
    };
  }, []);

  return (
    <span className="swap" id="swap" aria-live="off">
      {WORDS.map((w, i) => (
        <span key={w} className={i === active ? 'on' : i === leaving ? 'off' : ''}>
          {w}
        </span>
      ))}
    </span>
  );
}

export default function Hero({
  waHref,
  visitorText,
  pillVisible,
}: {
  waHref: string;
  visitorText: string;
  pillVisible: boolean;
}) {
  return (
    <section className="hero">
      <div className="blob b1"></div>
      <div className="blob b2"></div>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <div className="rise flex flex-wrap items-center gap-2">
            <span className="pill">
              <span className="dot"></span>Terima pesanan website
            </span>
            <span className="pill vis-top" hidden={!pillVisible}>
              <i className="vis-dot"></i>
              <span>
                <b>{visitorText}</b> Pengunjung
              </span>
            </span>
          </div>
          <h1 className="rise">
            <span className="l">Website kece buat</span>
            <span className="l">
              <SwapWord />
            </span>
          </h1>
          <p className="rise mt-[26px] max-w-[560px] text-pretty text-[clamp(17px,1.7vw,21px)] text-muted">
            Jasa pembuatan website untuk <b className="font-semibold text-fg">produk</b>,{' '}
            <b className="font-semibold text-fg">UMKM</b>, dan{' '}
            <b className="font-semibold text-fg">personal branding</b>. Rapi, hidup, dan enak
            dibuka di HP.
          </p>
          <div className="cta-row rise">
            <a className="btn lg ping mag" target="_blank" rel="noopener" href={waHref}>
              <FaWhatsapp />
              Pesan sekarang
            </a>
            <a className="btn lg ghost" href="#katalog">
              Lihat katalog
            </a>
          </div>
          <p className="rise mt-3.5 text-[15px] text-muted">
            Mulai <b className="font-extrabold text-fg">{rupiahRibu(PROMO_PRICE_NEW)}</b>, jadi dalam
            3 hari kerja.
          </p>
        </div>
        <div
          className="stage rise"
          id="stage"
          role="img"
          aria-label="Contoh tampilan website Florist di komputer dan HP"
        >
          <div className="win">
            <div className="top">
              <i></i>
              <i></i>
              <i></i>
              <em>webkecilstudio.github.io/florist</em>
            </div>
            <img className="shot" src={FLORIST_IMG} alt="" />
          </div>
          <div className="phone">
            <div className="pscreen">
              <img className="pshot" src={FLORIST_IMG} alt="" />
              <span className="pbadge">Florist</span>
              <span className="pgo">Chat WhatsApp</span>
            </div>
          </div>
          <span className="chip c2">
            <i></i>Animasi halus
          </span>
        </div>
        <div className="trust rise">
          <span>
            <i></i>Tampil bagus di HP
          </span>
          <span>
            <i></i>Pelanggan bisa langsung chat
          </span>
          <span>
            <i></i>Bisa request fitur
          </span>
        </div>
      </div>
    </section>
  );
}
