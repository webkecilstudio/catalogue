import { useState } from 'react';
import type { ReactNode } from 'react';
import { LuChevronDown } from 'react-icons/lu';
import SectionHead from './SectionHead';

const ITEMS: { q: string; a: ReactNode }[] = [
  {
    q: 'Perlu beli domain atau hosting?',
    a: (
      <>
        Tidak perlu. Websitemu langsung online gratis di alamat{' '}
        <code>namaanda.github.io/...</code>. Kalau ingin alamat sendiri seperti namabrand.com, bisa
        upgrade. Biaya domain dibayar terpisah dan kami bantu memasangnya.
      </>
    ),
  },
  {
    q: 'Kalau hasilnya kurang cocok?',
    a: (
      <>
        Tenang, ada 2x revisi. Kirim semua perubahan sekaligus lewat WhatsApp, lalu kami sesuaikan.
        Kalau butuh revisi lagi, tambahannya Rp25.000 per kali.
      </>
    ),
  },
  {
    q: 'Bisa pakai foto dan teks sendiri?',
    a: <>Bisa. Kirim foto, logo, dan teks usahamu lewat WhatsApp, lalu kami pasang di website.</>,
  },
];

export default function Faq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  function toggle(i: number) {
    setOpenIdx((cur) => (cur === i ? null : i));
  }

  return (
    <div className="close-faq" id="faq">
      <SectionHead eyebrow="Pertanyaan" title="Sering ditanyakan." />
      <div className="faq-list rv">
        {ITEMS.map((it, i) => (
          <details key={it.q} open={openIdx === i}>
            <summary
              onClick={(e) => {
                e.preventDefault();
                toggle(i);
              }}
            >
              {it.q}
              <LuChevronDown className="faq-ic" aria-hidden="true" />
            </summary>
            <p>{it.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
