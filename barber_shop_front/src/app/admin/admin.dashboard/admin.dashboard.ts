import {Component, inject, OnInit} from '@angular/core';
import {MatIcon} from '@angular/material/icon';
import {DecimalPipe} from '@angular/common';
import {MetaDatasService} from '../../services/meta/meta-datas.service';
import {GlobalVariables} from '../../shared/global.variables';

@Component({
    selector: 'app-admin.dashboard',
    imports: [DecimalPipe, MatIcon],
    templateUrl: './admin.dashboard.html',
    styleUrl: './admin.dashboard.scss',
})
export class AdminDashboard implements OnInit {

    private meta = inject(MetaDatasService);
    private param = inject(GlobalVariables)

    protected options = [
        {title: 'Men', icon: 'man', numberVal: 2250, nbDesc: 3, desc: 'new this year'},
        {title: 'Women', icon: 'woman', numberVal: 5690, nbDesc: 3, desc: "new this year"},
        {title: 'Kids', icon: 'escalator_warning', numberVal: 100000000, nbDesc: 3, desc: "new this year"} // attach_money trending_up
    ];

    protected events: { title: string, date: Date, status: string }[] = [
        {title: 'Man haircut', date: new Date(2025, 10, 9, 14, 30, 8, 20), status: 'PLANNED'},
        {title: 'Man haircut', date: new Date(2025, 10, 9, 14, 30, 8, 20), status: 'PLANNED'},
        {title: 'Man haircut', date: new Date(2025, 10, 9, 14, 30, 8, 20), status: 'PLANNED'},
        {title: 'Man haircut', date: new Date(2025, 10, 9, 14, 30, 8, 20), status: 'PLANNED'},
        {title: 'Man haircut', date: new Date(2025, 10, 9, 14, 30, 8, 20), status: 'PLANNED'},
        {title: 'Man haircut', date: new Date(2025, 10, 9, 14, 30, 8, 20), status: 'PLANNED'},
        {title: 'Man haircut', date: new Date(2025, 10, 9, 14, 30, 8, 20), status: 'PLANNED'}
    ];

    ngOnInit(): void {
    }

    getHeaders(): void {
        this.meta.getRequestHeaders().subscribe({
            next: response => console.info("Response: ", response),
            error: err => console.error("Error: ", err.error)
        });
        console.log("param: ", this.param);
    }
}
