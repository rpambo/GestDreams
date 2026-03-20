import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ImpactSection } from './impact-section';

describe('ImpactSection', () => {
  let component: ImpactSection;
  let fixture: ComponentFixture<ImpactSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ImpactSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ImpactSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
