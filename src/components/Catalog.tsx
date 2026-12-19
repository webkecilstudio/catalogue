import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';
import { LuArrowUpRight } from 'react-icons/lu';
import catalog from '../data/catalog.json';
import { finePointer, reduceMotion } from '../lib/media';
import SectionHead from './SectionHead';

interface CatalogItem {
  judul: string;
  kategori: string;
  url: string;
  host: string;
  tint: string;
  img: string;
}

const CATALOG: CatalogItem[] = catalog.map((item) => ({
  ...item,
  img: `${import.meta.env.BASE_URL}${item.img.replace(/^\//, '')}`,
}));
const LIMIT = 6;
const CATS: string[] = ['Semua'];
CATALOG.forEach((it) => {
  if (CATS.indexOf(it.kategori) < 0) CATS.push(it.kategori);
});

function computeVisible(cur: string, expanded: boolean): boolean[] {
  let shown = 0;
  return CATALOG.map((it) => {
    const match = cur === 'Semua' || it.kategori === cur;
    const vis = match && (cur !== 'Semua' || expanded || shown < LIMIT);
    if (vis) shown++;
    return vis;
  });
}

function visibleSet(vis: boolean[]): Set<number> {
  const s = new Set<number>();
  vis.forEach((v, i) => {
    if (v) s.add(i);
  });
  return s;
}

const TILT_ENABLED = finePointer && !reduceMotion;

export default function Catalog() {
  const [cur, setCur] = useState('Semua');
  const [expanded, setExpanded] = useState(false);
  const [popSet, setPopSet] = useState<Set<number>>(() => new Set());
  const [inSet, setInSet] = useState<Set<number>>(() =>
    visibleSet(computeVisible('Semua', false)),
  );
  const prevVisRef = useRef<Set<number>>(visibleSet(computeVisible('Semua', false)));
  const popTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => clearTimeout(popTimer.current), []);

  function apply(curNext: string, expandedNext: boolean) {
    const nextVis = computeVisible(curNext, expandedNext);
    const newly: number[] = [];
    nextVis.forEach((v, i) => {
      if (v && !prevVisRef.current.has(i)) newly.push(i);
    });
    prevVisRef.current = visibleSet(nextVis);
    if (newly.length) {
      setInSet((prev) => {
        const next = new Set(prev);
        newly.forEach((i) => next.add(i));
        return next;
      });
    }
    setCur(curNext);
    setExpanded(expandedNext);
    clearTimeout(popTimer.current);
    if (newly.length) {
      setPopSet(new Set(newly));
      popTimer.current = setTimeout(() => setPopSet(new Set()), 520);
    } else {
      setPopSet(new Set());
    }
  }

  function onTilt(e: ReactPointerEvent<HTMLAnchorElement>) {
    if (!TILT_ENABLED) return;
    const c = e.currentTarget;
    const w = c.querySelector<HTMLElement>('.bw');
    if (!w) return;
    const r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    w.style.setProperty('--ry', (x - 0.5) * 10 + 'deg');
    w.style.setProperty('--rx', (0.5 - y) * 8 + 'deg');
  }

  function onLeave(e: ReactPointerEvent<HTMLAnchorElement>) {
    if (!TILT_ENABLED) return;
    const w = e.currentTarget.querySelector<HTMLElement>('.bw');
    if (!w) return;
    w.style.setProperty('--rx', '0deg');
    w.style.setProperty('--ry', '0deg');
  }

  const visList = computeVisible(cur, expanded);
  const showMore = cur === 'Semua' && !expanded && CATALOG.length > LIMIT;

  return (
    <section id="katalog">
      <div className="wrap">
        <SectionHead eyebrow="Katalog web" title="Contoh website kami">
          Klik untuk melihat langsung.
        </SectionHead>
        <div id="filters" role="group" aria-label="Filter katalog">
          {CATS.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={c === cur}
              data-f={c}
              onClick={() => apply(c, expanded)}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="cat-grid" id="catalog">
          {CATALOG.map((it, idx) => (
            <a
              key={it.url}
              className={`cs rv${inSet.has(idx) ? ' in' : ''}${popSet.has(idx) ? ' pop' : ''}`}
              style={{ '--i': String(idx % 6), '--t': it.tint } as CSSProperties}
              data-cat={it.kategori}
              target="_blank"
              rel="noopener"
              href={it.url}
              aria-label={`Lihat website ${it.judul}`}
              hidden={!visList[idx]}
              onPointerMove={onTilt}
              onPointerLeave={onLeave}
            >
              <div className="cs-stage">
                <div className="bw">
                  <div className="bt">
                    <i></i>
                    <i></i>
                    <i></i>
                    <em>{it.host}</em>
                  </div>
                  <img alt={`Tampilan website ${it.judul}`} loading="lazy" src={it.img} />
                </div>
              </div>
              <div className="cs-info">
                <div>
                  <small>{it.kategori}</small>
                  <strong>{it.judul}</strong>
                </div>
                <span className="cs-btn">
                  Lihat website <LuArrowUpRight className="cs-arr" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
        <div className="more-wrap" id="moreWrap" hidden={!showMore}>
          <button
            className="btn ghost"
            id="moreBtn"
            type="button"
            onClick={() => apply(cur, true)}
          >
            Tampilkan semua ({CATALOG.length})
          </button>
        </div>
      </div>
    </section>
  );
}
