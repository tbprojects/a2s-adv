import { signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { Equipment } from 'space-api/types';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentFormComponent } from './equipment-form.component';

describe('LabEquipmentFormComponent', () => {
  let component: EquipmentFormComponent;
  let fixture: ComponentFixture<EquipmentFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipmentFormComponent],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(EquipmentFormComponent);
    component = fixture.componentInstance;
    const fields = TestBed.runInInjectionContext(() =>
      form(signal<Equipment>({ name: 'Test equipment', tag: '', description: '' })),
    );
    fixture.componentRef.setInput('form', fields);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
