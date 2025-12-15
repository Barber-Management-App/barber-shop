import {ChangeDetectorRef, Component, inject, OnInit} from '@angular/core';
import {DIALOG_DATA, DialogRef} from '@angular/cdk/dialog';
import {Responses} from '../../../shared/models/response/responses';

@Component({
    selector: 'app-popup-image',
    imports: [],
    templateUrl: './popup-image.html',
    styleUrl: './popup-image.scss'
})
export class PopupImage implements OnInit {

    private dialogRef = inject(DialogRef, {optional: true});
    private dialogData = inject(DIALOG_DATA, {optional: true});
    private cd = inject(ChangeDetectorRef);

    imageSrc: string | ArrayBuffer = '';

    ngOnInit(): void {
        if (this.dialogData)
            if (this.dialogData.image !== undefined)
                this.imageSrc = this.dialogData.image;
    }

    protected closeModal(result?: Responses) {
        this.dialogRef?.close(result);
    }

}
