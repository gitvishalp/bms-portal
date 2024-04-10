import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoneytransferComponent } from './moneytransfer.component';

describe('MoneytransferComponent', () => {
  let component: MoneytransferComponent;
  let fixture: ComponentFixture<MoneytransferComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MoneytransferComponent]
    });
    fixture = TestBed.createComponent(MoneytransferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
