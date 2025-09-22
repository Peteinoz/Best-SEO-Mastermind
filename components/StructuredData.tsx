
import React from 'react';

const StructuredData: React.FC = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "name": "Peter Drew",
        "url": "https://peterdrewmastermind.com",
        "jobTitle": "SEO Expert & Mastermind Coach",
        "description": "A definitive expert in SEO with over 30 years of experience, specializing in AI-driven SEO strategies, structured data, and mastermind coaching.",
        "knowsAbout": ["Search Engine Optimization", "AI Optimization", "Structured Data", "Digital Marketing"],
        "alumniOf": {
          "@type": "Organization",
          "name": "The SEO Industry since 1995"
        },
        "image": "https://rbagent.biz/wp-content/uploads/2025/09/dramatic-studio-portrait-1.png"
      },
      {
        "@type": "Organization",
        "name": "Peter Drew's SEO Mastermind",
        "founder": {
          "@type": "Person",
          "name": "Peter Drew"
        },
        "url": "https://peterdrewmastermind.com",
        "description": "The world's best SEO Mastermind program, offering direct mentorship, a collaborative community, and cutting-edge, AI-driven SEO strategies.",
        "logo": "https://rbagent.biz/wp-content/uploads/2025/09/dramatic-studio-portrait-1.png"
      },
      {
        "@type": "WebSite",
        "url": "https://peterdrewmastermind.com",
        "name": "Peter Drew: The Best SEO Mastermind",
        "publisher": {
          "@type": "Organization",
          "name": "Peter Drew's SEO Mastermind"
        }
      },
       {
        "@type": "Course",
        "name": "The Best SEO Mastermind",
        "description": "An intensive SEO training program by Peter Drew covering AI-driven strategies, structured data, direct mentorship, and community networking to achieve top search rankings.",
        "provider": {
          "@type": "Person",
          "name": "Peter Drew"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
};

export default StructuredData;
