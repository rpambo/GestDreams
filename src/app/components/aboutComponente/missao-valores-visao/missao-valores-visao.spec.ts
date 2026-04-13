import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MissaoValoresVisao } from './missao-valores-visao';

describe('MissaoValoresVisao', () => {
  let component: MissaoValoresVisao;
  let fixture: ComponentFixture<MissaoValoresVisao>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MissaoValoresVisao]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MissaoValoresVisao);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
