import {Offer, Appointment, AppointmentStatus} from '../models/app/app.models';
import {User} from '../models/metier/user.interface';
import {UserRole} from '../enums/user.role.enum';

// Helper function to generate UUID compatible with browser
function generateUUID(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Mock Offers Data
export const MOCK_OFFERS: Offer[] = [
    {
        id: generateUUID() as any,
        name: 'Coupe Classique',
        description: 'Une coupe de cheveux classique et élégante pour un look professionnel. Parfait pour tous les styles.',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: generateUUID() as any,
        name: 'Coupe Moderne',
        description: 'Une coupe tendance et moderne qui met en valeur votre personnalité. Style contemporain garanti.',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: generateUUID() as any,
        name: 'Rasage Traditionnel',
        description: 'Rasage à l\'ancienne avec serviette chaude et produits de qualité. Une expérience de détente complète.',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: generateUUID() as any,
        name: 'Coupe + Barbe',
        description: 'Forfait complet : coupe de cheveux et entretien de la barbe. Look soigné et harmonieux.',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: generateUUID() as any,
        name: 'Soin Capillaire',
        description: 'Traitement capillaire complet avec produits professionnels pour des cheveux sains et brillants.',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: generateUUID() as any,
        name: 'Coloration',
        description: 'Service de coloration professionnel avec une large gamme de couleurs. Résultat naturel et durable.',
        imageUrl: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
    }
];

// Mock Users
const MOCK_STYLIST: User = {
    id: generateUUID() as any,
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@barbershop.com',
    password: '',
    phoneNumber: '+33612345678',
    userRole: UserRole.STYLIST,
    createdAt: new Date(),
    updatedAt: new Date()
};

const MOCK_CUSTOMER: User = {
    id: generateUUID() as any,
    firstName: 'Pierre',
    lastName: 'Martin',
    email: 'pierre.martin@example.com',
    password: '',
    phoneNumber: '+33698765432',
    userRole: UserRole.CUSTOMER,
    createdAt: new Date(),
    updatedAt: new Date()
};

// Mock Appointments Data
export const MOCK_APPOINTMENTS: Appointment[] = [
    {
        id: generateUUID() as any,
        customer: MOCK_CUSTOMER,
        stylist: MOCK_STYLIST,
        offer: MOCK_OFFERS[0],
        appointmentDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // Dans 2 jours
        status: AppointmentStatus.CONFIRMED,
        notes: 'Préférence pour un style court sur les côtés',
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: generateUUID() as any,
        customer: MOCK_CUSTOMER,
        stylist: MOCK_STYLIST,
        offer: MOCK_OFFERS[2],
        appointmentDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // Il y a 5 jours
        status: AppointmentStatus.COMPLETED,
        notes: 'Client satisfait',
        createdAt: new Date(),
        updatedAt: new Date()
    },
    {
        id: generateUUID() as any,
        customer: MOCK_CUSTOMER,
        stylist: MOCK_STYLIST,
        offer: MOCK_OFFERS[3],
        appointmentDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // Dans 7 jours
        status: AppointmentStatus.PENDING,
        notes: undefined,
        createdAt: new Date(),
        updatedAt: new Date()
    }
];

