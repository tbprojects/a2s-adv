import { signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { Equipment } from 'space-api/types';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabEquipmentsFormComponent } from './lab-equipments-form.component';

describe('LabEquipmentFormComponent', () => {
  let component: LabEquipmentsFormComponent;
  let fixture: ComponentFixture<LabEquipmentsFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabEquipmentsFormComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(LabEquipmentsFormComponent);
    component = fixture.componentInstance;
    const fields = TestBed.runInInjectionContext(() => form(signal<Equipment[]>([])));
    fixture.componentRef.setInput('forms', fields);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
