import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, Globe2, Search, X, Menu as MenuIcon, ShieldCheck } from 'lucide-react';
import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { domains, modules, resources } from '../data';
import { useDemo } from './Demo';
import { BrandGallery } from './BrandGallery';
import { SiteExperience } from './SiteExperience';
import { AppLink, Button, Dialog, Logo } from './UI';
import { cn } from '../utils/cn';

type MenuName = 'Platform' | 'Solutions' | 'Interact' | 'Company' | null;
const interactLinks = [
  ['All resources', '/interact'], ['Case studies', '/case-studies'], ['Webinars', '/webinars'], ['Events', '/events'], ['Podcasts', '/podcasts'], ['Insights', '/insights'], ['Publications', '/publications'], ['News', '/news'],
];
const companyLinks = [
  ['About RxLogix', '/company'], ['Why RxLogix', '/why-rxlogix'], ['Build vs. Buy', '/build-vs-buy'], ['Ownership costs', '/ownership-costs'], ['ROI', '/roi'], ['Regulatory adoption', '/regulatory-adoption'], ['Innovation', '/innovation'], ['Trust Center', '/trust'], ['Leadership', '/leadership'], ['Locations', '/locations'], ['Careers', '/careers'], ['Partners', '/partners'], ['Contact', '/contact'],
];

function PlatformMenu({ close }: { close: () => void }) {
  const groups = ['PV Case Management', 'PV Reports', 'PV Signal', 'Shared data'];
  return <div className="grid grid-cols-4 gap-7 p-7">
    {groups.map((group) => <div key={group}><div className="mb-4 flex items-center justify-between border-b border-[#e3eaf0] pb-3 text-[10px] font-extrabold uppercase tracking-[.15em] text-[#d65715]">{group}<span className="text-[#8ba0b1]">{modules.filter((m) => m.group === group).length}</span></div><div className="space-y-1">{modules.filter((m) => m.group === group).map((module) => <AppLink key={module.slug} to={`/platform/${module.slug}`} onClick={close} className="group block rounded-lg px-3 py-2.5 transition hover:bg-[#f3f7fa]"><span className="block text-sm font-bold text-[#102b46] group-hover:text-[#d65715]">{module.name}</span><span className="mt-0.5 block text-[11px] leading-snug text-[#6c8293]">{module.tagline}</span></AppLink>)}</div></div>)}
    <div className="col-span-4 flex items-center justify-between border-t border-[#e3eaf0] pt-5"><div><AppLink to="/platform" onClick={close} className="mr-5 text-sm font-bold text-[#102b46] hover:text-[#d65715]">Explore all 14 modules</AppLink><AppLink to="/platform/architecture" onClick={close} className="text-sm font-bold text-[#102b46] hover:text-[#d65715]">See the architecture</AppLink></div><span className="text-xs text-[#718698]">3 core products · 14 modules · 1 data foundation</span></div>
  </div>;
}

function SimpleMenu({ type, close }: { type: Exclude<MenuName, null | 'Platform'>; close: () => void }) {
  const items = type === 'Solutions' ? domains.map((d) => [d.name, `/solutions/${d.slug}`, d.summary]) : type === 'Interact' ? interactLinks.map(([a, b]) => [a, b, '']) : companyLinks.map(([a, b]) => [a, b, '']);
  return <div className={cn('p-6', type === 'Solutions' ? 'grid grid-cols-2 gap-2' : 'grid grid-cols-2 gap-x-8 gap-y-1')}>
    {items.map(([label, to, copy]) => <AppLink key={to} to={to} onClick={close} className="group rounded-xl px-4 py-3 transition hover:bg-[#f3f7fa]"><span className="block text-sm font-bold text-[#102b46] group-hover:text-[#d65715]">{label}</span>{copy && <span className="mt-1 block text-xs leading-relaxed text-[#6c8293]">{copy}</span>}</AppLink>)}
    {type === 'Solutions' && <AppLink to="/solutions" onClick={close} className="col-span-2 mt-3 border-t border-[#e3eaf0] pt-4 text-sm font-bold text-[#d65715]">View the domain directory →</AppLink>}
  </div>;
}

