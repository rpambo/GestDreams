import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormcaoSensibilizacao } from './formcao-sensibilizacao';

describe('FormcaoSensibilizacao', () => {
  let component: FormcaoSensibilizacao;
  let fixture: ComponentFixture<FormcaoSensibilizacao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormcaoSensibilizacao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormcaoSensibilizacao);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
