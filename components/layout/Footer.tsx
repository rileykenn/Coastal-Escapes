import Link from "next/link";
import { Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-ocean-950 text-white pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                    {/* Brand */}
                    <div className="space-y-6">
                        <h3 className="text-2xl uppercase tracking-widest font-light">Coastal Escapes</h3>
                        <p className="text-white/60 leading-relaxed max-w-sm">
                            Providing premium Airbnb co-hosting and property management services in the Shoalhaven region.
                        </p>
                    </div>

                    {/* Links */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-medium">Quick Links</h4>
                        <ul className="space-y-4 text-white/60">
                            <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                            <li><Link href="/#listings" className="hover:text-white transition-colors">Our Properties</Link></li>
                            <li><Link href="/#about" className="hover:text-white transition-colors">About Us</Link></li>
                            <li><Link href="/contact" className="hover:text-white transition-colors">Owner Inquiry</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="space-y-6">
                        <h4 className="text-lg font-medium">Contact</h4>
                        <div className="space-y-4 text-white/60">
                            <a href="mailto:hello@coastalescapes.com.au" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Mail size={18} />
                                <span>hello@coastalescapes.com.au</span>
                            </a>
                            <div className="flex items-center gap-3">
                                <Phone size={18} />
                                <span>+61 400 000 000</span>
                            </div>
                            <a href="#" className="flex items-center gap-3 hover:text-white transition-colors">
                                <Instagram size={18} />
                                <span>@coastalescapes</span>
                            </a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-white/40 text-sm">
                    <p>© {new Date().getFullYear()} Coastal Escapes Shoalhaven. All rights reserved.</p>
                    <div className="mt-4 md:mt-0">
                        <p>Designed with Quiet Luxury.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