function Header() {
  const [menu, setMenu] = useState<MenuName>(null);
  const [mobile, setMobile] = useState(false);
  const [mobilePlatform, setMobilePlatform] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openDemo } = useDemo();
  const headerRef = useRef<HTMLElement>(null);
  const ja = location.pathname === '/ja' || location.pathname.startsWith('/ja/');
  const close = useCallback(() => setMenu(null), []);
  useEffect(() => { setMenu(null); setMobile(false); }, [location.pathname]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(null); setMobile(false); } };
    const click = (e: MouseEvent) => { if (headerRef.current && !headerRef.current.contains(e.target as Node)) setMenu(null); };
    document.addEventListener('keydown', key); document.addEventListener('mousedown', click);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('mousedown', click); };
  }, []);
  useEffect(() => { document.body.style.overflow = mobile ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [mobile]);
  const switchLanguage = () => {
    const path = ja ? location.pathname.replace(/^\/ja(?=\/|$)/, '') || '/' : location.pathname === '/' ? '/ja' : `/ja${location.pathname}`;
    navigate(path + location.search);
  };
  const labels = ja ? { platform: 'プラットフォーム', solutions: 'ソリューション', interact: 'インタラクト', company: '会社情報', demo: 'デモをリクエスト', search: 'サイト内検索' } : { platform: 'Platform', solutions: 'Solutions', interact: 'Interact', company: 'Company', demo: 'Request a demo', search: 'Search' };
  const drop = (name: Exclude<MenuName, null>, label: string) => <button key={name} onClick={() => setMenu(menu === name ? null : name)} onMouseEnter={() => setMenu(name)} className={cn('flex min-h-11 items-center gap-1.5 rounded-lg px-3 text-[13px] font-bold transition', menu === name ? 'bg-[#edf3f7] text-[#d65715]' : 'text-[#29465d] hover:bg-[#f3f7fa]')} aria-expanded={menu === name} aria-haspopup="true">{label}<ChevronDown className={cn('h-3.5 w-3.5 transition-transform', menu === name && 'rotate-180')}/></button>;
  return <header ref={headerRef} className="sticky top-0 z-50 border-b border-[#102b46]/10 bg-white/95 backdrop-blur-xl">
    <div className="mx-auto flex h-[74px] max-w-[1600px] items-center gap-2 px-4 sm:px-7 lg:px-10">
      <AppLink to="/" className="mr-auto shrink-0 rounded-lg focus-visible:outline-2 focus-visible:outline-[#f36c21]"><Logo /></AppLink>
      <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Main navigation">
        {drop('Platform', labels.platform)}{drop('Solutions', labels.solutions)}
        <AppLink to="/pvone-ai" className="flex min-h-11 items-center rounded-lg px-3 text-[13px] font-bold text-[#29465d] transition hover:bg-[#f3f7fa]">PVOne.AI</AppLink>
        {drop('Interact', labels.interact)}{drop('Company', labels.company)}
      </nav>
      <div className="ml-auto flex items-center gap-1.5 xl:ml-2">
        <AppLink to="/site-search" aria-label={labels.search} className="flex h-11 w-11 items-center justify-center rounded-full text-[#29465d] transition hover:bg-[#edf3f7] hover:text-[#d65715]"><Search className="h-[19px] w-[19px]"/></AppLink>
        <button onClick={switchLanguage} className="hidden h-11 items-center gap-1.5 rounded-full px-3 text-xs font-bold text-[#29465d] transition hover:bg-[#edf3f7] sm:flex" aria-label={ja ? 'Switch to English' : '日本語に切り替える'}><Globe2 className="h-4 w-4"/>{ja ? 'EN' : '日本語'}</button>
        <Button onClick={() => openDemo({ source: location.pathname })} className="hidden !min-h-11 !px-5 md:inline-flex">{labels.demo}</Button>
        <button onClick={() => setMobile(!mobile)} className="flex h-11 w-11 items-center justify-center rounded-full text-[#102b46] hover:bg-[#edf3f7] xl:hidden" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile}>{mobile ? <X/> : <MenuIcon/>}</button>
      </div>
    </div>
    <AnimatePresence>{menu && <motion.div onMouseLeave={close} className={cn('absolute left-1/2 top-[74px] hidden -translate-x-1/2 overflow-hidden rounded-b-[22px] border border-t-0 border-[#dce5eb] bg-white shadow-[0_24px_60px_rgba(16,43,70,.16)] xl:block', menu === 'Platform' ? 'w-[1180px]' : menu === 'Solutions' ? 'w-[760px]' : 'w-[650px]')} initial={{ opacity: 0, y: -10, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }} exit={{ opacity: 0, y: -8, clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .24 }}>{menu === 'Platform' ? <PlatformMenu close={close}/> : <SimpleMenu type={menu} close={close}/>}</motion.div>}</AnimatePresence>
    <AnimatePresence>{mobile && <motion.div className="fixed inset-x-0 bottom-0 top-[74px] z-40 overflow-y-auto bg-white px-5 pb-28 pt-5 xl:hidden" initial={{ opacity: 0, x: '100%' }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: '100%' }} transition={{ duration: .32, ease: [.22, 1, .36, 1] }}>
      <nav aria-label="Mobile navigation" className="mx-auto max-w-xl">
        <button onClick={() => setMobilePlatform(!mobilePlatform)} className="flex min-h-14 w-full items-center justify-between border-b border-[#e3eaf0] text-left text-xl font-semibold text-[#102b46]" aria-expanded={mobilePlatform}>{labels.platform}<ChevronDown className={cn('transition-transform', mobilePlatform && 'rotate-180')}/></button>
        <AnimatePresence>{mobilePlatform && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden"><div className="py-3">{modules.map((module) => <AppLink key={module.slug} to={`/platform/${module.slug}`} className="flex min-h-12 items-center justify-between border-b border-[#eef2f5] px-2 text-sm font-bold text-[#29465d]"><span>{module.name}</span><span className="text-[10px] font-medium text-[#8ba0b1]">{module.group === 'Shared data' ? 'Data' : module.group.replace('PV ', '')}</span></AppLink>)}<AppLink to="/platform" className="flex min-h-12 items-center text-sm font-bold text-[#d65715]">Platform overview →</AppLink><AppLink to="/platform/architecture" className="flex min-h-12 items-center text-sm font-bold text-[#d65715]">Platform architecture →</AppLink></div></motion.div>}</AnimatePresence>
        <AppLink to="/solutions" className="flex min-h-14 items-center border-b border-[#e3eaf0] text-xl font-semibold text-[#102b46]">{labels.solutions}</AppLink>
        <AppLink to="/pvone-ai" className="flex min-h-14 items-center border-b border-[#e3eaf0] text-xl font-semibold text-[#102b46]">PVOne.AI</AppLink>
        <AppLink to="/interact" className="flex min-h-14 items-center border-b border-[#e3eaf0] text-xl font-semibold text-[#102b46]">{labels.interact}</AppLink>
        <AppLink to="/company" className="flex min-h-14 items-center border-b border-[#e3eaf0] text-xl font-semibold text-[#102b46]">{labels.company}</AppLink>
        <div className="mt-5 grid grid-cols-2 gap-2">{interactLinks.slice(1, 5).map(([label, to]) => <AppLink key={to} to={to} className="rounded-xl bg-[#f3f7fa] px-4 py-3 text-sm font-bold text-[#29465d]">{label}</AppLink>)}</div>
        <Button onClick={() => openDemo()} className="mt-7 w-full">{labels.demo}</Button><button onClick={switchLanguage} className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 text-sm font-bold text-[#526b7e]"><Globe2 className="h-4 w-4"/>{ja ? 'English' : '日本語'}</button>
      </nav>
    </motion.div>}</AnimatePresence>
  </header>;
}

function Footer() {
  const { openDemo } = useDemo();
  return <footer className="relative overflow-hidden bg-[#081d31] px-5 pb-8 pt-16 text-white sm:px-8 lg:px-12 lg:pt-24">
    <div aria-hidden="true" className="rx-footer-word">RxLogix</div>
    <div className="relative mx-auto max-w-[1440px]">
      <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.2fr_2fr]">
        <div><AppLink to="/"><Logo light/></AppLink><h2 className="mt-7 max-w-md text-3xl font-semibold leading-tight tracking-[-.045em]">Safety work, finally connected.</h2><p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9db4c7]">Case management, reporting, signal and risk—on one unified safety platform.</p><button onClick={() => openDemo({ source: 'footer' })} className="mt-7 min-h-12 rounded-full bg-[#d65715] px-6 text-sm font-bold text-white transition hover:bg-[#b84712]">Book a demo <span className="ml-2">→</span></button></div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          <FooterCol title="Platform" links={[['All modules', '/platform'], ['Architecture', '/platform/architecture'], ['PV Case Management', '/platform/pv-case-management'], ['PV Reports', '/platform/pv-reports'], ['PV Signal', '/platform/pv-signal'], ['PV DataHub', '/platform/pv-datahub']]}/>
          <FooterCol title="Discover" links={[['Solutions', '/solutions'], ['PVOne.AI', '/pvone-ai'], ['AI agents', '/pvone-ai/agents'], ['AI governance', '/pvone-ai/governance'], ['Why RxLogix', '/why-rxlogix'], ['Trust Center', '/trust']]}/>
          <FooterCol title="Interact" links={[['All resources', '/interact'], ['Case studies', '/case-studies'], ['Webinars', '/webinars'], ['Events', '/events'], ['Podcasts', '/podcasts'], ['Insights', '/insights']]}/>
          <FooterCol title="Company" links={[['About', '/company'], ['Leadership', '/leadership'], ['Locations', '/locations'], ['Careers', '/careers'], ['Partners', '/partners'], ['Contact', '/contact']]}/>
        </div>
      </div>
      <div className="flex flex-col gap-5 border-b border-white/10 py-6 text-xs text-[#9db4c7] md:flex-row md:items-center md:justify-between"><div className="flex flex-wrap gap-x-5 gap-y-2"><AppLink to="/safety-reporting" className="flex items-center gap-2 font-bold text-[#ffb17d] hover:text-white"><ShieldCheck className="h-4 w-4"/>Report a safety issue</AppLink><a href="mailto:info@rxlogix.com" className="hover:text-white">info@rxlogix.com</a><a href="mailto:sales@rxlogix.com" className="hover:text-white">sales@rxlogix.com</a></div><div className="flex flex-wrap gap-4"><AppLink to="/privacy" className="hover:text-white">Privacy & terms</AppLink><AppLink to="/privacy#cookies" className="hover:text-white">Cookie choices</AppLink><AppLink to="/site-search" className="hover:text-white">Search</AppLink></div></div>
      <div className="pt-6 text-[11px] leading-relaxed text-[#6f8ba2]">© {new Date().getFullYear()} RxLogix Corporation. All rights reserved.<br/>Product examples on this site use synthetic data. Regulatory references do not imply endorsement.</div>
    </div>
  </footer>;
}
function FooterCol({ title, links }: { title: string; links: string[][] }) { return <div><h3 className="mb-4 text-[10px] font-extrabold uppercase tracking-[.16em] text-[#ffb17d]">{title}</h3><ul className="space-y-3">{links.map(([label, to]) => <li key={to}><AppLink to={to} className="text-[13px] text-[#b9c9d8] transition hover:text-white">{label}</AppLink></li>)}</ul></div>; }

