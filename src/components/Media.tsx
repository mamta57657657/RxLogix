import { useEffect, useRef, useState } from 'react';
import { Captions, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import type { Module, Resource } from '../data';
import { filmPoster, filmUrl } from '../data';
import { Dialog } from './UI';
import { cn } from '../utils/cn';

export function BrandFilm({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [failed, setFailed] = useState(false);
  const transcript = ['Every safety decision begins with information.', 'RxLogix connects intake, case processing, reporting and signal review.', 'One governed foundation keeps context and evidence together.', 'AI supports the workflow. Qualified people make the decision.', 'You discover medicines. We power drug safety.'];
  return <Dialog open={open} onClose={onClose} title="RxLogix brand film" wide><div className="bg-[#081d31] p-3 pt-14 sm:p-5 sm:pt-14"><div className="relative aspect-video overflow-hidden rounded-xl bg-black">{!failed ? <video key={String(open)} className="h-full w-full object-contain" src={filmUrl} poster={filmPoster} controls autoPlay={open} playsInline preload="none" onError={() => setFailed(true)}><track kind="captions" src="/media/brand-film.vtt" srcLang="en" label="English" default/>Your browser does not support video. Read the transcript below.</video> : <div className="flex h-full items-center justify-center p-8 text-center text-sm text-[#b9c9d8]">The film could not be loaded. The complete transcript remains available below.</div>}</div><div className="grid gap-8 px-3 py-7 text-white sm:px-5 lg:grid-cols-[.8fr_1.2fr]"><div><div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.16em] text-[#ffb17d]"><Captions className="h-4 w-4"/>Transcript</div><h2 className="text-3xl font-semibold tracking-[-.04em]">You discover medicines.<br/>We power drug safety.</h2><p className="mt-4 text-xs leading-relaxed text-[#7f9bb1]">Film: Pavel Danilyuk / Pexels. Used as illustrative laboratory footage; no patient or customer data is shown.</p></div><ol className="space-y-3 text-sm leading-relaxed text-[#b9c9d8]">{transcript.map((line, i) => <li key={line} className="flex gap-3"><span className="text-[#f36c21]">0{i + 1}</span>{line}</li>)}</ol></div></div></Dialog>;
}

export function RecordingPlayer({ resource }: { resource: Resource }) {
  const [failed, setFailed] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  return <div><div className="relative aspect-video overflow-hidden rounded-[22px] bg-[#081d31] shadow-2xl">{resource.video && !failed ? <video className="h-full w-full object-contain" src={resource.video} poster={filmPoster} controls playsInline preload="none" onError={() => setFailed(true)}><track kind="captions" src="/media/session.vtt" srcLang="en" label="English" default/>Your browser does not support video.</video> : <div className="flex h-full flex-col items-center justify-center p-8 text-center text-white"><Captions className="mb-4 h-9 w-9 text-[#f36c21]"/><p className="max-w-md text-sm leading-relaxed text-[#b9c9d8]">This recording could not be loaded. Read the full session transcript instead.</p></div>}<span className="pointer-events-none absolute left-4 top-4 rounded-full bg-[#081d31]/80 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur">Recorded session · synthetic data</span></div><div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-[#718698]">Illustrative laboratory footage accompanies the transcript; no customer or patient data appears.</p><button onClick={() => setShowTranscript(!showTranscript)} className="min-h-11 rounded-full border border-[#c9d5df] px-5 text-xs font-bold text-[#102b46]" aria-expanded={showTranscript}>{showTranscript ? 'Hide' : 'Read'} transcript</button></div>{showTranscript && <div className="mt-5 rounded-2xl bg-[#f3f7fa] p-6"><h3 className="font-bold text-[#102b46]">Session transcript</h3><div className="mt-4 space-y-4 text-sm leading-relaxed text-[#526b7e]">{resource.transcript?.map((line) => <p key={line}>{line}</p>)}</div></div>}</div>;
}

export function AudioBrief({ resource }: { resource: Resource }) {
  const lines = resource.transcript || resource.body;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
  const indexRef = useRef(index);
  useEffect(() => { indexRef.current = index; }, [index]);
  useEffect(() => () => { if (supported) window.speechSynthesis.cancel(); }, [supported]);
  const speak = (at: number) => {
    if (!supported) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(lines[at]);
    utterance.rate = .96;
    utterance.onend = () => { if (indexRef.current === at) { if (at < lines.length - 1) { setIndex(at + 1); indexRef.current = at + 1; speak(at + 1); } else setPlaying(false); } };
    window.speechSynthesis.speak(utterance);
  };
  const toggle = () => {
    if (!supported) return;
    if (playing) { window.speechSynthesis.pause(); setPlaying(false); }
    else if (window.speechSynthesis.paused) { window.speechSynthesis.resume(); setPlaying(true); }
    else { setPlaying(true); speak(index); }
  };
  const seek = (next: number) => { if (supported) window.speechSynthesis.cancel(); setIndex(next); indexRef.current = next; if (playing) speak(next); };
  return <div className="rounded-[24px] bg-[#0b2339] p-6 text-white sm:p-9"><div className="flex items-center gap-3 text-xs font-bold text-[#ffb17d]"><Volume2 className="h-5 w-5"/>Browser-narrated audio brief</div><div className="mt-8 flex items-center gap-5"><button onClick={toggle} disabled={!supported} className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#f36c21] text-white transition hover:scale-105 disabled:opacity-40" aria-label={playing ? 'Pause narration' : 'Play narration'}>{playing ? <Pause/> : <Play className="ml-1"/>}</button><div className="min-w-0 flex-1"><input type="range" min="0" max={lines.length - 1} step="1" value={index} onChange={(e) => seek(Number(e.target.value))} className="w-full accent-[#f36c21]" aria-label="Narration transcript position"/><div className="mt-2 flex justify-between text-[11px] text-[#9db4c7]"><span>Paragraph {index + 1} of {lines.length}</span><span>{resource.duration} full brief</span></div></div></div>{!supported && <p className="mt-5 text-sm text-[#ffb17d]">Audio narration is not supported in this browser. The complete transcript is below.</p>}<div className="mt-8 space-y-4">{lines.map((line, i) => <button key={line} onClick={() => seek(i)} className={cn('block w-full rounded-xl p-4 text-left text-sm leading-relaxed transition', i === index ? 'bg-white/10 text-white' : 'text-[#9db4c7] hover:bg-white/5')} aria-current={i === index ? 'true' : undefined}><span className="mr-3 text-[10px] font-bold text-[#f36c21]">0{i + 1}</span>{line}</button>)}</div><p className="mt-6 text-[11px] leading-relaxed text-[#6f8ba2]">This local narration uses your browser’s speech engine; it is not presented as a recorded guest voice. Select any paragraph to seek.</p></div>;
}

export function GuidedTour({ module }: { module: Module }) {
  const scenes = module.workflow.map((step, i) => ({ title: step, caption: i === 0 ? module.problem : i === module.workflow.length - 1 ? module.nextAction : `${step}: ${module.capabilities[Math.min(i, module.capabilities.length - 1)]}.` }));
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const duration = 75;
  const current = Math.min(scenes.length - 1, Math.floor(time / (duration / scenes.length)));
  useEffect(() => { if (!playing) return; const timer = window.setInterval(() => setTime((old) => { if (old >= duration) { setPlaying(false); return duration; } return Math.min(duration, old + .25); }), 250); return () => window.clearInterval(timer); }, [playing]);
  return <div className="overflow-hidden rounded-[24px] border border-[#dce5eb] bg-white"><div className="grid lg:grid-cols-[.8fr_1.2fr]"><div className="bg-[#f3f7fa] p-6 sm:p-8"><div className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#d65715]">75-second guided product tour</div><div className="mt-8 space-y-2">{scenes.map((scene, i) => <button key={scene.title} onClick={() => setTime(i * (duration / scenes.length))} className={cn('flex w-full items-center gap-3 rounded-xl p-3 text-left transition', current === i ? 'bg-white shadow-sm' : 'hover:bg-white/60')}><span className={cn('flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold', current === i ? 'bg-[#f36c21] text-white' : 'bg-[#dce5eb] text-[#526b7e]')}>{i + 1}</span><span className={cn('text-sm font-bold', current === i ? 'text-[#102b46]' : 'text-[#718698]')}>{scene.title}</span></button>)}</div></div><div className="flex min-h-[320px] flex-col justify-between p-7 sm:p-10"><div><div className="mb-4 text-xs font-bold text-[#8ba0b1]">Scene {current + 1} / {scenes.length}</div><h3 className="text-3xl font-semibold tracking-[-.04em] text-[#102b46]">{scenes[current].title}</h3><p className="mt-5 text-base leading-relaxed text-[#526b7e]">{scenes[current].caption}</p><div className="mt-6 inline-flex rounded-full bg-[#fff4ed] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#a84718]">Caption {current + 1} · transcript built into tour</div></div><div className="mt-8"><input type="range" min="0" max={duration} step=".25" value={time} onChange={(e) => setTime(Number(e.target.value))} className="w-full accent-[#f36c21]" aria-label="Product tour position in seconds"/><div className="mt-4 flex items-center justify-between"><div className="flex gap-2"><button onClick={() => { if (time >= duration) setTime(0); setPlaying(!playing); }} className="flex h-11 w-11 items-center justify-center rounded-full bg-[#102b46] text-white" aria-label={playing ? 'Pause tour' : 'Play tour'}>{playing ? <Pause className="h-4 w-4"/> : <Play className="ml-0.5 h-4 w-4"/>}</button><button onClick={() => { setTime(0); setPlaying(false); }} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9d5df] text-[#102b46]" aria-label="Restart tour"><RotateCcw className="h-4 w-4"/></button></div><span className="text-xs font-semibold tabular-nums text-[#61788b]">{Math.floor(time)}s / {duration}s</span></div></div></div></div></div>;
}
