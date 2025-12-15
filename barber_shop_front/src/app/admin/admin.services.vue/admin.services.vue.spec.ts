import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminServicesVue } from './admin.services.vue';

describe('AdminServicesVue', () => {
  let component: AdminServicesVue;
  let fixture: ComponentFixture<AdminServicesVue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminServicesVue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminServicesVue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
