import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Package from './components/Package';
import Steps from './components/Steps';
import Catalog from './components/Catalog';
import Faq from './components/Faq';
import RequestCard from './components/RequestCard';
import FinalCta from './components/FinalCta';
import VisitorStats from './components/VisitorStats';
import Footer from './components/Footer';
import Fab from './components/Fab';
import { useCountUp } from './hooks/useCountUp';
import { usePageEffects } from './hooks/usePageEffects';
import { useVisitorCounter } from './hooks/useVisitorCounter';
import { reduceMotion } from './lib/media';
import { WA_TYPE_DEFAULT, waLink } from './lib/wa';

export default function App() {
  const [waType, setWaType] = useState(WA_TYPE_DEFAULT);
  const waHref = waLink(waType);
  const { total, chart } = useVisitorCounter();
  const displayVisitors = useCountUp(total, reduceMotion);
  const visitorText = Math.round(displayVisitors).toLocaleString('id-ID');

  usePageEffects();

  return (
    <>
      <div id="bar"></div>
      <div id="glow"></div>
      <Header waHref={waHref} />
      <main>
        <Hero waHref={waHref} visitorText={visitorText} pillVisible={total >= 1} />
        <Marquee />
        <Package waHref={waHref} />
        <Steps />
        <Catalog />
        {/* <TikTokSection /> */}
        <section className="closing" aria-label="Bantuan dan pemesanan">
          <div className="wrap">
            <div className="close-grid">
              <RequestCard />
              <Faq />
              <FinalCta waType={waType} setWaType={setWaType} waHref={waHref} />
            </div>
          </div>
        </section>
        <VisitorStats total={total} chart={chart} />
      </main>
      <Footer />
      <Fab waHref={waHref} />
    </>
  );
}
