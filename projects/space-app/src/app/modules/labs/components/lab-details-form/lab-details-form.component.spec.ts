import { signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { LabDetails } from 'space-api/types';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabDetailsFormComponent } from './lab-details-form.component';

describe('LabDetailsFormComponent', () => {
  let component: LabDetailsFormComponent;
  let fixture: ComponentFixture<LabDetailsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabDetailsFormComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(LabDetailsFormComponent);
    component = fixture.componentInstance;
    const fields = TestBed.runInInjectionContext(() =>
      form(
        signal<LabDetails>({
          name: 'Test lab',
          autonomous: false,
          enableTags: false,
          moonId: null,
        }),
      ),
    );
    fixture.componentRef.setInput('form', fields);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
