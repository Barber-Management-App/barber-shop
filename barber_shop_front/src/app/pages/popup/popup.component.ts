import {Component, EventEmitter, HostBinding, Input, Output} from '@angular/core';
import {animate, state, style, transition, trigger} from '@angular/animations';

@Component({
    selector: 'app-popup',
    imports: [],
    templateUrl: './popup.component.html',
    animations: [
        trigger('state', [
            state('opened', style({transform: 'translateY(0%)'})),
            state('void, closed', style({transform: 'translateY(100%)', opacity: 0})),
            transition('* => *', animate('100ms ease-in')),
        ]),
    ],
    styleUrl: './popup.component.scss'
})
export class PopupComponent {
    @HostBinding('@state')
    state: 'opened' | 'closed' = 'closed';
    @Output()
    closed = new EventEmitter<void>();

    private _message = '';

    @Input()
    get message(): string {
        return this._message;
    }

    set message(message: string) {
        this._message = message;
        this.state = 'opened';
    }
}
