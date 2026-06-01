export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  description: string;
  details: string;
  image: string;
  badge?: string;
  inStock: boolean;
  ingredients?: string;
  dosage?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
  location: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  credentials: string;
  social: {
    linkedin?: string;
    twitter?: string;
  };
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category: string;
}

export interface Stat {
  label: string;
  value: string;
  icon: string;
}
