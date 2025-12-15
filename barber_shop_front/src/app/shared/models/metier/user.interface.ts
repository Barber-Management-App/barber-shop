import {UserRole} from '../../enums/user.role.enum';
import {UUID} from 'node:crypto';
import {Gender} from '../../enums/gender.enum';
import {Offer} from '../app/app.models';

export interface User {
    id: UUID;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    phoneNumber: string;
    userRole: UserRole;

    createdAt: Date | undefined;
    updatedAt: Date | undefined
}

export interface Person extends User {
    gender: Gender;
}

export interface Stylist extends User {
    specialities: Array<Offer>;
}
