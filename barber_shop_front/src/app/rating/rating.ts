import {Component, inject, OnInit} from '@angular/core';
import {Router, ActivatedRoute} from '@angular/router';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {HttpErrorResponse} from '@angular/common/http';
import {AppointmentService} from '../services/appointment/appointment.service';
import {RatingService} from '../services/rating/rating.service';
import {Appointment, AppointmentStatus} from '../shared/models/app/app.models';
import {MOCK_APPOINTMENTS} from '../shared/mock-data/mock-data';

@Component({
    selector: 'app-rating',
    imports: [CommonModule, FormsModule],
    templateUrl: './rating.html',
    styleUrl: './rating.scss'
})
export class Rating implements OnInit {
    appointments: Appointment[] = [];
    selectedAppointment: Appointment | null = null;
    selectedAppointmentId: string = '';
    rating: number = 0;
    comment: string = '';
    submitting = false;
    loading = false;
    ratingSubmitted = false;
    errorMessage: string = '';

    private appointmentService = inject(AppointmentService);
    private ratingService = inject(RatingService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);

    ngOnInit(): void {
        // Check if appointment ID is provided in route
        const appointmentId = this.route.snapshot.paramMap.get('id');
        if (appointmentId) {
            this.selectedAppointmentId = appointmentId;
        }
        this.loadCompletedAppointments();
    }

    loadCompletedAppointments(): void {
        // ============================================
        // DONNÉES STATIQUES (MODE DÉMO)
        // ============================================
        // Les données statiques sont chargées par défaut (filtrer les rendez-vous complétés)
        this.appointments = MOCK_APPOINTMENTS.filter(
            apt => apt.status === AppointmentStatus.COMPLETED
        );
        this.loading = false;
        this.errorMessage = '';
        
        // If appointment ID is in route, select it
        if (this.selectedAppointmentId) {
            this.onAppointmentSelected();
        }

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
                // Filter only completed appointments
                this.appointments = response.filter(
                    apt => apt.status === AppointmentStatus.COMPLETED
                ) || [];
                this.loading = false;
                
                // If appointment ID is in route, select it
                if (this.selectedAppointmentId) {
                    this.onAppointmentSelected();
                }
            },
            error: (error) => {
                console.error('Error loading appointments:', error);
                // En cas d'erreur, utiliser les données statiques en fallback
                this.appointments = MOCK_APPOINTMENTS.filter(
                    apt => apt.status === AppointmentStatus.COMPLETED
                );
                this.loading = false;
                this.errorMessage = 'Mode démo : Données statiques affichées (API non disponible)';
                
                // If appointment ID is in route, select it
                if (this.selectedAppointmentId) {
                    this.onAppointmentSelected();
                }
            }
        });
        */
    }

    onAppointmentSelected(): void {
        if (this.selectedAppointmentId) {
            this.selectedAppointment = this.appointments.find(
                apt => apt.id === this.selectedAppointmentId
            ) || null;
            
            // Reset form
            this.rating = 0;
            this.comment = '';
            this.ratingSubmitted = false;
            this.errorMessage = '';
        }
    }

    setRating(value: number): void {
        this.rating = value;
    }

    submitRating(): void {
        if (!this.selectedAppointment || !this.selectedAppointment.id || this.rating === 0) {
            this.errorMessage = 'Veuillez sélectionner un rendez-vous et donner une note';
            return;
        }

        // ============================================
        // MODE DÉMO - SIMULATION DE SOUMISSION
        // ============================================
        // En mode démo, on simule juste la soumission
        this.submitting = true;
        this.errorMessage = '';
        
        // Simulation d'un délai d'envoi
        setTimeout(() => {
            this.ratingSubmitted = true;
            this.submitting = false;
            
            // Reset form after 2 seconds and redirect
            setTimeout(() => {
                this.goBack();
            }, 2000);
        }, 1000);

        // ============================================
        // APPEL API (COMMENTÉ - À RÉACTIVER)
        // ============================================
        // Pour utiliser l'API réelle, décommentez le code ci-dessous
        // et commentez les lignes ci-dessus (simulation)
        /*
        this.submitting = true;
        this.errorMessage = '';

        this.ratingService.create({
            appointmentId: this.selectedAppointment.id,
            rating: this.rating,
            comment: this.comment || undefined
        }).subscribe({
            next: (response) => {
                this.ratingSubmitted = true;
                this.submitting = false;
                
                // Reset form after 2 seconds and redirect
                setTimeout(() => {
                    this.goBack();
                }, 2000);
            },
            error: (error) => {
                console.error('Error submitting rating:', error);
                this.errorMessage = 'Erreur lors de l\'envoi de la note. Veuillez réessayer.';
                this.submitting = false;
            }
        });
        */
    }

    goBack(): void {
        this.router.navigate(['/home']);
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
}

