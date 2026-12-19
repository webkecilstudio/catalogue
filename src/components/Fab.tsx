import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';

const MSGS = [
  'Mau bikin website? Chat aja dulu.',
  'Tanya harga dan estimasi lewat chat.',
  'Punya ide? Ceritain ke aku.',
];

export default function Fab({ waHref }: { waHref: string }) {
  const [tip, setTip] = useState({ text: MSGS[0], show: false });

  useEffect(() => {
    let mi = 0;
    let interval: number | undefined;
    let hideTimer: number | undefined;

    function showTip() {
      const text = MSGS[mi++ % MSGS.length];
      setTip({ text, show: true });
      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => setTip((p) => ({ ...p, show: false })), 4200);
    }

    const start = setTimeout(() => {
      showTip();
      interval = setInterval(showTip, 12000);
    }, 3500);

    return () => {
      clearTimeout(start);
      clearInterval(interval);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <div className="fab">
      <a target="_blank" rel="noopener" href={waHref} aria-label="Chat WhatsApp">
        <FaWhatsapp />
      </a>
      <div className={`tip${tip.show ? ' show' : ''}`} id="tip">
        {tip.text}
      </div>
    </div>
  );
}
