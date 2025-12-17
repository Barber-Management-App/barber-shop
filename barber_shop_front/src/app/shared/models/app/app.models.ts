/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA.
 */

import {User} from '../metier/user.interface';
import {Country} from '../../enums/country.enum';
import {PoolState} from '../../enums/pool.state.enum';
import {ProductCategory} from '../../enums/product.category.enum';
import {UUID} from 'node:crypto';

export interface Offer {
    id: UUID;
    name: string;
    description: string;
    imageUrl: string | undefined;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface Category {
    id: UUID;
    name: string;
    description: string;
    offers: Array<Offer>;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface Address {
    id: string | undefined;
    country: Country;
    city: string;
    firstLine: string;
    secondLine: string | undefined;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface Order {
    id: string | undefined;
    products: Array<Product>;
    orderingUser: User;
    globalAmount: string | number;
    orderOn: Date;
    estimatedDeliveryDate: Date;
    comeFrom: String;
    status: OrderStatusTracking;
    deliveryAddress: Address | undefined;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface OrderStatusTracking {
    id: string | undefined;
    currentStatus: OrderStatus;
    datePayment: Date | undefined;
    dateShipped: Date | undefined;
    dateDeliveredAbroad: Date | undefined;
    dateInTransit: Date | undefined;
    dateDeliveredToCameroon: Date | undefined;
    dateDelivered: Date | undefined;

    createdAt: Date | undefined;
    updatedAt: Date | undefined;
}


export enum OrderStatus {
    PAYMENT = 'Payment',
    SHIPPED = 'Shipped',
    DELIVERED_ABROAD = 'Delivered abroad',
    IN_TRANSIT = 'In transit',
    DELIVERED_TO_CAMEROON = 'Delivered to cameroon',
    DELIVERED = 'Delivered',
}

export interface Commentaire {
    id: string | undefined;
    creatorUser: User;
    message: String;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface Pool {
    id: string | undefined;
    product: Product;
    quantity: Number;
    commentaireList: Array<Commentaire>;
    participantList: Array<User>;
    state: PoolState;

    createdAt: Date | undefined;
    updatedAt: Date | undefined

}

export interface Product {
    id: string | undefined;
    productName: string;
    variation: string | undefined;
    description: string | undefined;
    links: string | undefined;
    picture: string | undefined;
    price: number;
    weight: number;
    category: ProductCategory;
    provenance: Address | undefined;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface Telephone {
    id: string | undefined;
    country: Country;
    phoneNumber: number;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface Appointment {
    id: string | undefined;
    customer: User;
    stylist: User;
    offer: Offer;
    appointmentDate: Date;
    status: AppointmentStatus;
    notes: string | undefined;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export enum AppointmentStatus {
    PENDING = 'Pending',
    CONFIRMED = 'Confirmed',
    COMPLETED = 'Completed',
    CANCELLED = 'Cancelled'
}

export interface Rating {
    id: string | undefined;
    appointment: Appointment;
    customer: User;
    stylist: User;
    offer: Offer;
    rating: number; // 1-5
    comment: string | undefined;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}