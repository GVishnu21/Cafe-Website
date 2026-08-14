export type DietaryTag = "vegan" | "gluten-free" | "vegetarian" | "contains-nuts";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags?: DietaryTag[];
}

export interface MenuCategory {
  id: string;
  label: string;
  items: MenuItem[];
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface DayHours {
  day: string;
  hours: string;
  isToday?: boolean;
}

export interface OrderLink {
  name: string;
  href: string;
}

export interface ReservationFormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  message?: string;
  honeypot?: string;
}

export interface NewsletterFormData {
  email: string;
  honeypot?: string;
}

export type FormStatus = "idle" | "submitting" | "success" | "error";
