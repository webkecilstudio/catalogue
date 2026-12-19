import { useEffect, useState } from 'react';
import type { VisitorChart } from '../hooks/useVisitorCounter';

function fmt(v: number): string {
  return Math.round(v).toLocaleString('id-ID');
}

export default function VisitorStats({
  total,
  chart,
}: {
  total: number;
  chart: VisitorChart | null;
}) {
  const [barsOn, setBarsOn] = useState(false);

  useEffect(() => {
    if (!chart) return;
    setBarsOn(false);
    let r1 = 0;
    let r2 = 0;
    r1 = requestAnimationFrame(() => {
      r2 = requestAnimationFrame(() => setBarsOn(true));
    });
    return () => {
      cancelAnimationFrame(r1);
      cancelAnimationFrame(r2);
    };
  }, [chart]);

  return (
    <section className="stats" id="statistik" hidden={!chart}>
      <div className="wrap">
        <div className="scard rv">
          <div className="s-head">
            <div className="s-main">
              <span className="s-k">Statistik pengunjung</span>
              <div className="s-total">
                <b id="sTotal">{fmt(total)}</b>
                <span>total pengunjung</span>
              </div>
            </div>
            <div className="s-mini">
              <div>
                <b id="sToday">{fmt(chart ? chart.today : 0)}</b>
                <span>hari ini</span>
              </div>
              <div>
                <b id="sWeek">{fmt(chart ? chart.sum : 0)}</b>
                <span>7 hari terakhir</span>
              </div>
            </div>
          </div>
          <div className="s-chart" id="sChart" role="img" aria-label="Grafik pengunjung 7 hari terakhir">
            {chart &&
              chart.items.map((it, i) => (
                <div key={i} className={`s-col${it.now ? ' now' : ''}`}>
                  <span className="s-v">{fmt(it.value)}</span>
                  <div className="s-track">
                    <div
                      className={`s-bar${it.zero ? ' z' : ''}`}
                      data-h={it.pct}
                      style={barsOn ? { height: `${it.pct}%` } : undefined}
                    ></div>
                  </div>
                  <span className="s-d">
                    {it.dayName}
                    <br />
                    {it.date}
                  </span>
                </div>
              ))}
          </div>
          <p className="s-note" id="sNote">
            {chart && !chart.hasEstimate
              ? 'Grafik menampilkan data kunjungan aktual.'
              : 'Zona waktu WIB.'}
          </p>
        </div>
      </div>
    </section>
  );
}
