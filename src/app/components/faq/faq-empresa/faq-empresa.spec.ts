import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaqEmpresa } from './faq-empresa';

describe('FaqEmpresa', () => {
  let component: FaqEmpresa;
  let fixture: ComponentFixture<FaqEmpresa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqEmpresa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaqEmpresa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
