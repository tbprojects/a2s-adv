import { Component, effect, input, inputBinding, viewChild, ViewContainerRef } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { Equipment } from 'space-api/types';
import { EquipmentFormStateComponent } from '../equipment-form-state/equipment-form-state.component';

@Component({
  selector: 'app-equipment-form',
  templateUrl: './equipment-form.component.html',
  styleUrls: ['./equipment-form.component.css'],
  imports: [FormField],
})
export class EquipmentFormComponent {
  container = viewChild('container', { read: ViewContainerRef });
  form = input.required<FieldTree<Equipment>>();

  constructor() {
    effect(() => {
      const container = this.container();
      if (container) {
        container.clear();
        container.createComponent(EquipmentFormStateComponent, {
          bindings: [inputBinding('fieldState', this.form())],
        });
      }
    });
  }
}
