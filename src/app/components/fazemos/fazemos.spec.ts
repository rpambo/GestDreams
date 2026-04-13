import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Fazemos } from './fazemos';

describe('Fazemos', () => {
  let component: Fazemos;
  let fixture: ComponentFixture<Fazemos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Fazemos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Fazemos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
