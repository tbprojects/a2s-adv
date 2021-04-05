import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LaunchesListItemComponent } from './launches-list-item.component';

describe('LaunchesListItemComponent', () => {
  let component: LaunchesListItemComponent;
  let fixture: ComponentFixture<LaunchesListItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([])],
      imports: [LaunchesListItemComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(LaunchesListItemComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('launch', {
      id: 1,
      missionPatch: null,
      missionName: 'Test mission',
      rocketName: 'Test rocket',
      success: true,
      launchDate: '2026-01-01',
      launchSiteName: null,
      details: null,
      links: { videoLink: null, presskitLink: null, articleLink: null, wikipediaLink: null },
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
