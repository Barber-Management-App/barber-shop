import {ComponentFixture, TestBed} from '@angular/core/testing';

import {StylistRegistration} from './stylist.registration';

describe('StylistRegistration', () => {
    let component: StylistRegistration;
    let fixture: ComponentFixture<StylistRegistration>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [StylistRegistration]
        })
            .compileComponents();

        fixture = TestBed.createComponent(StylistRegistration);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
