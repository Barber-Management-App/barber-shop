import {Component, inject, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {AppointmentService} from '../services/appointment/appointment.service';
import {RatingService} from '../services/rating/rating.service';
import {Appointment, AppointmentStatus} from '../shared/models/app/app.models';
import {MOCK_APPOINTMENTS} from '../shared/mock-data/mock-data';

@Component({
    selector: 'app-appointments',
    imports: [CommonModule],
    templateUrl: './appointments.html',
    styleUrl: './appointments.scss'
})
export class Appointments implements OnInit {
    appointments: Appointment[] = [];
    loading = false;
    errorMessage: string = '';

    private appointmentService = inject(AppointmentService);
    private ratingService = inject(RatingService);
    private router = inject(Router);

    ngOnInit(): void {
        this.loadAppointments();
    }

    loadAppointments(): void {
        // ============================================
        // DONNÉES STATIQUES (MODE DÉMO)
        // ============================================
        // Les données statiques sont chargées par défaut
        this.appointments = [...MOCK_APPOINTMENTS];
        this.loading = false;
        this.errorMessage = '';

        // ============================================
        // APPEL API (COMMENTÉ - À RÉACTIVER)
        // ============================================
        // Pour utiliser l'API réelle, décommentez le code ci-dessous
        // et commentez les lignes ci-dessus (données statiques)
        /*
        this.loading = true;
        this.errorMessage = '';
        
        this.appointmentService.getAll().subscribe({
            next: (response) => {
                this.appointments = response || [];
                this.loading = false;
                this.errorMessage = '';
            },
            error: (error) => {
                console.error('Error loading appointments:', error);
                // En cas d'erreur, utiliser les données statiques en fallback
                this.appointments = [...MOCK_APPOINTMENTS];
                this.loading = false;
                this.errorMessage = 'Mode démo : Données statiques affichées (API non disponible)';
            }
        });
        */
    }

    goToHome(): void {
        this.router.navigate(['/home']);
    }

    createNewAppointment(): void {
        // TODO: Navigate to create appointment page or open modal
        console.log('Create new appointment');
    }

    viewAppointment(id: string | undefined): void {
        if (id) {
            // TODO: Navigate to appointment details or open modal
            console.log('View appointment:', id);
        }
    }

    rateAppointment(appointment: Appointment): void {
        if (appointment.id) {
            // Navigate to rating page with appointment ID
            this.router.navigate(['/rate', appointment.id]);
        }
    }

    formatDate(date: Date | string): string {
        const d = new Date(date);
        return d.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    getStatusClass(status: AppointmentStatus): string {
        switch (status) {
            case AppointmentStatus.PENDING:
                return 'bg-warning text-dark';
            case AppointmentStatus.CONFIRMED:
                return 'bg-info text-dark';
            case AppointmentStatus.COMPLETED:
                return 'bg-success';
            case AppointmentStatus.CANCELLED:
                return 'bg-danger';
            default:
                return 'bg-secondary';
        }
    }
}

