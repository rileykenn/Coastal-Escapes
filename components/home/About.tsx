"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-24 bg-sand-50 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Image Grid/Collage */}
                    <motion.div
                        className="w-full md:w-1/2 relative min-h-[500px]"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="absolute top-0 left-0 w-3/4 h-3/4 z-10">
                            <Image
                                src="/images/1.jpg"
                                alt="Lifestyle Interior"
                                fill
                                className="object-cover rounded-sm shadow-2xl"
                            />
                        </div>
                        <div className="absolute bottom-0 right-0 w-2/3 h-2/3 z-20 translate-y-10 translate-x-10">
                            <Image
                                src="/images/7.jpg"
                                alt="Coastal Detail"
                                fill
                                className="object-cover rounded-sm shadow-xl"
                            />
                        </div>
                        {/* Decorative Element */}
                        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-sand-200/50 rounded-full blur-3xl -z-10" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        className="w-full md:w-1/2 space-y-8"
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="text-sand-600 text-sm uppercase tracking-[0.2em] font-medium">
                            About Our Approach
                        </span>
                        <h2 className="text-4xl md:text-5xl font-light text-ocean-950 leading-tight">
                            Curating moments of <span className="italic font-serif text-sand-600">stillness</span> by the sea.
                        </h2>
                        <p className="text-ocean-900/70 text-lg leading-relaxed font-light">
                            We specialize in creating effortless escape experiences in the Shoalhaven region. For owners, we provide meticulous property stewardship; for guests, we offer a seamless gateway to the coastal lifestyle.
                        </p>

                        <div className="grid grid-cols-2 gap-8 pt-4">
                            <div>
                                <h4 className="text-2xl font-normal text-ocean-900 mb-2">98%</h4>
                                <p className="text-sm text-sand-600 uppercase tracking-wider">Occupancy Rate</p>
                            </div>
                            <div>
                                <h4 className="text-2xl font-normal text-ocean-900 mb-2">5.0</h4>
                                <p className="text-sm text-sand-600 uppercase tracking-wider">Guest Rating</p>
                            </div>
                        </div>

                        <motion.div whileHover={{ x: 10 }} className="pt-4">
                            <a href="/about" className="text-ocean-900 border-b border-ocean-900/20 pb-1 hover:border-ocean-900 transition-colors uppercase tracking-widest text-sm">
                                Read Our Story
                            </a>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
