import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaqIndividuo } from './faq-individuo';

describe('FaqIndividuo', () => {
  let component: FaqIndividuo;
  let fixture: ComponentFixture<FaqIndividuo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FaqIndividuo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FaqIndividuo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
