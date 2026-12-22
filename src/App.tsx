import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DemoProvider } from './components/Demo';
import { Layout } from './components/Layout';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { ArchitecturePage, ModulePage, PlatformPage } from './pages/Platform';
import { DomainPage, SolutionsPage } from './pages/Solutions';
import { AgentsPage, GovernancePage, PVOnePage } from './pages/AI';
import { BuildBuyPage, InnovationPage, OwnershipPage, RegulatoryPage, RoiPage, TrustPage, WhyPage } from './pages/Value';
import { ResourceDetail, ResourceIndex } from './pages/Interact';
import { CareersPage, CompanyPage, ContactPage, LeadershipPage, LocationsPage, PartnersPage } from './pages/Company';
import { ConfirmationPage, PrivacyPage, RequestDemoPage, SafetyPage, SearchPage } from './pages/Utilities';

function siteRoutes() {
  return <>
    <Route index element={<Home/>}/>
    <Route path="platform" element={<PlatformPage/>}/>
    <Route path="platform/architecture" element={<ArchitecturePage/>}/>
    <Route path="platform/:slug" element={<ModulePage/>}/>
    <Route path="solutions" element={<SolutionsPage/>}/>
    <Route path="solutions/:slug" element={<DomainPage/>}/>
    <Route path="pvone-ai" element={<PVOnePage/>}/>
    <Route path="pvone-ai/agents" element={<AgentsPage/>}/>
    <Route path="pvone-ai/governance" element={<GovernancePage/>}/>
    <Route path="why-rxlogix" element={<WhyPage/>}/>
    <Route path="build-vs-buy" element={<BuildBuyPage/>}/>
    <Route path="ownership-costs" element={<OwnershipPage/>}/>
    <Route path="roi" element={<RoiPage/>}/>
    <Route path="regulatory-adoption" element={<RegulatoryPage/>}/>
    <Route path="innovation" element={<InnovationPage/>}/>
    <Route path="trust" element={<TrustPage/>}/>
    <Route path="interact" element={<ResourceIndex/>}/>
    <Route path="case-studies" element={<ResourceIndex fixedKind="Case studies"/>}/>
    <Route path="case-studies/:slug" element={<ResourceDetail/>}/>
    <Route path="webinars" element={<ResourceIndex fixedKind="Webinars"/>}/>
    <Route path="webinars/:slug" element={<ResourceDetail/>}/>
    <Route path="events" element={<ResourceIndex fixedKind="Events"/>}/>
    <Route path="events/:slug" element={<ResourceDetail/>}/>
    <Route path="podcasts" element={<ResourceIndex fixedKind="Podcasts"/>}/>
    <Route path="podcasts/:slug" element={<ResourceDetail/>}/>
    <Route path="insights" element={<ResourceIndex fixedKind="Insights"/>}/>
    <Route path="insights/:slug" element={<ResourceDetail/>}/>
    <Route path="publications" element={<ResourceIndex fixedKind="Publications"/>}/>
    <Route path="publications/:slug" element={<ResourceDetail/>}/>
    <Route path="news" element={<ResourceIndex fixedKind="News"/>}/>
    <Route path="news/:slug" element={<ResourceDetail/>}/>
    <Route path="company" element={<CompanyPage/>}/>
    <Route path="leadership" element={<LeadershipPage/>}/>
    <Route path="locations" element={<LocationsPage/>}/>
    <Route path="careers" element={<CareersPage/>}/>
    <Route path="partners" element={<PartnersPage/>}/>
    <Route path="contact" element={<ContactPage/>}/>
    <Route path="request-a-demo" element={<RequestDemoPage/>}/>
    <Route path="request-a-demo/pv-case-management-2" element={<Navigate to="../request-a-demo?product=pv-case-management" replace/>}/>
    <Route path="confirmation" element={<ConfirmationPage/>}/>
    <Route path="site-search" element={<SearchPage/>}/>
    <Route path="privacy" element={<PrivacyPage/>}/>
    <Route path="safety-reporting" element={<SafetyPage/>}/>
    <Route path="*" element={<NotFound/>}/>
  </>;
}

export default function App() {
  return <BrowserRouter><DemoProvider><Routes><Route path="/" element={<Layout/>}>{siteRoutes()}</Route><Route path="/ja" element={<Layout/>}>{siteRoutes()}</Route></Routes></DemoProvider></BrowserRouter>;
}
