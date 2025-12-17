import {Component, inject, OnInit} from '@angular/core';
import {Router} from '@angular/router';
import {CommonModule} from '@angular/common';
import {HttpErrorResponse} from '@angular/common/http';
import {OfferService} from '../services/offer/offer.service';
import {AppointmentService} from '../services/appointment/appointment.service';
import {RatingService} from '../services/rating/rating.service';
import {Offer} from '../shared/models/app/app.models';
import {MOCK_OFFERS} from '../shared/mock-data/mock-data';

@Component({
    selector: 'app-home',
    imports: [CommonModule],
    templateUrl: './home.html',
    styleUrl: './home.scss'
})
export class Home implements OnInit {
    // Initialiser directement avec les données statiques
    offers: Offer[] = [...MOCK_OFFERS];
    loading = false;
    errorMessage: string = '';

    private offerService = inject(OfferService);
    private appointmentService = inject(AppointmentService);
    private ratingService = inject(RatingService);
    private router = inject(Router);

    ngOnInit(): void {
        // Les données sont déjà initialisées, cette méthode peut être utilisée pour charger depuis l'API
        this.loadOffers();
    }

    loadOffers(): void {
        // ============================================
        // DONNÉES STATIQUES (MODE DÉMO)
        // ============================================
        // Les données statiques sont chargées par défaut
        this.offers = [...MOCK_OFFERS];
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
        
        this.offerService.getAll().subscribe({
            next: (response) => {
                // Si l'API répond avec succès, utiliser les vraies données
                if (response && Array.isArray(response) && response.length > 0) {
                    this.offers = response;
                    this.errorMessage = '';
                } else {
                    // Si la réponse est vide, utiliser les données statiques en fallback
                    this.offers = [...MOCK_OFFERS];
                    this.errorMessage = 'Mode démo : Données statiques affichées (API retourne une liste vide)';
                }
                this.loading = false;
            },
            error: (error: any) => {
                console.error('Error loading offers:', error);
                // En cas d'erreur, utiliser les données statiques en fallback
                this.offers = [...MOCK_OFFERS];
                this.loading = false;
                this.errorMessage = 'Mode démo : Données statiques affichées (API non disponible)';
            }
        });
        */
    }

    navigateToAppointments(): void {
        this.router.navigate(['/appointments']);
    }

    openRatingModal(): void {
        // Navigate to rating page or open modal
        this.router.navigate(['/rate']);
    }

    bookAppointment(offer: Offer): void {
        // Navigate to appointment booking page with offer ID
        // For now, just navigate to appointments page
        this.router.navigate(['/appointments'], { 
            queryParams: { offerId: offer.id } 
        });
    }
}
