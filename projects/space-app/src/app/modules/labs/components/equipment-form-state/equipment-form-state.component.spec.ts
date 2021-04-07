import { signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { Equipment } from 'space-api/types';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipmentFormStateComponent } from './equipment-form-state.component';

describe('FieldState', () => {
  let component: EquipmentFormStateComponent;
  let fixture: ComponentFixture<EquipmentFormStateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EquipmentFormStateComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EquipmentFormStateComponent);
    component = fixture.componentInstance;
    const fields = TestBed.runInInjectionContext(() =>
      form(signal<Equipment>({ name: 'Test equipment', tag: '', description: '' })),
    );
    fixture.componentRef.setInput('fieldState', fields());
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
