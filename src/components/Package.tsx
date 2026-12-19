import { FaWhatsapp } from 'react-icons/fa6';
import {
  PROMO_PRICE_NEW,
  PROMO_PRICE_OLD,
  PROMO_TITLE,
  rupiah,
} from '../config/promo';
import SectionHead from './SectionHead';

export default function Package({ waHref }: { waHref: string }) {
  return (
    <section id="paket">
      <div className="wrap">
        <SectionHead eyebrow="Paket" title="Satu paket, isinya jelas" />
        <div className="rv grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-[clamp(22px,4vw,48px)] rounded-[28px] bg-card p-[clamp(22px,3.4vw,40px)] shadow-[inset_0_0_0_1px_var(--line)] max-[760px]:grid-cols-1">
          <div className="pkg-l">
            <h3>{PROMO_TITLE}</h3>
            <div className="price seq">
              <span className="was">{rupiah(PROMO_PRICE_OLD)}</span>
              <b>{rupiah(PROMO_PRICE_NEW)}</b>
            </div>
            <p className="sub">Harga spesial akhir tahun</p>
            <a className="btn lg ping mag" target="_blank" rel="noopener" href={waHref}>
              <FaWhatsapp />
              Pesan paket ini
            </a>
          </div>
          <div className="pkg-r">
            <div>
              <h4>Sudah termasuk</h4>
              <ul className="pkg-in">
                <li>Website dari desain pilihanmu di katalog</li>
                <li>Teks, foto, dan logo sesuai usahamu</li>
                <li>Tombol WhatsApp langsung ke nomormu</li>
                <li>Tampil responsif di HP dan komputer</li>
                <li>Online 1 tahun + perbaikan error kecil gratis</li>
                <li>2x revisi</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
