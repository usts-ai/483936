export interface Auction {
  id: number;
  title: string;
  image: string;
  currentBid: number;
  endTime: Date;
  participants: number;
  category: string;
  isHot: boolean;
}

export interface Category {
  id: number;
  name: string;
  image: string;
  count: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  text: string;
  rating: number;
}

export interface Step {
  id: number;
  number: string;
  title: string;
  description: string;
}

const now = Date.now();

export const liveAuctions: Auction[] = [
  {
    id: 1,
    title: "Toile Abstraite \u2014 Collection Moderne",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80",
    currentBid: 12500,
    endTime: new Date(now + 2 * 3600000 + 34 * 60000),
    participants: 18,
    category: "Art",
    isHot: true,
  },
  {
    id: 2,
    title: "Montre Automatique Vintage 1960",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80",
    currentBid: 8750,
    endTime: new Date(now + 5 * 3600000 + 12 * 60000),
    participants: 24,
    category: "Montres",
    isHot: true,
  },
  {
    id: 3,
    title: "Collier Diamants et Saphirs",
    image: "https://images.unsplash.com/photo-1515562141589-67f0d999b36b?w=800&q=80",
    currentBid: 34200,
    endTime: new Date(now + 1 * 3600000 + 5 * 60000),
    participants: 31,
    category: "Bijoux",
    isHot: false,
  },
  {
    id: 4,
    title: "Porsche 911 Classic 1973",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80",
    currentBid: 185000,
    endTime: new Date(now + 8 * 3600000 + 45 * 60000),
    participants: 12,
    category: "Automobiles",
    isHot: true,
  },
  {
    id: 5,
    title: "Villa Contemporaine Vue Mer",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    currentBid: 450000,
    endTime: new Date(now + 24 * 3600000),
    participants: 8,
    category: "Immobilier",
    isHot: false,
  },
  {
    id: 6,
    title: "Collection Grands Crus Bordeaux 2005",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&q=80",
    currentBid: 5600,
    endTime: new Date(now + 3 * 3600000 + 22 * 60000),
    participants: 15,
    category: "Vins",
    isHot: false,
  },
];

export const categories: Category[] = [
  {
    id: 1,
    name: "Art & Peintures",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&q=80",
    count: 234,
  },
  {
    id: 2,
    name: "Bijoux & Pierres",
    image: "https://images.unsplash.com/photo-1515562141589-67f0d999b36b?w=600&q=80",
    count: 189,
  },
  {
    id: 3,
    name: "Montres de Luxe",
    image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80",
    count: 156,
  },
  {
    id: 4,
    name: "Automobiles",
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    count: 87,
  },
  {
    id: 5,
    name: "Immobilier",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
    count: 64,
  },
  {
    id: 6,
    name: "Vins & Spiritueux",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&q=80",
    count: 312,
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Marie Dupont",
    role: "Collectionneuse d\u2019art",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    text: "ADN Ench\u00e8res a transform\u00e9 ma fa\u00e7on de collectionner. L\u2019interface est intuitive et les ench\u00e8res en temps r\u00e9el sont passionnantes\u00a0!",
    rating: 5,
  },
  {
    id: 2,
    name: "Thomas Bernard",
    role: "Amateur de montres",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    text: "J\u2019ai trouv\u00e9 des pi\u00e8ces exceptionnelles \u00e0 des prix incroyables. Le syst\u00e8me de notifications est tr\u00e8s pratique pour ne rien manquer.",
    rating: 5,
  },
  {
    id: 3,
    name: "Sophie Leclerc",
    role: "Investisseuse immobilier",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
    text: "La plateforme est s\u00e9curis\u00e9e et les transactions sont transparentes. Je recommande ADN Ench\u00e8res sans h\u00e9sitation\u00a0!",
    rating: 5,
  },
];

export const howItWorks: Step[] = [
  {
    id: 1,
    number: "01",
    title: "Inscription",
    description:
      "Cr\u00e9ez votre compte en quelques clics et acc\u00e9dez \u00e0 toutes les ench\u00e8res disponibles.",
  },
  {
    id: 2,
    number: "02",
    title: "D\u00e9couvrez",
    description:
      "Parcourez notre catalogue d\u2019objets exceptionnels et trouvez la perle rare.",
  },
  {
    id: 3,
    number: "03",
    title: "Ench\u00e9rissez",
    description:
      "Placez vos ench\u00e8res en temps r\u00e9el et suivez l\u2019\u00e9volution des prix instantan\u00e9ment.",
  },
  {
    id: 4,
    number: "04",
    title: "Remportez",
    description:
      "Gagnez l\u2019ench\u00e8re et recevez votre acquisition en toute s\u00e9curit\u00e9.",
  },
];

export const stats = [
  { label: "Objets vendus", value: 15420, suffix: "+" },
  { label: "Utilisateurs actifs", value: 8300, suffix: "+" },
  { label: "Ench\u00e8res r\u00e9alis\u00e9es", value: 42000, suffix: "+" },
  { label: "Taux de satisfaction", value: 98, suffix: "%" },
];
