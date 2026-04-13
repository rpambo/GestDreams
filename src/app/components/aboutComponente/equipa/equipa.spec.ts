import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Equipa } from './equipa';

describe('Equipa', () => {
  let component: Equipa;
  let fixture: ComponentFixture<Equipa>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Equipa]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Equipa);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
