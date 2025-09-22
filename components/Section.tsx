
import React from 'react';
import type { SectionData } from '../types';

const Section: React.FC<SectionData> = ({ id, overline, title, content, imageUrl, imageAlt, reverse = false, points }) => {
  const imageColumn = (
    <div className="w-full lg:w-1/2 flex justify-center items-center p-8">
      <img src={imageUrl} alt={imageAlt} className="rounded-lg shadow-2xl object-cover max-h-[500px]" loading="lazy" />
    </div>
  );

  const textColumn = (
    <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
      <h3 className="text-base text-indigo-400 font-semibold tracking-wider uppercase">{overline}</h3>
      <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">{title}</h2>
      <p className="mt-4 text-lg text-gray-300">{content}</p>
      {points && (
        <ul className="mt-6 space-y-4">
          {points.map((point, index) => (
             <li key={index} className="flex items-start">
                <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-green-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <p className="ml-3 text-base text-gray-300">{point}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <section id={id} className="py-16 sm:py-24 bg-gray-900">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col ${reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
        {imageColumn}
        {textColumn}
      </div>
    </section>
  );
};

export default Section;
