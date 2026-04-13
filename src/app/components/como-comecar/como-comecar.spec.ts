import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComoComecar } from './como-comecar';

describe('ComoComecar', () => {
  let component: ComoComecar;
  let fixture: ComponentFixture<ComoComecar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComoComecar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ComoComecar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
