import type { CSSProperties } from 'react';
import SectionHead from './SectionHead';

const STEPS = [
  {
    title: 'Pilih & chat',
    desc: 'Pilih desain di katalog, lalu kirim teks, foto, logo, dan nomor WhatsApp.',
  },
  {
    title: 'Kami kerjakan',
    desc: 'Selesai dalam 3 hari kerja, kamu tinggal cek.',
  },
  {
    title: 'Revisi & tayang',
    desc: 'Revisi jika perlu, lalu website online.',
  },
];

export default function Steps() {
  return (
    <section id="alur">
      <div className="wrap">
        <SectionHead eyebrow="Cara pesan" title="Pesan dalam 3 langkah" />
        <div className="steps rv" id="steps">
          {STEPS.map((s, i) => (
            <div className="step" style={{ '--i': i } as CSSProperties} key={s.title}>
              <b>{i + 1}</b>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
