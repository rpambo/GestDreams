import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntervencaoEstruturada } from './intervencao-estruturada';

describe('IntervencaoEstruturada', () => {
  let component: IntervencaoEstruturada;
  let fixture: ComponentFixture<IntervencaoEstruturada>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntervencaoEstruturada]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IntervencaoEstruturada);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
