import { notFound } from "next/navigation";
import Gallery from "@/components/property/Gallery";
import BookingForm from "@/components/property/BookingForm";
import PropertyDetails from "@/components/property/PropertyDetails";

// Mock Data Source (In a real app, fetch from CMS/DB)
const PROPERTIES_DATA: Record<string, any> = {
    "hyams-beach-retreat": {
        id: "hyams-beach-retreat",
        title: "Hyams Beach Retreat",
        location: "Hyams Beach",
        images: ["/images/4.jpg", "/images/5.jpg", "/images/6.jpg"],
        description: "Experience the whitest sands in the world right at your doorstep. This modern coastal retreat offers seamless indoor-outdoor living, designed for relaxation and reconnection. Wake up to the sound of waves and gentle sea breeze.",
    },
    "vincentia-villa": {
        id: "vincentia-villa",
        title: "Vincentia Coastal Villa",
        location: "Vincentia",
        images: ["/images/5.jpg", "/images/6.jpg", "/images/4.jpg"],
        description: "A stunning architectural villa perched above layout Jervis Bay. Featuring panoramic ocean views, a chef's kitchen, and a private plunge pool. The perfect sanctuary for your south coast escape.",
    },
    "huskisson-harbour": {
        id: "huskisson-harbour",
        title: "Huskisson Harbour View",
        location: "Huskisson",
        images: ["/images/6.jpg", "/images/4.jpg", "/images/5.jpg"],
        description: "Located in the heart of Huskisson, this luxury apartment puts you steps away from the best cafes and whale watching cruises. Enjoy sunset drinks on your expansive private balcony.",
    }
};

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function PropertyPage({ params }: PageProps) {
    const { id } = await params;
    const property = PROPERTIES_DATA[id];

    if (!property) {
        notFound();
    }

    return (
        <div className="bg-white min-h-screen pb-24">
            <Gallery images={property.images} />

            <div className="container mx-auto px-6 mt-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <PropertyDetails
                            title={property.title}
                            location={property.location}
                            description={property.description}
                        />
                    </div>

                    {/* Sidebar / Booking */}
                    <div className="lg:col-span-1">
                        <BookingForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
