import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, ChevronRight, Menu, X } from 'lucide-react';
import { type AnchorHTMLAttributes, type ReactNode, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { Module } from '../data';
import { photos, photoForPath, type Photo } from '../media';
import { EditorialImage } from './EditorialImage';
import { cn } from '../utils/cn';

export const localize = (to: string, pathname: string) => {
  if (!to.startsWith('/') || to.startsWith('//')) return to;
  const ja = pathname === '/ja' || pathname.startsWith('/ja/');
  const clean = to.replace(/^\/ja(?=\/|$)/, '') || '/';
  return ja ? (clean === '/' ? '/ja' : `/ja${clean}`) : clean;
};

export function AppLink({ to, children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { to: string; children: ReactNode }) {
  const { pathname } = useLocation();
  const href = localize(to, pathname);
  if (!to.startsWith('/')) return <a href={to} {...props}>{children}</a>;
  return <Link to={href} {...props}>{children}</Link>;
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="RxLogix home">
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-hidden="true">
        <rect width="36" height="36" rx="10" fill="#F36C21" />
        <path d="M9.5 25V11h7.1c4 0 6.2 1.8 6.2 5 0 2.2-1.1 3.8-3.2 4.5L26 25h-5.2l-5.2-3.8h-2V25h-4.1Zm4.1-7.2h2.5c1.5 0 2.3-.6 2.3-1.7 0-1.1-.8-1.7-2.3-1.7h-2.5v3.4Z" fill="white"/>
        <path d="m23.4 10.7 4.2 4.2m0-4.2-4.2 4.2" stroke="#FFD7BD" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
      {!compact && <span className={cn('text-[22px] font-bold tracking-[-0.055em]', light ? 'text-white' : 'text-[#102B46]')}>RxLogix</span>}
    </span>
  );
}

export function Button({ to, children, variant = 'primary', className, onClick, type, disabled, ariaLabel }: {
  to?: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'light' | 'ghost' | 'dark';
  className?: string; onClick?: () => void; type?: 'button' | 'submit'; disabled?: boolean; ariaLabel?: string;
}) {
  const styles = cn(
    'rx-button rx-focus-ring group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold tracking-[-0.01em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f36c21] disabled:cursor-not-allowed disabled:opacity-50',
    variant === 'primary' && 'bg-[#d65715] text-white shadow-[0_8px_24px_rgba(183,71,18,.22)] hover:-translate-y-0.5 hover:bg-[#b84712] hover:shadow-[0_12px_30px_rgba(183,71,18,.3)]',
    variant === 'secondary' && 'border border-[#c9d5df] bg-white text-[#102b46] hover:-translate-y-0.5 hover:border-[#102b46]',
    variant === 'light' && 'bg-white text-[#102b46] shadow-lg hover:-translate-y-0.5 hover:bg-[#fff4ed]',
    variant === 'dark' && 'bg-[#102b46] text-white hover:-translate-y-0.5 hover:bg-[#193e61]',
    variant === 'ghost' && 'text-[#102b46] hover:bg-[#edf3f7]',
    className,
  );
  const content = <>{children}<ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" /></>;
  if (to) return <AppLink to={to} className={styles} aria-label={ariaLabel}>{content}</AppLink>;
  return <button type={type || 'button'} onClick={onClick} className={styles} disabled={disabled} aria-label={ariaLabel}>{content}</button>;
}

export function Reveal({ children, className, delay = 0, direction = 'up' }: { children: ReactNode; className?: string; delay?: number; direction?: 'up' | 'left' | 'right' | 'scale' }) {
  const reduce = useReducedMotion();
  const initial = reduce ? { opacity: 1 } : direction === 'left' ? { opacity: 0, x: -48, rotate: -1 } : direction === 'right' ? { opacity: 0, x: 48, rotate: 1 } : direction === 'scale' ? { opacity: 0, scale: .9 } : { opacity: 0, y: 44 };
  return <motion.div className={className} initial={initial} whileInView={{ opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .72, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <div className={cn('mb-5 flex items-center gap-3 text-[11px] font-extrabold uppercase tracking-[.2em]', light ? 'text-[#ffb17d]' : 'text-[#d65715]')}><span className="h-px w-7 bg-current" />{children}</div>;
}

export function SectionIntro({ eyebrow, title, copy, light = false, align = 'left' }: { eyebrow: string; title: ReactNode; copy?: string; light?: boolean; align?: 'left' | 'center' }) {
  return <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
    <Reveal><div className={cn(align === 'center' && 'flex justify-center')}><Eyebrow light={light}>{eyebrow}</Eyebrow></div>
      <h2 className={cn('text-balance text-[clamp(2.25rem,5vw,4.6rem)] font-semibold leading-[1.02] tracking-[-.055em]', light ? 'text-white' : 'text-[#102b46]')}>{title}</h2>
      {copy && <p className={cn('mt-6 max-w-2xl text-lg leading-relaxed', align === 'center' && 'mx-auto', light ? 'text-[#b9c9d8]' : 'text-[#526b7e]')}>{copy}</p>}
    </Reveal>
  </div>;
}

export function Breadcrumbs({ items, light = false }: { items: { label: string; to?: string }[]; light?: boolean }) {
  return <nav aria-label="Breadcrumb" className={cn('mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold', light ? 'text-[#a9bdcf]' : 'text-[#61788b]')}>
    <AppLink to="/" className="hover:text-[#f36c21]">Home</AppLink>
    {items.map((item) => <span key={item.label} className="flex items-center gap-2"><ChevronRight className="h-3 w-3" aria-hidden="true" />{item.to ? <AppLink to={item.to} className="hover:text-[#f36c21]">{item.label}</AppLink> : <span aria-current="page" className={light ? 'text-white' : 'text-[#102b46]'}>{item.label}</span>}</span>)}
  </nav>;
}

export function PageHero({ eyebrow, title, copy, breadcrumbs, children, dark = false, image }: { eyebrow: string; title: ReactNode; copy: string; breadcrumbs: { label: string; to?: string }[]; children?: ReactNode; dark?: boolean; image?: Photo }) {
  const { pathname } = useLocation();
  const photo = image || photoForPath(pathname);
  return <section className={cn('rx-page-hero relative overflow-hidden px-5 pb-20 pt-12 sm:px-8 lg:px-12 lg:pb-24', dark ? 'bg-[#081d31] text-white' : 'bg-[#f3f7fa]')}>
    <div className="pointer-events-none absolute -right-40 -top-64 h-[600px] w-[600px] rounded-full bg-[#f36c21]/10 blur-3xl" />
    <div className="relative mx-auto max-w-[1440px]">
      <Breadcrumbs items={breadcrumbs} light={dark} />
      <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_.8fr]">
        <Reveal><Eyebrow light={dark}>{eyebrow}</Eyebrow><h1 className={cn('max-w-5xl text-balance text-[clamp(3rem,7vw,6.8rem)] font-semibold leading-[.95] tracking-[-.065em]', dark ? 'text-white' : 'text-[#102b46]')}>{title}</h1></Reveal>
        <Reveal delay={.12}><p className={cn('max-w-xl text-lg leading-relaxed lg:pb-2', dark ? 'text-[#b9c9d8]' : 'text-[#526b7e]')}>{copy}</p>{children && <div className="mt-7">{children}</div>}</Reveal>
      </div>
      <motion.figure initial={{ opacity: 0, y: 42, clipPath: 'inset(0 0 100% 0 round 28px)' }} animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 28px)' }} transition={{ duration: .85, delay: .18, ease: [.22, 1, .36, 1] }} className="rx-editorial-frame group relative mt-12 lg:mt-16">
        <EditorialImage photo={photo} eager className="h-[250px] rounded-[28px] sm:h-[340px] lg:h-[430px]" imageClassName="scale-[1.02] group-hover:scale-[1.06]">
          <div className="absolute inset-0 bg-gradient-to-t from-[#061521]/85 via-[#061521]/5 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-6 text-white sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <figcaption className="max-w-xl text-xl font-semibold leading-tight tracking-[-.035em] sm:text-2xl">{photo.caption}</figcaption>
            <span className="w-fit rounded-full border border-white/20 bg-[#081d31]/35 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.15em] backdrop-blur-md">RxLogix · Safety in context</span>
          </div>
        </EditorialImage>
      </motion.figure>
    </div>
  </section>;
}

export function Dialog({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement;
    const old = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => panel.current?.querySelector<HTMLElement>('button, a, input, select, textarea, video, [tabindex="0"]')?.focus(), 80);
    const key = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Tab' && panel.current) {
        const focusable = Array.from(panel.current.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), video[controls], [tabindex="0"]'));
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', key);
    return () => { window.clearTimeout(timer); document.body.style.overflow = old; document.removeEventListener('keydown', key); previous?.focus(); };
  }, [open, onClose]);
  return <AnimatePresence>{open && <motion.div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061521]/80 p-3 backdrop-blur-md sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <motion.div ref={panel} role="dialog" aria-modal="true" aria-label={title} className={cn('relative max-h-[92vh] w-full overflow-y-auto rounded-[24px] bg-white shadow-2xl', wide ? 'max-w-6xl' : 'max-w-2xl')} initial={{ opacity: 0, y: 32, scale: .96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: .98 }} transition={{ duration: .3, ease: [.22, 1, .36, 1] }}>
      <button onClick={onClose} className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-[#102b46]/85 text-white backdrop-blur transition hover:bg-[#f36c21]" aria-label={`Close ${title}`}><X className="h-5 w-5" /></button>
      {children}
    </motion.div>
  </motion.div>}</AnimatePresence>;
}

