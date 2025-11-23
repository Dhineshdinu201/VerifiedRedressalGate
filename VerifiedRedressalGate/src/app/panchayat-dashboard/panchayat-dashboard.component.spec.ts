import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PanchayatDashboardComponent } from './panchayat-dashboard.component';

describe('PanchayatDashboardComponent', () => {
  let component: PanchayatDashboardComponent;
  let fixture: ComponentFixture<PanchayatDashboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PanchayatDashboardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PanchayatDashboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
