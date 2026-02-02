import { Wifi, Car, Tv, Coffee, Wind, Utensils } from "lucide-react";

export default function PropertyDetails({ title, location, description }: { title: string; location: string; description: string }) {
    const amenities = [
        { icon: Wifi, label: "Fast Wi-Fi" },
        { icon: Car, label: "Free Parking" },
        { icon: Tv, label: "Smart TV" },
        { icon: Coffee, label: "Espresso Machine" },
        { icon: Wind, label: "Air Conditioning" },
        { icon: Utensils, label: "Full Kitchen" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <span className="text-sand-600 text-sm uppercase tracking-widest font-medium block mb-2">
                    {location}
                </span>
                <h1 className="text-4xl md:text-5xl font-light text-ocean-950 mb-6">
                    {title}
                </h1>
                <p className="text-ocean-900/70 leading-relaxed text-lg font-light">
                    {description}
                </p>
            </div>

            <div className="border-t border-sand-100 pt-8">
                <h3 className="text-lg font-medium text-ocean-950 mb-6">Amenities</h3>
                <div className="grid grid-cols-2 gap-4">
                    {amenities.map((item) => (
                        <div key={item.label} className="flex items-center gap-3 text-ocean-900/80">
                            <item.icon size={20} className="text-sand-600" />
                            <span className="text-sm">{item.label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
