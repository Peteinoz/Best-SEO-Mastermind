
import type { NavItem, SectionData, Testimonial, Tool } from './types';

export const IMAGE_URLS = {
  portrait1: 'https://rbagent.biz/wp-content/uploads/2025/09/dramatic-studio-portrait-1.png',
  gemini1: 'https://rbagent.biz/wp-content/uploads/2025/09/Gemini_Gen_Image_1.png',
  gemini2: 'https://rbagent.biz/wp-content/uploads/2025/09/Gemini_Gen_Image_2-200x300.png',
  gemini3: 'https://rbagent.biz/wp-content/uploads/2025/09/Gemini_Gen_Image_3-200x300.png',
  gemini4: 'https://rbagent.biz/wp-content/uploads/2025/09/Gemini_Gen_Image_4-200x300.png',
  portrait2: 'https://rbagent.biz/wp-content/uploads/2025/09/dramatic-studio-portrait-2-300x168.png',
  portrait3: 'https://rbagent.biz/wp-content/uploads/2025/09/dramatic-studio-portrait-3-300x168.png',
  portrait4: 'https://rbagent.biz/wp-content/uploads/2025/09/dramatic-portrait-4-300x168.png',
  portrait5: 'https://rbagent.biz/wp-content/uploads/2025/09/dramatic-studio-portrait-5-300x168.png',
};

export const NAV_ITEMS: NavItem[] = [
  { name: 'Approach', href: '#approach' },
  { name: 'Mastermind', href: '#mastermind' },
  { name: 'Success Stories', href: '#success' },
  { name: 'Impact', href: '#impact' },
];

export const SECTIONS: SectionData[] = [
  {
    id: 'approach',
    overline: 'Revolutionizing SEO',
    title: "A Unique Blend of SEO and AI-Driven Strategies",
    content: "Peter Drew's methodologies are grounded in real-world results, eschewing fluff and outdated tactics. His approach is not merely theoretical; it's an actionable system that translates directly into higher rankings and increased traffic. By pioneering methods to dominate AI Overviews, ChatGPT, and emerging platforms, he ensures his clients stay ahead of the curve.",
    imageUrl: IMAGE_URLS.gemini1,
    imageAlt: 'AI and data visualization',
    reverse: false,
    points: [
      "Actionable, tested strategies over theoretical fluff.",
      "Pioneering AI optimization for future traffic sources.",
      "Deep integration of structured data for enhanced visibility.",
      "Proven track record since the late 1990s."
    ]
  },
  {
    id: 'mastermind',
    overline: 'Structure of the SEO Mastermind',
    title: "Direct Mentorship in a Collaborative Environment",
    content: "Unlike other coaching programs, Drew offers personal, bespoke feedback, eliminating generic responses. The mastermind sessions are a melting pot of serious SEO professionals and entrepreneurs, facilitating invaluable networking opportunities and fostering a rich tapestry of knowledge sharing for long-term professional growth.",
    imageUrl: IMAGE_URLS.portrait5,
    imageAlt: 'Peter Drew mentoring a group',
    reverse: true,
    points: [
        "Individualized guidance tailored to specific business needs.",
        "A robust community of serious SEO professionals.",
        "Live and on-demand comprehensive training courses.",
        "Exclusive networking opportunities and group calls."
    ]
  },
  {
    id: 'impact',
    overline: 'Industry Impact & Innovation',
    title: "Pioneering Tools That Define Modern SEO",
    content: "Peter Drew's influence extends far beyond teaching. His creation of revolutionary software like RankBridge, ProfitMesh, and Entity Ranker has provided marketers worldwide with powerful tools for enhancing visibility and rankings. These developments reflect his commitment to innovation and practical solutions for real-world SEO challenges.",
    imageUrl: IMAGE_URLS.portrait4,
    imageAlt: 'Peter Drew speaking at a conference',
    reverse: false,
  }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "Drew's methods empowered our local business to dominate Google Business Profiles and local search. With tools like GBP Dominator, we've consistently achieved top positioning in geo-targeted results.",
        attribution: 'Local Business Owner',
        title: 'Local Businesses Transformed'
    },
    {
        quote: "Peter's SEO software and mentoring facilitated the scaling of our agency globally. We now dominate competitive niches that were previously untouchable, with over 1,000 agencies benefiting from his tools.",
        attribution: 'Global Agency CEO',
        title: 'Global Agency Growth'
    },
    {
        quote: "By applying Drew's strategies, an ambitious entrepreneur transitioned from struggling in a competitive niche to dominating local search, achieving a threefold increase in organic traffic in just six months.",
        attribution: 'Ambitious Entrepreneur',
        title: "An Entrepreneur's Breakthrough"
    }
];
