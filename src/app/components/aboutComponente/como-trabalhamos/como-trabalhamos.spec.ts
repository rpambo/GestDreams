import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComoTrabalhamos } from './como-trabalhamos';

describe('ComoTrabalhamos', () => {
  let component: ComoTrabalhamos;
  let fixture: ComponentFixture<ComoTrabalhamos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComoTrabalhamos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComoTrabalhamos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
