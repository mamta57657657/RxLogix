import { createContext, type FormEvent, type ReactNode, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, LockKeyhole } from 'lucide-react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { domains, modules } from '../data';
import { photos } from '../media';
import { EditorialImage } from './EditorialImage';
import { AppLink, Button, Dialog } from './UI';

export type DemoPrefill = { product?: string; domain?: string; source?: string };
type DemoContextValue = { openDemo: (prefill?: DemoPrefill) => void };
const DemoContext = createContext<DemoContextValue>({ openDemo: () => undefined });
export const useDemo = () => useContext(DemoContext);

type FormData = { name: string; email: string; organization: string; country: string; domain: string; product: string; marketing: boolean; privacy: boolean };
const blank: FormData = { name: '', email: '', organization: '', country: '', domain: '', product: '', marketing: false, privacy: false };
const countries = ['United States', 'Japan', 'United Kingdom', 'Germany', 'France', 'India', 'Canada', 'Australia', 'Switzerland', 'Singapore', 'Other'];
const freeEmail = ['gmail.com', 'yahoo.com', 'hotmail.com', 'outlook.com', 'icloud.com'];

function territory(country: string) {
  if (country === 'United States' || country === 'Canada') return 'Americas safety solutions team';
  if (country === 'Japan') return 'Japan & Asia Pacific team';
  if (['United Kingdom', 'Germany', 'France', 'Switzerland'].includes(country)) return 'EMEA safety solutions team';
  return 'Global safety solutions team';
}