function CookieChoices() {
  const [visible, setVisible] = useState(() => !localStorage.getItem('rxlogix-cookie-choice'));
  const [manage, setManage] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const save = (value: boolean) => { localStorage.setItem('rxlogix-cookie-choice', JSON.stringify({ essential: true, analytics: value, savedAt: new Date().toISOString() })); setVisible(false); setManage(false); };
  useEffect(() => { const open = () => setManage(true); window.addEventListener('rxlogix-cookie-settings', open); return () => window.removeEventListener('rxlogix-cookie-settings', open); }, []);
  return <><AnimatePresence>{visible && <motion.aside aria-label="Cookie notice" className="fixed bottom-4 left-4 right-4 z-[80] mx-auto max-w-3xl rounded-2xl border border-[#d7e1e8] bg-white p-5 shadow-[0_20px_70px_rgba(4,19,32,.24)] sm:left-6 sm:right-auto" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }}><p className="pr-3 text-sm leading-relaxed text-[#526b7e]"><strong className="text-[#102b46]">Your privacy, your choice.</strong> Essential storage keeps forms and preferences working. Optional analytics stays off unless you allow it.</p><div className="mt-4 flex flex-wrap gap-2"><button onClick={() => save(true)} className="min-h-11 rounded-full bg-[#102b46] px-5 text-xs font-bold text-white">Accept all</button><button onClick={() => save(false)} className="min-h-11 rounded-full border border-[#c9d5df] px-5 text-xs font-bold text-[#102b46]">Essential only</button><button onClick={() => setManage(true)} className="min-h-11 rounded-full px-4 text-xs font-bold text-[#526b7e] underline">Manage</button></div></motion.aside>}</AnimatePresence><Dialog open={manage} onClose={() => setManage(false)} title="Cookie preferences"><div className="p-7 sm:p-9"><h2 className="text-3xl font-semibold tracking-[-.04em] text-[#102b46]">Cookie preferences</h2><p className="mt-3 text-sm leading-relaxed text-[#526b7e]">Choose which optional storage this browser may use. Your choice applies immediately and can be changed here at any time.</p><div className="mt-7 space-y-3"><div className="flex items-center justify-between rounded-xl bg-[#f3f7fa] p-4"><div><strong className="text-sm text-[#102b46]">Essential</strong><p className="mt-1 text-xs text-[#61788b]">Demo receipts, privacy choices and accessibility.</p></div><span className="text-xs font-bold text-[#178a57]">Always on</span></div><label className="flex cursor-pointer items-center justify-between rounded-xl border border-[#dce5eb] p-4"><div><strong className="text-sm text-[#102b46]">Analytics</strong><p className="mt-1 text-xs text-[#61788b]">Off in this preview; no analytics scripts are installed.</p></div><input type="checkbox" className="h-5 w-5 accent-[#f36c21]" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)}/></label></div><div className="mt-7 flex gap-3"><Button onClick={() => save(analytics)} variant="dark">Save choices</Button><Button onClick={() => save(false)} variant="secondary">Reject optional</Button></div></div></Dialog></>;
}

