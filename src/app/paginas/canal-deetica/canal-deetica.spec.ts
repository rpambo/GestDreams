import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CanalDEEtica } from './canal-deetica';

describe('CanalDEEtica', () => {
  let component: CanalDEEtica;
  let fixture: ComponentFixture<CanalDEEtica>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CanalDEEtica]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CanalDEEtica);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
