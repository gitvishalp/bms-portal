import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentloaderComponent } from './paymentloader.component';

describe('PaymentloaderComponent', () => {
  let component: PaymentloaderComponent;
  let fixture: ComponentFixture<PaymentloaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PaymentloaderComponent]
    });
    fixture = TestBed.createComponent(PaymentloaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
