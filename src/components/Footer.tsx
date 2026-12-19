import type { MouseEvent } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { LuArrowUp } from 'react-icons/lu';
import { PROMO_PRICE_NEW, PROMO_TITLE, rupiah } from '../config/promo';
import { reduceMotion } from '../lib/media';
import { WA_NUM } from '../lib/wa';

export default function Footer() {
  function backToTop(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-about">
            <a className="brand" href="#top" aria-label="websitekecil studio, ke atas">
              <img alt="" width="36" height="36" src={`${import.meta.env.BASE_URL}logo.jpg`} />
              <span>websitekecil studio</span>
            </a>
            <p>
              Website responsif untuk usaha kecil. {PROMO_TITLE} {rupiah(PROMO_PRICE_NEW)}.
            </p>
          </div>
          <nav className="foot-col" aria-label="Navigasi footer">
            <h3>Jelajahi</h3>
            <ul>
              <li>
                <a href="#paket">Paket</a>
              </li>
              <li>
                <a href="#alur">Cara pesan</a>
              </li>
              <li>
                <a href="#katalog">Katalog</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </nav>
          <div className="foot-col">
            <h3>Kontak</h3>
            <ul>
              <li>
                <a
                  className="foot-wa"
                  href={`https://wa.me/${WA_NUM}`}
                  target="_blank"
                  rel="noopener"
                >
                  <FaWhatsapp />
                  +62 823-1315-3539
                </a>
              </li>
            </ul>
            <p className="foot-note">Chat langsung lewat WhatsApp untuk tanya atau pesan.</p>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© {new Date().getFullYear()} websitekecil studio</span>
          <a className="foot-top" href="#top" onClick={backToTop}>
            Kembali ke atas
            <LuArrowUp />
          </a>
        </div>
      </div>
    </footer>
  );
}
