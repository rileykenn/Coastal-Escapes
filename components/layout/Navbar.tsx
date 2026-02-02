"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Listings", href: "/#listings" },
        { name: "About", href: "/#about" },
        { name: "Contact", href: "/#contact" },
    ];

    return (
        <nav
            className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm py-4 transition-all duration-300"
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="relative z-50 flex items-center gap-3">
                    <div className="relative h-12 w-12 rounded-full overflow-hidden border border-ocean-100">
                        <Image src="/logo.jpg" alt="Coastal Escapes" fill className="object-cover" />
                    </div>
                    <span className="text-xl font-semibold tracking-widest uppercase text-ocean-950">
                        Coastal Escapes
                    </span>
                </Link>

                {/* Desktop Navigation */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm uppercase tracking-widest hover:text-sand-500 transition-colors text-ocean-900"
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link
                        href="/#contact"
                        className="px-6 py-2 rounded-full text-sm uppercase tracking-wider transition-all bg-ocean-900 text-white hover:bg-ocean-800"
                    >
                        Book Now
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden z-50">
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="p-2 text-ocean-900"
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: isMobileMenuOpen ? 1 : 0, y: isMobileMenuOpen ? 0 : -20 }}
                style={{ pointerEvents: isMobileMenuOpen ? "auto" : "none" }}
                className="absolute top-0 left-0 w-full h-screen bg-sand-50 flex flex-col items-center justify-center gap-8 md:hidden"
            >
                {navLinks.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="text-2xl font-light text-ocean-950 hover:text-sand-600 transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}
            </motion.div>
        </nav>
    );
}
