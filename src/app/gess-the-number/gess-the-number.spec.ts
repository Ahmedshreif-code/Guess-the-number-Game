import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GessTheNumber } from './gess-the-number';

describe('GessTheNumber', () => {
  let component: GessTheNumber;
  let fixture: ComponentFixture<GessTheNumber>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GessTheNumber]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GessTheNumber);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
