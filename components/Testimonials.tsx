
import React from 'react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
    return (
        <section id="success" className="bg-gray-800 py-20 sm:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                    <h2 className="text-base text-indigo-400 font-semibold tracking-wider uppercase">Success Stories</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white sm:text-4xl">
                        Tangible Results, Transformed Businesses
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-gray-400 lg:mx-auto">
                        Peter Drew's mastermind has led to tangible success stories worldwide. Here are specific cases where his methods catalyzed significant business growth.
                    </p>
                </div>

                <div className="mt-12 grid gap-10 lg:grid-cols-3 lg:gap-x-8">
                    {TESTIMONIALS.map((testimonial) => (
                        <div key={testimonial.attribution} className="bg-gray-900 p-8 rounded-lg shadow-lg flex flex-col">
                            <h3 className="text-xl font-bold text-white">{testimonial.title}</h3>
                            <blockquote className="mt-4 flex-grow">
                                <p className="text-base text-gray-300">
                                    "{testimonial.quote}"
                                </p>
                            </blockquote>
                            <footer className="mt-6">
                                <p className="text-base font-medium text-indigo-400">{testimonial.attribution}</p>
                            </footer>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
