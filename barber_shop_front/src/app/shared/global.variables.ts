import {inject, Injectable, PLATFORM_ID} from '@angular/core';
import {UUID} from 'node:crypto';
import {isPlatformBrowser} from '@angular/common';

@Injectable({
    providedIn: 'root'  // Ajoutez cette configuration
})
export class GlobalVariables {
    static readonly API_URL = 'http://localhost:3000';
    readonly API_PORT = 8181;
    loginInStatus = false;
    signedId = false;

    userName: string = "Link's";
    userID!: UUID
    ipAddr: string = '';
    serverIpAddr: string | null = 'localhost';

    platformId = inject(PLATFORM_ID);
    isBrowser = isPlatformBrowser(this.platformId);

    host = this.isBrowser ? window.location.hostname : 'localhost'; // ex: 192.168.1.25 si vous ouvrez http://192.168.1.25:4200
    protocol = this.isBrowser ? window.location.protocol : 'http:'; // http: ou https:
}

export const API_PORT = 8181;
export const API_PROTOCOL = 8181;
export const API_HOST = 8181;

// Helper pour formater une date au format requis par <input type="date"> (local, sans décalage UTC)
export function formatDateForInput(date: Date | string | undefined): string {
    if (!date) return '';
    const d = typeof date === 'string' ? new Date(date) : date;
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}
