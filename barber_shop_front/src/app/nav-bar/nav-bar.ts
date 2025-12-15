import {CommonModule} from '@angular/common';
import {Component, OnInit} from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';

@Component({
    selector: 'app-nav-bar',
    imports: [
        CommonModule, RouterLink, RouterLinkActive
    ],
    templateUrl: './nav-bar.html',
    styleUrl: './nav-bar.scss'
})
export class NavBar implements OnInit {

    constructor() {
    }

    ngOnInit(): void {
        //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
        //Add 'implements OnInit' to the class.

    }

}
