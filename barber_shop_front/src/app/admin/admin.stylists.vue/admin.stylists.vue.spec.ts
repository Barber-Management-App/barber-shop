import {ComponentFixture, TestBed} from '@angular/core/testing';

import {AdminStylistsVue} from './admin.stylists.vue';

describe('AdminStylistsVue', () => {
    let component: AdminStylistsVue;
    let fixture: ComponentFixture<AdminStylistsVue>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [AdminStylistsVue]
        })
            .compileComponents();

        fixture = TestBed.createComponent(AdminStylistsVue);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
