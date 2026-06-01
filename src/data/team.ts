import { TeamMember } from '../types';

export const team: TeamMember[] = [
  {
    id: 1,
    name: 'Dr. Catherine Hayes',
    role: 'Chief Pharmacy Officer',
    bio: 'Dr. Hayes brings over 20 years of pharmaceutical expertise and has led clinical research programs at top academic medical centers before joining PharmaPlus.',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face',
    credentials: 'PharmD, RPh, BCPS',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    id: 2,
    name: 'Dr. Marcus Webb',
    role: 'Medical Director',
    bio: 'A board-certified internal medicine physician with specializations in preventive medicine and clinical nutrition. Dr. Webb oversees all clinical protocols and product safety standards.',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    credentials: 'MD, FACP, Board Certified',
    social: {
      linkedin: '#',
    },
  },
  {
    id: 3,
    name: 'Dr. Aisha Patel',
    role: 'Director of Quality Assurance',
    bio: 'With a background in pharmaceutical sciences and regulatory affairs, Dr. Patel ensures every product meets the highest standards of purity, potency, and safety.',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&h=400&fit=crop&crop=face',
    credentials: 'PhD Pharmaceutical Sciences, RAC',
    social: {
      linkedin: '#',
      twitter: '#',
    },
  },
  {
    id: 4,
    name: 'Thomas Brennan',
    role: 'Head of Customer Health',
    bio: 'A licensed pharmacist with 15 years of clinical and retail experience. Thomas leads our team of healthcare advisors in providing personalized guidance to every customer.',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop&crop=face',
    credentials: 'RPh, CDE, Certified Pharmacist',
    social: {
      linkedin: '#',
    },
  },
];
