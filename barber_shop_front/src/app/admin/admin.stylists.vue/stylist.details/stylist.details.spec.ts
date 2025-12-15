import {ComponentFixture, TestBed} from '@angular/core/testing';

import {StylistDetails} from './stylist.details';

describe('StylistDetails', () => {
    let component: StylistDetails;
    let fixture: ComponentFixture<StylistDetails>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [StylistDetails]
        })
            .compileComponents();

        fixture = TestBed.createComponent(StylistDetails);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
