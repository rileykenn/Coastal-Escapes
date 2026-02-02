"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";

export default function BookingForm() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDates, setSelectedDates] = useState<string | null>("Select dates");

    // Mock Calendar Days
    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    return (
        <div className="bg-white rounded-xl shadow-lg border border-sand-100 p-6 sticky top-24">
            <div className="mb-6 border-b border-sand-100 pb-6">
                <span className="text-2xl font-light text-ocean-950">$450</span>
                <span className="text-sand-600 text-sm"> / night</span>
            </div>

            <div
                className="border border-sand-200 rounded-lg mb-6 overflow-hidden cursor-pointer hover:border-sand-400 transition-colors"
                onClick={() => setIsModalOpen(true)}
            >
                <div className="bg-sand-50 p-3 text-xs uppercase tracking-wider text-sand-600 border-b border-sand-200 flex justify-between items-center">
                    <span>Check Availability</span>
                    <CalendarIcon size={14} />
                </div>

                {/* Visual Calendar Mock */}
                <div className="p-4 bg-white">
                    <div className="flex items-center justify-between mb-4 text-ocean-900 text-sm font-medium">
                        <ChevronLeft size={16} className="text-sand-400" />
                        <span>February 2026</span>
                        <ChevronRight size={16} className="text-sand-400" />
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-xs text-sand-500 mb-2">
                        <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                    </div>
                    <div className="grid grid-cols-7 gap-1 text-center text-sm text-ocean-950">
                        <span className="text-transparent">0</span>
                        <span className="text-transparent">0</span>
                        {days.map(d => (
                            <div
                                key={d}
                                className={`
                            h-8 flex items-center justify-center rounded-full hover:bg-sand-100 transition-colors
                            ${d === 15 || d === 16 ? "bg-ocean-900 text-white hover:bg-ocean-800" : ""}
                            ${d < 15 && d > 12 ? "bg-sand-50 text-sand-300 line-through" : ""}
                        `}
                            >
                                {d}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <button
                onClick={() => setIsModalOpen(true)}
                className="w-full bg-ocean-900 text-white py-4 rounded-full uppercase tracking-widest text-sm hover:bg-ocean-800 transition-all shadow-md active:scale-95"
            >
                Request Dates
            </button>

            <p className="text-center text-xs text-sand-500 mt-4">
                You won't be charged yet
            </p>

            {/* Booking Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                        onClick={() => setIsModalOpen(false)}
                    />
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-2xl p-8 w-full max-w-md relative z-10 shadow-2xl"
                    >
                        <h3 className="text-2xl font-light text-ocean-950 mb-6">Request Booking</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-sand-600 mb-2">Full Name</label>
                                <input type="text" className="w-full border border-sand-200 rounded-lg p-3 focus:outline-none focus:border-ocean-500" placeholder="Jane Doe" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-sand-600 mb-2">Email Address</label>
                                <input type="email" className="w-full border border-sand-200 rounded-lg p-3 focus:outline-none focus:border-ocean-500" placeholder="jane@example.com" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-widest text-sand-600 mb-2">Message</label>
                                <textarea className="w-full border border-sand-200 rounded-lg p-3 focus:outline-none focus:border-ocean-500 h-24" placeholder="I'm interested in these dates..." />
                            </div>
                            <button className="w-full bg-ocean-900 text-white py-3 rounded-lg uppercase tracking-widest text-sm hover:bg-ocean-800">
                                Send Request
                            </button>
                        </form>
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className="absolute top-4 right-4 text-sand-400 hover:text-ocean-950"
                        >
                            ✕
                        </button>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
