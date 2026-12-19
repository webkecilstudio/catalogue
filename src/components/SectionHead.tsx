import type { ReactNode } from 'react';

export default function SectionHead({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="rv mb-[clamp(28px,4vw,44px)] grid max-w-[700px] gap-3.5">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="text-[clamp(32px,5vw,58px)] font-extrabold">{title}</h2>
      {children ? <p className="max-w-[560px] text-[17px] text-muted">{children}</p> : null}
    </div>
  );
}
