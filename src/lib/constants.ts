

import { Service, BlogPost, Testimonial, FAQ } from '../utils/types';

export const SERVICES: Service[] = [
    {
        id: 'exterior',
        title: 'Exterior Detailing',
        description: 'Comprehensive cleaning and polishing of your vehicle\'s exterior surfaces to restore a showroom shine.',
        icon: 'Droplets',
        image: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'interior',
        title: 'Interior Detailing',
        description: 'Deep cleaning of seats, carpets, and dashboard to ensure a fresh and inviting cabin environment.',
        icon: 'UserCheck',
        image: 'https://images.unsplash.com/photo-1507133366044-c99f27df5540?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'paint',
        title: 'Paint Correction',
        description: 'Expert removal of swirls, scratches, and oxidation to achieve a flawless, mirror-like finish.',
        icon: 'SprayCan',
        image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'engine',
        title: 'Engine Diagnostics & Repair',
        description: 'Professional mechanical assessment and repair using state-of-the-art diagnostic equipment.',
        icon: 'Wrench',
        image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'electrical',
        title: 'Electrical System Repairs',
        description: 'Precise troubleshooting and repair of complex vehicle electrical components and wiring.',
        icon: 'Zap',
        image: 'https://images.unsplash.com/photo-1632733711679-5292d603102d?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 'suspension',
        title: 'Suspension & Brake Services',
        description: 'Essential maintenance and repair for safety-critical components like brakes and suspension.',
        icon: 'Settings',
        image: 'https://images.unsplash.com/photo-1489275960194-dc5f583597d3?auto=format&fit=crop&q=80&w=800'
    }
];

export interface TestimonialWithImage extends Testimonial {
    showcaseImage: string;
}

export const TESTIMONIALS: TestimonialWithImage[] = [
    {
        id: '1',
        name: 'Elsa Verina',
        role: 'CEO Founder',
        quote: "I can't thank Travice enough for the outstanding service they provided. The interior detailing completely revitalized my car's cabin. It looked and smelled fantastic. They also went above and beyond by fixing an electrical problem that had been bothering me for months.",
        avatar: 'https://i.pravatar.cc/150?u=elsa',
        showcaseImage: 'https://images.unsplash.com/photo-1541443131876-44b03de101c5?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: '2',
        name: 'Marcus Thorne',
        role: 'Collector',
        quote: "The precision paint correction on my vintage Porsche was beyond my expectations. Travice treated my car like a piece of art. The molecular bonding sealant they applied has kept the showroom glow through three cross-country trips already.",
        avatar: 'https://i.pravatar.cc/150?u=marcus',
        showcaseImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: '3',
        name: 'Sarah Jenkins',
        role: 'Rally Driver',
        quote: "Mechanical reliability is everything in my world. Travice handles all my performance tuning and engine analytics. Their technical expertise is world-class, and the peace of mind knowing my car is in their hands is invaluable.",
        avatar: 'https://i.pravatar.cc/150?u=sarah',
        showcaseImage: 'https://images.unsplash.com/photo-1546443046-ed1ce6ffd1a?auto=format&fit=crop&q=80&w=800'
    }
];

export const FAQS: FAQ[] = [
    {
        id: '1',
        question: 'How Often Should I Have My Car Professionally Detailed?',
        answer: 'The frequency of professional car detailing depends on various factors such as your driving habits, weather conditions, and personal preference. As a general guideline, it is recommended to have your car detailed at least once or twice a year to maintain its appearance and protect its value.'
    },
    {
        id: '2',
        question: 'Can Car Detailing Remove Scratches From My Vehicle\'s Paint?',
        answer: 'Minor surface scratches and swirl marks can often be removed or significantly reduced through professional paint correction and polishing. However, deep scratches that have penetrated the clear coat may require more intensive paint repair.'
    },
    {
        id: '3',
        question: 'How Long Does It Take To Detail A Car?',
        answer: 'A standard interior and exterior detail usually takes between 3 to 6 hours. More comprehensive services like ceramic coating or deep paint correction can take 1 to 2 full days.'
    },
    {
        id: '4',
        question: 'What Types Of Car Repair Services Do You Offer?',
        answer: 'We offer a wide range of repairs including engine diagnostics, brake replacement, suspension work, electrical repairs, and scheduled maintenance services.'
    }
];

export const BLOG_POSTS: BlogPost[] = [
    {
        id: '1',
        title: 'Electrical Mysteries Unraveled: Common Car Electrical Issues And How To Address Them',
        date: 'July 4, 2024',
        category: 'Repair',
        excerpt: 'Modern vehicles rely heavily on complex electrical systems. From battery drainage to faulty sensors, we explore common issues...',
        image: 'https://images.unsplash.com/photo-1590674852885-ce81b428d067?auto=format&fit=crop&q=80&w=800',
        comments: 0
    },
    {
        id: '2',
        title: 'Beyond The Surface: The Importance Of Interior Detailing For A Fresh And Inviting Car',
        date: 'July 4, 2024',
        category: 'Detailing',
        excerpt: 'While the exterior gets the most attention, the interior is where you spend your time. Learn why deep cleaning is essential...',
        image: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800',
        comments: 0
    }
];
