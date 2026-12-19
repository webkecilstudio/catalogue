import { useState } from 'react';
import { LuMoon, LuSun } from 'react-icons/lu';
import Countdown from './Countdown';

function getTheme(): 'light' | 'dark' {
  const t = document.documentElement.getAttribute('data-theme');
  return t === 'light' || t === 'dark' ? t : 'light';
}

export default function Header({ waHref }: { waHref: string }) {
  const [theme, setTheme] = useState(getTheme);

  function toggleTheme() {
    const t = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    try {
      localStorage.setItem('wk-theme', t);
    } catch {}
    setTheme(t);
  }

  return (
    <header id="top">
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="websitekecil studio, ke atas">
          <img alt="Logo W" width="40" height="40" src={`${import.meta.env.BASE_URL}logo.jpg`} />
          <span>websitekecil studio</span>
        </a>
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
        </ul>
        <div className="nav-actions flex items-center gap-2.5 max-[480px]:gap-2">
          <button
            className="tg"
            id="tg"
            type="button"
            aria-label="Ganti mode cerah atau gelap"
            onClick={toggleTheme}
          >
            <LuSun className="sun" />
            <LuMoon className="moon" />
          </button>
          <Countdown href={waHref} />
        </div>
      </div>
    </header>
  );
}
