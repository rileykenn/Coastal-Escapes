"use client";

import { motion } from "framer-motion";
import PropertyCard from "@/components/ui/PropertyCard";

// Mock Data
const PROPERTIES = [
    {
        id: "hyams-beach-retreat",
        title: "Hyams Beach Retreat",
        location: "Hyams Beach",
        image: "/images/4.jpg",
        price: "$450",
        guests: 6,
        beds: 3,
        baths: 2,
    },
    {
        id: "vincentia-villa",
        title: "Vincentia Coastal Villa",
        location: "Vincentia",
        image: "/images/5.jpg",
        price: "$380",
        guests: 4,
        beds: 2,
        baths: 2,
    },
    {
        id: "huskisson-harbour",
        title: "Huskisson Harbour View",
        location: "Huskisson",
        image: "/images/6.jpg",
        price: "$550",
        guests: 8,
        beds: 4,
        baths: 3,
    },
];

export default function FeaturedListings() {
    return (
        <section id="listings" className="py-24 bg-white">
            <div className="container mx-auto px-6">
                <motion.div
                    className="text-center mb-16 space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <span className="text-sand-600 text-sm uppercase tracking-[0.2em] font-medium">
                        Our Collection
                    </span>
                    <h2 className="text-4xl md:text-5xl font-light text-ocean-950">
                        Featured Conversions
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROPERTIES.map((property, index) => (
                        <PropertyCard key={property.id} property={property} index={index} />
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a href="#" className="inline-block border border-ocean-900/10 px-8 py-3 rounded-full text-ocean-900 uppercase tracking-widest text-sm hover:bg-ocean-900 hover:text-white transition-all duration-300">
                        View All Properties
                    </a>
                </div>
            </div>
        </section>
    );
}
