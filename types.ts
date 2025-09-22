
export interface NavItem {
  name: string;
  href: string;
}

export interface SectionData {
  id: string;
  overline: string;
  title: string;
  content: string;
  imageUrl: string;
  imageAlt: string;
  reverse?: boolean;
  points?: string[];
}

export interface Testimonial {
  quote: string;
  attribution: string;
  title: string;
}

export interface Tool {
  name: string;
  description: string;
  icon: JSX.Element;
}
