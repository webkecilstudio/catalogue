import { useEffect, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';

const TYPES = [
  { label: 'Produk', value: 'Website Produk' },
  { label: 'UMKM', value: 'Website UMKM' },
  { label: 'Personal Branding', value: 'Personal Branding' },
  { label: 'Web Request', value: 'Web Request' },
];

export default function FinalCta({
  waType,
  setWaType,
  waHref,
}: {
  waType: string;
  setWaType: (value: string) => void;
  waHref: string;
}) {
  const [copyText, setCopyText] = useState('Salin nomor');
  const numRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | undefined>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function resetLabel(text: string) {
    setCopyText(text);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopyText('Salin nomor'), 1800);
  }

  function selectNumber() {
    const el = numRef.current;
    if (el) {
      const r = document.createRange();
      r.selectNodeContents(el);
      const s = getSelection();
      if (s) {
        s.removeAllRanges();
        s.addRange(r);
      }
    }
    resetLabel('Nomor terpilih');
  }

  function copyNumber() {
    try {
      navigator.clipboard.writeText('+62 823-1315-3539').then(
        () => resetLabel('Tersalin'),
        selectNumber,
      );
    } catch {
      selectNumber();
    }
  }

  return (
    <div className="close-cta" id="pesan">
      <div className="box rv">
        <h2>Mau website? Chat sekarang.</h2>
        <p>Pilih jenis, klik tombol. Pesan sudah terisi otomatis.</p>
        <div className="pick" role="group" aria-label="Jenis website">
          {TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              aria-pressed={waType === t.value}
              data-type={t.value}
              onClick={() => setWaType(t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <a className="btn lg ping mag" id="waMain" target="_blank" rel="noopener" href={waHref}>
          <FaWhatsapp />
          Pesan sekarang
        </a>
        <div className="num">
          <span>WhatsApp</span>
          <b id="numTxt" ref={numRef}>
            +62 823-1315-3539
          </b>
          <button className="copy" id="copy" type="button" onClick={copyNumber}>
            {copyText}
          </button>
        </div>
      </div>
    </div>
  );
}