function saveRequest(data: FormData, source: string) {
  const ref = `RXL-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  const params = new URLSearchParams(window.location.search);
  const record = {
    reference: ref, createdAt: new Date().toISOString(), ...data, source,
    route: window.location.pathname.startsWith('/ja') ? 'Japan & Asia Pacific team' : territory(data.country), status: 'saved-locally',
    campaign: { source: params.get('utm_source') || '', medium: params.get('utm_medium') || '', campaign: params.get('utm_campaign') || '', page: window.location.pathname },
    integration: 'Salesforce connection not configured in this website preview',
  };
  const previous = JSON.parse(localStorage.getItem('rxlogix-demo-requests') || '[]');
  localStorage.setItem('rxlogix-demo-requests', JSON.stringify([...previous.filter((r: { reference: string }) => r.reference !== ref), record]));
  sessionStorage.setItem('rxlogix-last-receipt', JSON.stringify(record));
  return record;
}

export function DemoProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [prefill, setPrefill] = useState<DemoPrefill>({});
  const location = useLocation();
  const openDemo = useCallback((next: DemoPrefill = {}) => {
    setPrefill({ ...next, source: next.source || location.pathname });
    setOpen(true);
  }, [location.pathname]);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  return <DemoContext.Provider value={{ openDemo }}>{children}<Dialog open={open} onClose={() => setOpen(false)} title="Request a demo" wide><DemoForm prefill={prefill} modal onClose={() => setOpen(false)} /></Dialog></DemoContext.Provider>;
}

export function DemoForm({ prefill = {}, modal = false, onClose }: { prefill?: DemoPrefill; modal?: boolean; onClose?: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const ja = location.pathname === '/ja' || location.pathname.startsWith('/ja/');
  const requestedProduct = prefill.product || params.get('product') || '';
  const requestedDomain = prefill.domain || params.get('domain') || '';
  const [data, setData] = useState<FormData>({ ...blank, product: modules.some((m) => m.slug === requestedProduct) ? requestedProduct : '', domain: domains.some((d) => d.slug === requestedDomain) ? requestedDomain : '' });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData | 'form', string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<ReturnType<typeof saveRequest> | null>(null);
  const lock = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const labels = ja ? { title: 'デモをリクエスト', intro: '担当者が、お客様の業務に合わせたデモをご案内します。', name: 'お名前', email: '勤務先メールアドレス', org: '組織名', country: '国 / 地域', domain: '安全性領域', product: '興味のある製品（任意）', submit: 'デモをリクエスト' } : { title: 'Let’s make safety work simpler.', intro: 'Tell us where to focus. A safety solutions specialist will tailor the walkthrough to your workflow.', name: 'Full name', email: 'Work email', org: 'Organization', country: 'Country / region', domain: 'Safety domain', product: 'Product interest (optional)', submit: 'Request my demo' };
  const set = <K extends keyof FormData>(key: K, value: FormData[K]) => { setData((old) => ({ ...old, [key]: value })); setErrors((old) => ({ ...old, [key]: undefined, form: undefined })); };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (lock.current) return;
    const next: typeof errors = {};
    if (data.name.trim().length < 2) next.name = ja ? 'お名前を入力してください。' : 'Enter your full name.';
    if (!/^\S+@\S+\.\S+$/.test(data.email)) next.email = ja ? '有効なメールアドレスを入力してください。' : 'Enter a valid email address.';
    else if (freeEmail.includes(data.email.split('@')[1]?.toLowerCase())) next.email = 'Use your work email so we can route your request correctly.';
    if (data.organization.trim().length < 2) next.organization = ja ? '組織名を入力してください。' : 'Enter your organization.';
    if (!data.country) next.country = ja ? '国 / 地域を選択してください。' : 'Select your country or region.';
    if (!data.domain) next.domain = ja ? '領域を選択してください。' : 'Select the safety domain you want to discuss.';
    if (!data.privacy) next.privacy = ja ? 'プライバシー通知をご確認ください。' : 'Confirm that you have read the privacy notice.';
    if (Object.keys(next).length) {
      setErrors(next);
      window.setTimeout(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 20);
      return;
    }
    lock.current = true;
    setSubmitting(true);
    window.setTimeout(() => {
      try {
        const record = saveRequest(data, prefill.source || location.pathname);
        setReceipt(record);
        if (!modal) navigate(`${ja ? '/ja' : ''}/confirmation?ref=${record.reference}`);
      } catch {
        setErrors({ form: 'This browser could not save your request. Enable local storage or email sales@rxlogix.com. No success receipt was created.' });
        lock.current = false;
        setSubmitting(false);
      }
    }, 450);
  };

  if (receipt && modal) return <div className="p-8 text-center sm:p-14"><span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#e8f8f0] text-[#178a57]"><CheckCircle2 className="h-8 w-8"/></span><h2 className="text-3xl font-semibold tracking-[-.04em] text-[#102b46]">Your request is saved.</h2><p className="mx-auto mt-4 max-w-md text-[#526b7e]">Reference <strong className="text-[#102b46]">{receipt.reference}</strong> is assigned to the {receipt.route}.</p><div className="mx-auto mt-6 max-w-md rounded-xl bg-[#fff4ed] p-4 text-left text-xs leading-relaxed text-[#81411f]"><strong>Website preview:</strong> this request is stored on this device only. Salesforce is not connected. Email <a className="underline" href={`mailto:sales@rxlogix.com?subject=Demo%20request%20${receipt.reference}`}>sales@rxlogix.com</a> with your reference to contact the team now.</div><div className="mt-7 flex flex-wrap justify-center gap-3"><Button onClick={onClose} variant="dark">Return to the site</Button><Button to={`/confirmation?ref=${receipt.reference}`} variant="secondary">View receipt</Button></div></div>;

  const error = (key: keyof FormData) => errors[key] ? <span id={`${key}-error`} className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#b93826]"><AlertCircle className="h-3.5 w-3.5"/>{errors[key]}</span> : null;
  const field = 'mt-2 min-h-12 w-full rounded-xl border border-[#c9d5df] bg-white px-4 text-[15px] text-[#102b46] outline-none transition focus:border-[#f36c21] focus:ring-4 focus:ring-[#f36c21]/10 aria-[invalid=true]:border-[#b93826]';
  return <div className={modal ? 'grid lg:grid-cols-[.7fr_1.3fr]' : ''}>
    {modal && <div className="relative overflow-hidden bg-[#0b2339] p-8 text-white lg:p-10"><EditorialImage photo={photos.medicalMeeting} className="absolute inset-0 h-full w-full opacity-25"/><div className="absolute inset-0 bg-gradient-to-t from-[#0b2339] via-[#0b2339]/80 to-[#0b2339]/45"/><div className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#f36c21]/20 blur-3xl"/><div className="relative"><div className="mb-10 text-[10px] font-bold uppercase tracking-[.18em] text-[#ffad77]">One workflow. One conversation.</div><h3 className="text-3xl font-semibold leading-tight tracking-[-.045em]">Bring your hardest safety handoff.</h3><ul className="mt-8 space-y-5 text-sm text-[#b9c9d8]">{['See your chosen product in context', 'Explore synthetic data, never patient records', 'Leave with a practical next step'].map((item) => <li key={item} className="flex gap-3"><Check className="h-5 w-5 shrink-0 text-[#f36c21]"/>{item}</li>)}</ul></div></div>}
    <form ref={formRef} onSubmit={submit} noValidate className={modal ? 'p-6 sm:p-9' : 'rounded-[26px] border border-[#dce5eb] bg-white p-6 shadow-[0_20px_70px_rgba(16,43,70,.08)] sm:p-9'}>
      <div className="mb-7"><h2 className="text-3xl font-semibold tracking-[-.045em] text-[#102b46]">{labels.title}</h2><p className="mt-3 text-sm leading-relaxed text-[#61788b]">{labels.intro}</p></div>
      {errors.form && <div role="alert" className="mb-5 rounded-xl bg-[#fff0ed] p-4 text-sm text-[#9e321f]">{errors.form}</div>}
      <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
        <label className="text-xs font-bold text-[#29465d]">{labels.name}<input autoComplete="name" className={field} value={data.name} onChange={(e) => set('name', e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined}/>{error('name')}</label>
        <label className="text-xs font-bold text-[#29465d]">{labels.email}<input type="email" autoComplete="email" className={field} value={data.email} onChange={(e) => set('email', e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined}/>{error('email')}</label>
        <label className="text-xs font-bold text-[#29465d]">{labels.org}<input autoComplete="organization" className={field} value={data.organization} onChange={(e) => set('organization', e.target.value)} aria-invalid={!!errors.organization} aria-describedby={errors.organization ? 'organization-error' : undefined}/>{error('organization')}</label>
        <label className="text-xs font-bold text-[#29465d]">{labels.country}<select autoComplete="country-name" className={field} value={data.country} onChange={(e) => set('country', e.target.value)} aria-invalid={!!errors.country} aria-describedby={errors.country ? 'country-error' : undefined}><option value="">Select…</option>{countries.map((country) => <option key={country}>{country}</option>)}</select>{error('country')}</label>
        <label className="text-xs font-bold text-[#29465d]">{labels.domain}<select className={field} value={data.domain} onChange={(e) => set('domain', e.target.value)} aria-invalid={!!errors.domain} aria-describedby={errors.domain ? 'domain-error' : undefined}><option value="">Select…</option>{domains.map((domain) => <option value={domain.slug} key={domain.slug}>{domain.name}</option>)}</select>{error('domain')}</label>
        <label className="text-xs font-bold text-[#29465d]">{labels.product}<select className={field} value={data.product} onChange={(e) => set('product', e.target.value)}><option value="">Not sure yet</option>{modules.map((module) => <option value={module.slug} key={module.slug}>{module.name}</option>)}</select></label>
      </div>
      <div className="mt-6 space-y-4">
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#526b7e]"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#f36c21]" checked={data.privacy} onChange={(e) => set('privacy', e.target.checked)} aria-invalid={!!errors.privacy}/><span>I have read the <AppLink to="/privacy" className="font-bold text-[#102b46] underline">privacy notice</AppLink> and agree to the processing of these details for my demo request.</span></label>{error('privacy')}
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-[#526b7e]"><input type="checkbox" className="mt-0.5 h-4 w-4 accent-[#f36c21]" checked={data.marketing} onChange={(e) => set('marketing', e.target.checked)}/><span>Optional: send me occasional product and safety operations updates. I can withdraw at any time.</span></label>
      </div>
      <div className="mt-5 rounded-xl bg-[#f3f7fa] p-3 text-xs leading-relaxed text-[#61788b]">Do not enter patient, clinical or adverse event details. To report a safety issue, use the <AppLink to="/safety-reporting" className="font-bold text-[#b84712] underline">safety reporting handoff</AppLink>.</div>
      <Button type="submit" disabled={submitting} className="mt-6 w-full">{submitting ? 'Saving your request…' : labels.submit}</Button>
      <p className="mt-4 flex items-center justify-center gap-2 text-[11px] text-[#718698]"><LockKeyhole className="h-3.5 w-3.5"/>Preview storage is local to this browser; no CRM submission is claimed.</p>
    </form>
  </div>;
}

export function DemoPage() {
  return <DemoForm />;
}
