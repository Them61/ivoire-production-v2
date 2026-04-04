import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  city: string;
  description: string;
  image_url: string;
  video_url?: string;
  status: 'upcoming' | 'past';
  price_ga: number;
  price_vip: number;
}

export interface Lead {
  email: string;
  type: 'newsletter' | 'vip_request';
  event_id?: string;
  name?: string;
  phone?: string;
  message?: string;
}
