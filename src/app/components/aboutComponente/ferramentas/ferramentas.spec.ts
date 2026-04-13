import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ferramentas } from './ferramentas';

describe('Ferramentas', () => {
  let component: Ferramentas;
  let fixture: ComponentFixture<Ferramentas>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ferramentas]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ferramentas);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