export function ModuleVisual({ module, compact = false }: { module: Module; compact?: boolean }) {
  return <div className="overflow-hidden rounded-[22px] border border-white/10 bg-[#0d263d] text-white shadow-[0_30px_90px_rgba(4,19,32,.28)]" aria-label={`${module.name} synthetic product example`}>
    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
      <div className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#f36c21]"/><span className="text-xs font-bold">{module.name}</span></div>
      <span className="rounded-full border border-white/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-[#9db4c7]">Synthetic data</span>
    </div>
    <div className={cn('grid', !compact && 'lg:grid-cols-[150px_1fr]')}>
      {!compact && <div className="hidden border-r border-white/10 p-4 lg:block"><div className="mb-5 text-[9px] font-bold uppercase tracking-[.18em] text-[#6f8ba2]">Workflow</div>{module.workflow.map((step, index) => <div key={step} className="relative mb-4 flex items-center gap-2 text-[11px] text-[#9db4c7]"><span className={cn('flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[9px]', index === 1 ? 'bg-[#f36c21] text-white' : 'bg-white/5')}>{index + 1}</span>{step}</div>)}</div>}
      <div className="p-5 sm:p-7">
        <div className="mb-5 flex items-start justify-between gap-3"><div><div className="mb-1 text-[10px] font-bold uppercase tracking-[.14em] text-[#7f9bb1]">Active workspace</div><h3 className="text-base font-semibold sm:text-lg">{module.exampleTitle}</h3></div><span className="mt-1 h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-[#5dd6a0]" /></div>
        <div className="space-y-2.5">{module.exampleRows.map((row, i) => <motion.div key={row.label} initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="grid gap-1 rounded-xl border border-white/[.07] bg-white/[.035] px-4 py-3 sm:grid-cols-[130px_1fr] sm:items-center sm:gap-4"><span className="text-[10px] font-semibold uppercase tracking-wider text-[#7f9bb1]">{row.label}</span><span className={cn('text-xs font-medium leading-relaxed sm:text-[13px]', row.tone === 'orange' && 'text-[#ffb17d]', row.tone === 'green' && 'text-[#7de0b2]', row.tone === 'blue' && 'text-[#9ccff2]')}>{row.value}</span></motion.div>)}</div>
        <div className="mt-5 flex gap-3 rounded-xl bg-[#f36c21]/10 p-4 text-xs leading-relaxed text-[#ffd3b8]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-[#f36c21]"/><span><strong className="text-white">Next: </strong>{module.nextAction}</span></div>
      </div>
    </div>
  </div>;
}

export function ClosingCta({ onDemo, title = 'See your safety workflow in RxLogix.' }: { onDemo: () => void; title?: string }) {
  return <section className="px-5 py-8 sm:px-8 lg:px-12"><Reveal direction="scale" className="mx-auto max-w-[1440px]"><div className="relative isolate overflow-hidden rounded-[30px] bg-[#d65715] px-7 py-14 text-white sm:px-12 lg:px-20 lg:py-20"><EditorialImage photo={photos.labTeam} className="absolute inset-0 -z-20 h-full w-full rounded-none" imageClassName="object-[70%_center]"/><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#b84712_0%,rgba(184,71,18,.96)_42%,rgba(8,29,49,.55)_100%)]"/><div className="relative grid items-end gap-8 lg:grid-cols-[1fr_auto]"><div><div className="mb-5 text-[11px] font-extrabold uppercase tracking-[.2em] text-[#ffe0cc]">Your next step</div><h2 className="max-w-4xl text-balance text-[clamp(2.5rem,5vw,5rem)] font-semibold leading-[.98] tracking-[-.06em]">{title}</h2></div><Button onClick={onDemo} variant="light" className="w-full sm:w-auto">Request a demo</Button></div></div></Reveal></section>;
}

export { Menu };
