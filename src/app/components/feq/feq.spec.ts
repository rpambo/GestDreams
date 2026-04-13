import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Feq } from './feq';

describe('Feq', () => {
  let component: Feq;
  let fixture: ComponentFixture<Feq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Feq]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Feq);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
