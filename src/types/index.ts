import type { StaticImageData } from 'next/image';

export interface Service {
    id: number;
    name: string;
    category: string;
    image: string | StaticImageData;
    alt: string;
    description?: string;
    priceStart?: number;
}

export interface Booking {
    id: string;
    serviceId: number;
    userId?: string;
    userName: string;
    userPhone: string;
    date: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    address: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'customer' | 'admin' | 'technician';
    profilePicture?: string;
    address?: string;
    bookingsCount?: number;
    lastLogin?: string;
}
