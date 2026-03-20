import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WhatWeDoSection } from './what-we-do-section';

describe('WhatWeDoSection', () => {
  let component: WhatWeDoSection;
  let fixture: ComponentFixture<WhatWeDoSection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatWeDoSection]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatWeDoSection);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
