
export interface Service {
    id: string;
    title: string;
    description: string;
    icon: string;
    image: string;
}

export interface BlogPost {
    id: string;
    title: string;
    date: string;
    category: string;
    excerpt: string;
    image: string;
    comments: number;
}

export interface Testimonial {
    id: string;
    name: string;
    role: string;
    quote: string;
    avatar: string;
}

export interface FAQ {
    id: string;
    question: string;
    answer: string;
}