function ScrollAndMeta() {
  const location = useLocation();
  const type = useNavigationType();
  const scrollKey = useRef('');
  scrollKey.current = `scroll:${location.pathname}${location.search}`;
  useEffect(() => {
    const key = scrollKey.current;
    if (type === 'POP') { const y = Number(sessionStorage.getItem(key) || 0); window.setTimeout(() => window.scrollTo({ top: y, behavior: 'instant' }), 40); }
    else if (location.hash) window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView(), 60);
    else window.scrollTo({ top: 0, behavior: 'instant' });
    const save = () => sessionStorage.setItem(scrollKey.current, String(window.scrollY));
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [location.pathname, location.hash]);
  useEffect(() => {
    const path = location.pathname.replace(/^\/ja(?=\/|$)/, '') || '/';
    const module = modules.find((m) => path === `/platform/${m.slug}`);
    const domain = domains.find((d) => path === `/solutions/${d.slug}`);
    const resource = resources.find((r) => path.endsWith(`/${r.slug}`));
    const names: Record<string, string> = { '/': 'Unified Safety Platform', '/platform': 'Unified Safety Platform', '/solutions': 'Safety Solutions by Domain', '/pvone-ai': 'PVOne.AI', '/interact': 'Interact — Resources & Events', '/company': 'About RxLogix', '/request-a-demo': 'Request a Demo', '/site-search': 'Site Search', '/trust': 'Trust Center' };
    const title = module?.name || domain?.name || resource?.title || names[path] || path.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'Page not found';
    document.title = `${title.charAt(0).toUpperCase() + title.slice(1)} | RxLogix`;
    document.documentElement.lang = location.pathname.startsWith('/ja') ? 'ja' : 'en';
    const description = module?.tagline || domain?.summary || resource?.summary || 'RxLogix unifies pharmacovigilance case management, reporting, signal detection and risk management on one modular safety platform.';
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = `${window.location.origin}${path}`;
    (['en', 'ja'] as const).forEach((language) => {
      let alternate = document.querySelector<HTMLLinkElement>(`link[rel="alternate"][hreflang="${language}"]`);
      if (!alternate) { alternate = document.createElement('link'); alternate.rel = 'alternate'; alternate.hreflang = language; document.head.appendChild(alternate); }
      alternate.href = `${window.location.origin}${language === 'ja' ? (path === '/' ? '/ja' : `/ja${path}`) : path}`;
    });
  }, [location.pathname]);
  return null;
}

export function Layout({ children }: { children?: ReactNode }) {
  const location = useLocation();
  return <><a href="#main-content" className="fixed left-4 top-3 z-[200] -translate-y-20 rounded-lg bg-[#102b46] px-4 py-3 text-sm font-bold text-white focus:translate-y-0">Skip to content</a><SiteExperience/><ScrollAndMeta/><Header/><motion.main key={location.pathname} id="main-content" className="rx-page" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease: [.22, 1, .36, 1] }}>{children || <Outlet/>}</motion.main><BrandGallery/><Footer/><CookieChoices/></>;
}
