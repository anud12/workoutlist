import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivityAdd } from './activity-add';

describe('ActivityAdd', () => {
  let component: ActivityAdd;
  let fixture: ComponentFixture<ActivityAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ActivityAdd],
    }).compileComponents();

    fixture = TestBed.createComponent(ActivityAdd);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
