export type Photo = { url: string; alt: string; caption: string };
const photo = (id: number, alt: string, caption: string): Photo => ({
  url: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`,
  alt, caption,
});

export const photos = {
  unifiedSafety: { url: '/images/unified-safety.jpg', alt: 'Abstract glass safety workspaces connected by illuminated data pathways', caption: 'Fourteen modules. One connected safety picture.' },
  humanAi: { url: '/images/human-ai.jpg', alt: 'Scientist seen through layered neural network filaments and glass evidence panels', caption: 'Machine intelligence. Human accountability.' },
  dataFoundation: { url: '/images/data-foundation.jpg', alt: 'Layered crystalline data architecture with connected evidence pathways', caption: 'A governed foundation for every safety decision.' },
  molecularEvidence: { url: '/images/molecular-evidence.jpg', alt: 'Molecular structures and laboratory glass illuminated in amber and blue', caption: 'Evidence worth examining more closely.' },
  globalSafety: { url: '/images/global-safety.jpg', alt: 'Translucent globe with illuminated routes above a laboratory surface', caption: 'Connected safety for a global mission.' },
  caseToSignal: { url: '/images/case-to-signal.jpg', alt: 'Fragmented documents transforming into structured evidence and a clear signal wave', caption: 'From fragmented reports to scientific clarity.' },
  labCollaboration: photo(4033149, 'Two scientists collaborating with equipment in a modern laboratory', 'Scientific work is a team sport.'),
  labResearch: photo(8540803, 'Researchers examining colorful samples in a laboratory', 'Discovery begins with careful observation.'),
  labMicroscope: photo(8539431, 'Laboratory researcher working with a microscope and computer', 'Evidence, examined in context.'),
  labTeam: photo(8851457, 'A diverse research team working together around a computer', 'Different expertise. One shared picture.'),
  dataReview: photo(9574502, 'Medical scientist reviewing information on a laboratory computer', 'Turn information into a clear next action.'),
  dataScreen: photo(9574565, 'Researcher reviewing data on a digital laboratory display', 'Governed data supports confident review.'),
  touchscreen: photo(9574516, 'Laboratory scientist using a touchscreen monitor', 'Complex workflows, made intuitive.'),
  computerLab: photo(8851447, 'Research professional working at a computer in a laboratory', 'Focus operations on what needs attention.'),
  tabletTeam: photo(8539424, 'Two researchers discussing work with a tablet in a laboratory', 'Keep every partner and reviewer aligned.'),
  labNotes: photo(8851605, 'Scientist writing careful notes in a research laboratory', 'Quality lives in the details.'),
  futuristic: photo(8877094, 'Scientists working together in a technology-lit research environment', 'Intelligence with human accountability.'),
  scientistLaptop: photo(8940359, 'Scientist using a microscope beside a laptop', 'Connect scientific evidence and reporting.'),
  webinar: photo(7195445, 'Healthcare professional presenting during an online video session', 'Learn directly from safety experts.'),
  videoCall: photo(7195090, 'Doctor communicating through a secure online video call', 'Make every follow-up easier to answer.'),
  medicalMeeting: photo(8376153, 'Senior physician discussing a medical case during a video meeting', 'Bring the right people into the conversation.'),
  capsules: photo(7615410, 'Assorted pharmaceutical capsules arranged on a bright surface', 'Safety across the product lifecycle.'),
  blueMedication: photo(4058364, 'Healthcare professional handling blue medication capsules', 'Every report matters.'),
  medication: photo(7277984, 'Medication capsules in blister packaging', 'Connect product, dose and safety context.'),
  veterinary: photo(7468978, 'Veterinarian examining a dog during a clinical checkup', 'Veterinary safety with species context intact.'),
  medicalDevice: photo(31188648, 'Modern medical equipment in a clean clinical environment', 'Device incidents need precise context.'),
  clinicalMonitor: photo(3845129, 'Clinical monitoring equipment in a hospital environment', 'See clinical risk in operational context.'),
  skincare: photo(7321496, 'Person examining a cosmetic cream product', 'Cosmetic reactions deserve structured review.'),
  cosmeticLab: photo(3199033, 'Gloved scientist examining a sample vial in a laboratory', 'Connect formulation and safety evidence.'),
  podcast: photo(7598559, 'Professional podcast host wearing headphones in a recording studio', 'Concise ideas for safer work.'),
  podcastDiscussion: photo(7598545, 'Two presenters recording a discussion with studio microphones', 'Listen to the conversation behind the workflow.'),
  podcastMic: photo(7528997, 'Close-up of a professional studio microphone', 'Safety thinking, in audio form.'),
} satisfies Record<string, Photo>;

export const officePhotos: Record<string, Photo> = {
  'United States': photo(14495738, 'Historic collegiate architecture and greenery in Princeton, New Jersey', 'Americas · Princeton, New Jersey'),
  Japan: photo(16456838, 'Modern Tokyo skyline and business district', 'Japan & Asia Pacific · Tokyo'),
  'United Kingdom': photo(34833719, 'London skyline and modern buildings beside the Thames', 'EMEA · London'),
  India: photo(36553966, 'Bengaluru city skyline at sunset', 'Asia Pacific · Bengaluru'),
};

export const modulePhotos: Record<string, Photo> = {
  'pv-case-management': photos.dataReview,
  'pv-triage': photos.touchscreen,
  'pv-gateway': photos.dataScreen,
  'pv-portal': photos.videoCall,
  'pv-reports': photos.scientistLaptop,
  'pv-central': photos.computerLab,
  'pv-quality': photos.labNotes,
  'pv-publisher': photos.labResearch,
  'pv-agreements': photos.tabletTeam,
  'pv-signal': photos.futuristic,
  'pv-risk-manager': photos.clinicalMonitor,
  'pv-analytics': photos.dataScreen,
  'pv-clinical': photos.labMicroscope,
  'pv-datahub': photos.dataReview,
};

export const domainPhotos: Record<string, Photo> = {
  'human-health': photos.blueMedication,
  'animal-health': photos.veterinary,
  'medical-devices': photos.medicalDevice,
  'cosmetovigilance': photos.skincare,
  'product-safety-complaints': photos.medication,
  'medical-affairs': photos.labCollaboration,
  'medical-inquiries': photos.videoCall,
  'medication-errors': photos.capsules,
};

export const kindPhotos: Record<string, Photo> = {
  'Case studies': photos.labTeam,
  Webinars: photos.webinar,
  Events: photos.medicalMeeting,
  Podcasts: photos.podcast,
  Insights: photos.labNotes,
  Publications: photos.scientistLaptop,
  News: photos.labCollaboration,
};

export function photoForResource(resource: { slug: string; kind: string }): Photo {
  if (resource.slug.includes('pvone') || resource.slug.includes('human-ai') || resource.slug.includes('ai-governance')) return photos.humanAi;
  if (resource.slug.includes('signal-detection')) return photos.caseToSignal;
  if (resource.slug.includes('lineage') || resource.slug.includes('unified-not')) return photos.dataFoundation;
  if (resource.slug.includes('global-pv-platform')) return photos.unifiedSafety;
  if (resource.kind === 'Podcasts') return resource.slug.includes('lineage') ? photos.dataFoundation : photos.podcastDiscussion;
  if (resource.kind === 'Webinars') return resource.slug.includes('signal') ? photos.caseToSignal : resource.slug.includes('aggregate') ? photos.scientistLaptop : photos.webinar;
  if (resource.kind === 'Case studies') return resource.slug.includes('quality') || resource.slug.includes('audit') ? photos.molecularEvidence : photos.labTeam;
  return kindPhotos[resource.kind] || photos.labResearch;
}

export function photoForPath(pathname: string): Photo {
  const path = pathname.replace(/^\/ja(?=\/|$)/, '') || '/';
  const moduleSlug = Object.keys(modulePhotos).find((slug) => path === `/platform/${slug}`);
  if (moduleSlug) return modulePhotos[moduleSlug];
  const domainSlug = Object.keys(domainPhotos).find((slug) => path === `/solutions/${slug}`);
  if (domainSlug) return domainPhotos[domainSlug];
  if (path.includes('governance') || path.includes('agents') || path === '/pvone-ai') return photos.humanAi;
  if (path.includes('architecture') || path.includes('data')) return photos.dataFoundation;
  if (path === '/platform') return photos.unifiedSafety;
  if (path.includes('webinar')) return photos.webinar;
  if (path.includes('podcast')) return photos.podcast;
  if (path.includes('event')) return photos.medicalMeeting;
  if (path.includes('publication')) return photos.scientistLaptop;
  if (path.includes('insight')) return photos.labNotes;
  if (path.includes('case-stud')) return photos.labTeam;
  if (path.includes('news')) return photos.labCollaboration;
  if (path.includes('leadership') || path.includes('company') || path.includes('partner')) return photos.globalSafety;
  if (path.includes('location') || path.includes('contact')) return photos.tabletTeam;
  if (path.includes('career')) return photos.labCollaboration;
  if (path.includes('trust') || path.includes('privacy')) return photos.dataFoundation;
  if (path.includes('safety-reporting')) return photos.blueMedication;
  if (path.includes('why-rxlogix') || path.includes('ownership') || path.includes('build-vs-buy') || path.includes('roi')) return photos.molecularEvidence;
  if (path.includes('regulatory')) return photos.labNotes;
  if (path.includes('innovation')) return photos.unifiedSafety;
  if (path.includes('request-a-demo')) return photos.medicalMeeting;
  if (path.includes('search')) return photos.touchscreen;
  if (path === '/solutions') return photos.capsules;
  return photos.labResearch;
}
