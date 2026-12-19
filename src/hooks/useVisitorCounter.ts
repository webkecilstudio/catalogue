import { useEffect, useRef, useState } from 'react';

const NS = 'websitekecil-studio';
const KEY = 'visitors';
const API = 'https://abacus.jasoncameron.dev/';
const FLAG = 'wk-counted';
const MIN = 1;
const BASE = 1140;
const ESTIMATES = [27, 31, 25, 33, 29, 30, 30];
const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

export interface VisitorChartItem {
  value: number;
  pct: number;
  zero: boolean;
  now: boolean;
  dayName: string;
  date: number;
}

export interface VisitorChart {
  items: VisitorChartItem[];
  sum: number;
  today: number;
  hasEstimate: boolean;
}

interface ApiResponse {
  value?: unknown;
}

function p2(n: number): string {
  return n < 10 ? '0' + n : '' + n;
}

function day(offset: number): Date {
  return new Date(Date.now() + 7 * 36e5 - offset * 864e5);
}

function dayKey(offset: number): string {
  const t = day(offset);
  return 'd-' + t.getUTCFullYear() + '-' + p2(t.getUTCMonth() + 1) + '-' + p2(t.getUTCDate());
}

function api(op: string, key: string): Promise<ApiResponse> {
  const controller = window.AbortController ? new AbortController() : null;
  const timeout = setTimeout(() => {
    if (controller) controller.abort();
  }, 7000);
  return fetch(API + op + '/' + NS + '/' + key, {
    signal: controller ? controller.signal : undefined,
  }).then(
    (r) => {
      clearTimeout(timeout);
      if (r.status === 404) return { value: 0 };
      if (!r.ok) throw 0;
      return r.json() as Promise<ApiResponse>;
    },
    (e) => {
      clearTimeout(timeout);
      throw e;
    },
  );
}

function seen(): boolean {
  try {
    return !!sessionStorage.getItem(FLAG);
  } catch {
    return false;
  }
}

function mark(): void {
  try {
    sessionStorage.setItem(FLAG, '1');
  } catch {}
}

async function loadChart(total: number): Promise<VisitorChart | null> {
  if (!(total >= MIN)) return null;
  const days: number[] = [];
  for (let i = 6; i >= 0; i--) days.push(i);
  const vals = await Promise.all(
    days.map((k) =>
      api('get', dayKey(k)).then(
        (r) => Number(r.value) || 0,
        () => null,
      ),
    ),
  );
  let hasEstimate = false;
  const mapped = vals.map((v, idx) => {
    if (v === null || v === 0) {
      hasEstimate = true;
      return ESTIMATES[idx];
    }
    return v;
  });
  const max = Math.max(...mapped.map((v) => v || 0), 1);
  let sum = 0;
  const items = mapped.map((v, idx) => {
    const t = day(days[idx]);
    const v0 = v || 0;
    sum += v0;
    return {
      value: v0,
      pct: Math.max(3, (v0 / max) * 100),
      zero: v0 === 0,
      now: days[idx] === 0,
      dayName: DAY_NAMES[t.getUTCDay()],
      date: t.getUTCDate(),
    };
  });
  return {
    items,
    sum,
    today: mapped[mapped.length - 1] || 0,
    hasEstimate,
  };
}

export function useVisitorCounter(): { total: number; chart: VisitorChart | null } {
  const [total, setTotal] = useState(0);
  const [chart, setChart] = useState<VisitorChart | null>(null);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    let cancelled = false;

    const isLocal =
      location.protocol === 'file:' || /^(localhost|127\.|0\.0\.0\.0)/.test(location.hostname);
    const isNew = !seen() && !isLocal;
    const dh = isNew ? api('hit', dayKey(0)).catch(() => {}) : null;

    (async () => {
      try {
        const d = await api(isNew ? 'hit' : 'get', KEY);
        if (cancelled) return;
        if (isNew) mark();
        const raw = Number(d.value);
        if (!isFinite(raw) || raw < 0) return;
        const finalTotal = raw + BASE;
        setTotal(finalTotal);
        if (dh) await dh;
        if (cancelled) return;
        const data = await loadChart(finalTotal);
        if (!cancelled && data) setChart(data);
      } catch {}
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return { total, chart };
}
