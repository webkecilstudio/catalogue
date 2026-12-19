import { PROMO_PRICE_NEW, PROMO_TITLE, rupiah } from '../config/promo';

export const WA_NUM = '6282313153539';
export const WA_TYPE_DEFAULT = 'Website Produk';

export function waLink(type: string): string {
  const msg =
    type === 'Web Request'
      ? 'Halo, saya mau request website khusus. Idenya: '
      : `Halo, saya mau pesan website (${type}) ${PROMO_TITLE} ${rupiah(PROMO_PRICE_NEW)}. Bisa dibantu?`;
  return `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;
}

export const WA_REQUEST_HREF = `https://wa.me/${WA_NUM}?text=${encodeURIComponent(
  'Halo, saya mau request website khusus. Idenya: ',
)}`;
