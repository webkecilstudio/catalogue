export const PROMO_TITLE = 'Promo Spesial Akhir Tahun';
export const PROMO_PRICE_OLD = 349000;
export const PROMO_PRICE_NEW = 199000;
export const PROMO_DURATION_HOURS = 72;
export const PROMO_START = new Date(2026, 11, 15, 0, 0, 0);

export function rupiah(value: number): string {
  return 'Rp' + Math.round(value).toLocaleString('id-ID');
}

export function rupiahRibu(value: number): string {
  return 'Rp' + Math.round(value / 1000) + ' ribu';
}
