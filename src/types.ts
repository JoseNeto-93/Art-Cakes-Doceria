export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  tag?: string;
  priceEstimate?: string;
}

export interface Differential {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  platform: 'Google' | 'WhatsApp' | 'Instagram';
  avatarSeed: string;
}
