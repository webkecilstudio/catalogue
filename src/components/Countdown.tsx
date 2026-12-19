import { useEffect, useRef, useState } from 'react';
import { LuTimer } from 'react-icons/lu';
import { PROMO_DURATION_HOURS, PROMO_START } from '../config/promo';

const DUR = PROMO_DURATION_HOURS * 3600 * 1000;
const START = PROMO_START.getTime();

interface CountdownState {
  h: string;
  m: string;
  s: string;
  hot: boolean;
}

function p(n: number): string {
  return n < 10 ? '0' + n : '' + n;
}

function calc(): CountdownState {
  const el = Date.now() - START;
  const left = el < 0 ? DUR : DUR - (el % DUR);
  const t = Math.ceil(left / 1000);
  return {
    h: p(Math.floor(t / 3600)),
    m: p(Math.floor((t % 3600) / 60)),
    s: p(t % 60),
    hot: t < 3600,
  };
}

export default function Countdown({ href }: { href: string }) {
  const [cd, setCd] = useState<CountdownState>(calc);
  const [popKey, setPopKey] = useState(() => (cd.s === '00' ? 0 : 1));
  const curRef = useRef(cd);

  useEffect(() => {
    const id = setInterval(() => {
      const next = calc();
      if (next.s !== curRef.current.s) {
        curRef.current = next;
        setCd(next);
        setPopKey((k) => k + 1);
      }
    }, 250);
    return () => clearInterval(id);
  }, []);

  return (
    <a
      className={`btn sm cdbtn${cd.hot ? ' hot' : ''}`}
      target="_blank"
      rel="noopener"
      href={href}
    >
      <span className="cd-t">
        Pesan<span className="x"> sekarang</span>
      </span>
      <span className="cd" role="timer" aria-label="Diskon habis dalam">
        <i className="cd-sep"></i>
        <LuTimer className="cd-ic" />
        <span className="cd-w">
          <em className="cd-l">
            <span className="l1">Diskon berakhir dalam</span>
            <span className="l2">Sisa waktu</span>
          </em>
          <b>
            <span data-h={cd.h}>{cd.h}</span>:<span data-m={cd.m}>{cd.m}</span>:
            <span key={popKey} className={popKey > 0 ? 'sc pop' : 'sc'} data-s={cd.s}>
              {cd.s}
            </span>
          </b>
        </span>
      </span>
    </a>
  );
}
