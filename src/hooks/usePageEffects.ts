import { useEffect } from 'react';
import { finePointer, reduceMotion } from '../lib/media';

export function usePageEffects(): void {
  useEffect(() => {
    const rv = Array.from(document.querySelectorAll('.rv'));
    const steps = document.getElementById('steps');
    let io: IntersectionObserver | undefined;
    let io2: IntersectionObserver | undefined;

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (es) => {
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add('in');
              io?.unobserve(e.target);
              if (e.target.id === 'steps') e.target.classList.add('on');
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
      );
      rv.forEach((el) => io?.observe(el));

      if (steps) {
        io2 = new IntersectionObserver(
          (es, o) => {
            es.forEach((e) => {
              if (e.isIntersecting) {
                steps.classList.add('on');
                steps.style.setProperty('--p', '1');
                o.disconnect();
              }
            });
          },
          { threshold: 0.4 },
        );
        io2.observe(steps);
      }
    } else {
      rv.forEach((el) => el.classList.add('in'));
      if (steps) {
        steps.classList.add('on');
        steps.style.setProperty('--p', '1');
      }
    }

    return () => {
      if (io) io.disconnect();
      if (io2) io2.disconnect();
    };
  }, []);

  useEffect(() => {
    const bar = document.getElementById('bar');
    const hd = document.querySelector('header');
    const b1 = document.querySelector<HTMLElement>('.b1');
    const b2 = document.querySelector<HTMLElement>('.b2');
    let tick = false;

    function onScroll() {
      const h = document.documentElement.scrollHeight - innerHeight;
      const y = scrollY;
      if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
      if (hd) hd.classList.toggle('stuck', y > 10);
      if (!reduceMotion) {
        if (b1) b1.style.marginTop = y * 0.12 + 'px';
        if (b2) b2.style.marginBottom = y * 0.08 + 'px';
      }
      tick = false;
    }

    function onScrollListener() {
      if (!tick) {
        tick = true;
        requestAnimationFrame(onScroll);
      }
    }

    addEventListener('scroll', onScrollListener, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScrollListener);
  }, []);

  useEffect(() => {
    if (!(finePointer && !reduceMotion)) return;
    const glow = document.getElementById('glow');
    const stage = document.getElementById('stage');

    function onMove(e: PointerEvent) {
      if (glow) {
        glow.style.opacity = '1';
        glow.style.transform = 'translate(' + e.clientX + 'px,' + e.clientY + 'px)';
      }
      if (stage) {
        const r = stage.getBoundingClientRect();
        stage.style.setProperty(
          '--mx',
          String(
            Number(((e.clientX - (r.left + r.width / 2)) / innerWidth).toFixed(3)) * 2,
          ),
        );
        stage.style.setProperty(
          '--my',
          String(
            Number(((e.clientY - (r.top + r.height / 2)) / innerHeight).toFixed(3)) * 2,
          ),
        );
      }
    }

    addEventListener('pointermove', onMove, { passive: true });
    const cleanups = Array.from(document.querySelectorAll<HTMLElement>('.mag')).map((m) => {
      const move = (e: PointerEvent) => {
        const r = m.getBoundingClientRect();
        m.style.transform =
          'translate(' +
          (e.clientX - r.left - r.width / 2) * 0.12 +
          'px,' +
          (e.clientY - r.top - r.height / 2) * 0.25 +
          'px)';
      };
      const leave = () => {
        m.style.transform = '';
      };
      m.addEventListener('pointermove', move);
      m.addEventListener('pointerleave', leave);
      return () => {
        m.removeEventListener('pointermove', move);
        m.removeEventListener('pointerleave', leave);
      };
    });

    return () => {
      removeEventListener('pointermove', onMove);
      cleanups.forEach((fn) => fn());
    };
  }, []);
}
