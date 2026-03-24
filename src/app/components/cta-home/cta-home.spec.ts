import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CtaHome } from './cta-home';

describe('CtaHome', () => {
  let component: CtaHome;
  let fixture: ComponentFixture<CtaHome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CtaHome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CtaHome);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
