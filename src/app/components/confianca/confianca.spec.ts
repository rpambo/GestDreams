import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Confianca } from './confianca';

describe('Confianca', () => {
  let component: Confianca;
  let fixture: ComponentFixture<Confianca>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Confianca]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Confianca);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
