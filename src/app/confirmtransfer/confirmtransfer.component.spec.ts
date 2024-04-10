import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmtransferComponent } from './confirmtransfer.component';

describe('ConfirmtransferComponent', () => {
  let component: ConfirmtransferComponent;
  let fixture: ComponentFixture<ConfirmtransferComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ConfirmtransferComponent]
    });
    fixture = TestBed.createComponent(ConfirmtransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
