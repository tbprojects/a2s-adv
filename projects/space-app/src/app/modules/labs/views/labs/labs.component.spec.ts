import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { labFeature } from '../../reducers/lab.reducer';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabsComponent } from './labs.component';

describe('LabsComponent', () => {
  let component: LabsComponent;
  let fixture: ComponentFixture<LabsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [provideRouter([]), provideStore({ [labFeature.name]: labFeature.reducer })],
      imports: [LabsComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(LabsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
