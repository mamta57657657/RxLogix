import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { photos, type Photo } from '../media';
import { EditorialImage } from './EditorialImage';
import { cn } from '../utils/cn';

const stories: { photo: Photo; label: string; title: string; copy: string }[] = [
  { photo: photos.caseToSignal, label: 'Case to signal', title: 'Clarity emerges from complexity.', copy: 'Source reports become structured evidence, scientific review and a documented safety decision.' },
  { photo: photos.unifiedSafety, label: 'Unified platform', title: 'Every handoff, connected.', copy: 'Case management, reporting, signal and risk work from one shared operational picture.' },
  { photo: photos.humanAi, label: 'Human + AI', title: 'Intelligence with a human signature.', copy: 'Suggestions remain visible alongside sources, confidence, reviewer edits and final outcomes.' },
  { photo: photos.dataFoundation, label: 'Data foundation', title: 'One version of the truth.', copy: 'Governed safety data flows into downstream reporting and analysis with lineage intact.' },
  { photo: photos.molecularEvidence, label: 'Scientific evidence', title: 'Look closer. Decide better.', copy: 'Detailed evidence and medical context stay close to the people accountable for review.' },
  { photo: photos.globalSafety, label: 'Global mission', title: 'Safety without boundaries.', copy: 'Regional teams and partners stay aligned around public health and patient safety.' },
];

export function BrandGallery() {
  const [active, setActive] = useState(0);
  return <section aria-labelledby="visual-stories-title" className="relative overflow-hidden bg-[#061725] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
    <div className="pointer-events-none absolute left-1/2 top-0 h-px w-full -translate-x-1/2 bg-gradient-to-r from-transparent via-[#f36c21]/50 to-transparent"/>
    <div className="mx-auto max-w-[1600px]">
      <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
        <motion.div initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .7 }}>
          <div className="mb-5 flex items-center gap-3 text-[10px] font-extrabold uppercase tracking-[.2em] text-[#ffb17d]"><span className="h-px w-8 bg-current"/>Inside the safety ecosystem</div>
          <h2 id="visual-stories-title" className="max-w-4xl text-balance text-[clamp(2.8rem,5.5vw,6rem)] font-semibold leading-[.94] tracking-[-.065em]">Science. Systems.<br/><span className="text-[#ff9352]">Human judgement.</span></h2>
        </motion.div>
        <div className="max-w-sm lg:pb-2"><p className="text-sm leading-relaxed text-[#9db4c7]">Six perspectives on one connected mission. Hover, focus or tap a panel to bring its story forward.</p><div className="mt-5 flex gap-1.5" aria-hidden="true">{stories.map((_, i) => <span key={i} className={cn('h-1 rounded-full transition-all duration-500', active === i ? 'w-8 bg-[#f36c21]' : 'w-3 bg-white/15')}/>)}</div></div>
      </div>
      <motion.div initial={{ opacity: 0, y: 60, clipPath: 'inset(8% 0 8% 0 round 30px)' }} whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0% 0 round 30px)' }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .9, ease: [.22, 1, .36, 1] }} className="mt-12 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-5 [scrollbar-color:#f36c21_#0d263d] lg:h-[540px] lg:snap-none lg:overflow-visible lg:pb-0" role="group" aria-label="Expandable RxLogix visual stories">
        {stories.map((story, i) => <button key={story.label} onClick={() => setActive(i)} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} aria-pressed={active === i} aria-label={`Show ${story.label} visual story`} className={cn('group relative h-[390px] min-w-[82vw] shrink-0 snap-center overflow-hidden rounded-[24px] border text-left outline-offset-4 transition-[flex-grow,border-color,transform] duration-700 ease-out sm:min-w-[430px] lg:h-full lg:min-w-0 lg:flex-1 lg:snap-none', active === i ? 'border-[#f36c21]/60 lg:flex-[2.45]' : 'border-white/10 lg:flex-1 lg:hover:-translate-y-2')}>
          <EditorialImage photo={story.photo} className="absolute inset-0 h-full w-full" imageClassName={cn('transition duration-[1200ms]', active === i ? 'scale-105 saturate-100' : 'scale-100 grayscale-[55%] brightness-[.6] group-hover:grayscale-0')}/>
          <div className={cn('absolute inset-0 bg-gradient-to-t transition duration-700', active === i ? 'from-[#061725] via-[#061725]/15 to-transparent' : 'from-[#061725] via-[#061725]/35 to-[#061725]/10')}/>
          <div className="absolute left-5 top-5 flex items-center gap-2"><span className={cn('flex h-8 w-8 items-center justify-center rounded-full border text-[10px] font-bold backdrop-blur', active === i ? 'border-[#f36c21] bg-[#f36c21] text-white' : 'border-white/20 bg-black/10 text-white/70')}>0{i + 1}</span>{active === i && <span className="rounded-full border border-white/20 bg-black/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-white backdrop-blur">Visual story</span>}</div>
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3"><span className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#ffb17d]">{story.label}</span><ArrowUpRight className={cn('h-4 w-4 transition', active === i ? 'text-[#f36c21]' : 'text-white/40')}/></div>
            <h3 className={cn('mt-3 font-semibold leading-[1.04] tracking-[-.045em] text-white transition-all duration-500', active === i ? 'max-w-xl text-3xl sm:text-4xl' : 'max-w-[240px] text-xl')}>{story.title}</h3>
            <AnimatePresence mode="wait">{active === i && <motion.p key={story.label} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .3 }} className="mt-4 max-w-lg text-xs leading-relaxed text-[#c1d0dc] sm:text-sm">{story.copy}</motion.p>}</AnimatePresence>
          </div>
        </button>)}
      </motion.div>
    </div>
  </section>;
}
