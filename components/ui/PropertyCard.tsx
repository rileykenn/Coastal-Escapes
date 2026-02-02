"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Users, Bed, Bath } from "lucide-react";

interface PropertyProps {
    id: string;
    title: string;
    location: string;
    image: string;
    price: string;
    guests: number;
    beds: number;
    baths: number;
}

export default function PropertyCard({ property, index }: { property: PropertyProps; index: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -10 }}
            className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-sand-200"
        >
            <Link href={`/property/${property.id}`} className="block">
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden">
                    <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-300" />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-ocean-900 tracking-wider">
                        {property.price} / night
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex items-center gap-2 text-sand-600 text-xs font-medium uppercase tracking-widest mb-2">
                        <MapPin size={14} />
                        {property.location}
                    </div>
                    <h3 className="text-xl font-medium text-ocean-950 mb-4 group-hover:text-ocean-600 transition-colors">
                        {property.title}
                    </h3>

                    <div className="flex items-center justify-between border-t border-sand-100 pt-4 text-gray-500 text-sm">
                        <div className="flex items-center gap-2">
                            <Users size={16} />
                            <span>{property.guests} Guests</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Bed size={16} />
                            <span>{property.beds} Beds</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Bath size={16} />
                            <span>{property.baths} Baths</span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
