import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpresaCallInA } from './empresa-call-in-a';

describe('EmpresaCallInA', () => {
  let component: EmpresaCallInA;
  let fixture: ComponentFixture<EmpresaCallInA>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpresaCallInA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpresaCallInA);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
