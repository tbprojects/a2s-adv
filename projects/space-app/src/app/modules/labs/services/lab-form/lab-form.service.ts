import { Injectable, WritableSignal } from '@angular/core';
import { Lab } from 'space-api/types';
import { applyEach, disabled, FieldTree, form, required } from '@angular/forms/signals';

@Injectable({ providedIn: 'root' })
export class LabFormService {
  formToLab(form: FieldTree<Lab>): Lab {
    const lab = form().value();
    if (form.equipments().disabled()) {
      lab.equipments = [];
    }
    return lab
  }

  addEquipment(form: FieldTree<Lab>): void {
    form.equipments().value.update((equipments) => [
      ...equipments,
      { name: '', tag: '', description: '' },
    ]);
  }

  removeEquipment(form: FieldTree<Lab>, index: number): void {
    form.equipments().value.update((equipments) =>
      equipments.filter((_, i) => i !== index)
    );
  }

  buildForm(lab: WritableSignal<Lab>): FieldTree<Lab> {
    return form(lab, (schema) => {
      required(schema.details.name);
      required(schema.details.moonId);

      disabled(schema.equipments, {
        when: ({ valueOf }) =>
          valueOf(schema.details.autonomous)
            ? 'Nie można zarządzać wyposażeniem gdy laboratorium jest autonomiczne'
            : false,
      });

      applyEach(schema.equipments, (equipmentSchema) => {
        required(equipmentSchema.name);
        required(equipmentSchema.tag, {
          when: ({valueOf}) => valueOf(schema.details.enableTags)
        });
      });
    });
  }
}
