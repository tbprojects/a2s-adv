import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MartianCalendarComponent } from './martian-calendar.component';

describe('MartianCalendarComponent', () => {
  let component: MartianCalendarComponent;
  let fixture: ComponentFixture<MartianCalendarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MartianCalendarComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(MartianCalendarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
