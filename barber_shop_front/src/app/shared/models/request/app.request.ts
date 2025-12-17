/*
 * Copyright (c) 2025, Bruno NDUWARUGIRA.
 */

import {Gender} from '../../enums/gender.enum';
import {Offer} from '../app/app.models';

export interface RegisterRequest {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phoneNumber: string;
    gender: Gender
}

export interface LoginRequest {
    email: string;
    password: string
}

export interface RegisterStylistRequest {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phoneNumber: string;
    specialitiesNames: Array<Offer>
}

export interface CategoryRequest {
    name: string;
    description: string;
}

export interface OfferRequest {
    name: string;
    description: string;
    categoryName: string;
    duration: number;
}

export interface AppointmentRequest {
    customerId: string;
    stylistId: string;
    offerId: string;
    appointmentDate: Date;
    notes?: string;
}

export interface RatingRequest {
    appointmentId: string;
    rating: number; // 1-5
    comment?: string;
}