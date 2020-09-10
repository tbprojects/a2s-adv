import { provideRouter } from '@angular/router';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabsListComponent } from './labs-list.component';

describe('LabsListComponent', () => {
  let component: LabsListComponent;
  let fixture: ComponentFixture<LabsListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([])],
      imports: [LabsListComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(LabsListComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('labs', []);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
