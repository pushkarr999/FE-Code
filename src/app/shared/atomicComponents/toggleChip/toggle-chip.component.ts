import { Component, Input } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-toggle-chip',
  templateUrl: './toggle-chip.component.html',
  styleUrls: ['./toggle-chip.component.scss'],
})
export class ToggleChipComponent {
  @Input() element!: FieldInterface;
  captionLabel: string = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;

  ngOnInit() {
    //assigning default value for boolean type
    if (this.element.fType == 0 && this.element.fValue == null) {
      this.element.fValue = false;
      console.log('defaultvalset');
    }

    //Set the value of caption label
    if (
      this.element &&
      this.element.fType == 0
    ) {
      const valueOptions = this.element.valueOptions || [
        { key: true, label: 'True' },
        { key: false, label: 'False' },
      ];

        const trueOption = valueOptions.find((option) => option.key == true);
        const falseOption = valueOptions.find((option) => option.key == false);

        if (this.element.fValue) {
          this.captionLabel = trueOption?.label ?? 'True';
        } else {
          this.captionLabel = falseOption?.label ?? 'False';
        }
      
    }
  }

  callCta(element: FieldInterface) {
    console.log(element);
    element.fValue = structuredClone(element.data.pop());
    element.data.unshift(structuredClone(element.fValue));
  }

  toggleChip(element: FieldInterface){
    //Set the value of caption label
    if (
      this.element &&
      this.element.fType == 0
    ) {

      this.element.fValue = !this.element.fValue;
      const valueOptions = this.element.valueOptions || [
        { key: true, label: 'True' },
        { key: false, label: 'False' },
      ];

        const trueOption = valueOptions.find((option) => option.key == true);
        const falseOption = valueOptions.find((option) => option.key == false);

        if (this.element.fValue) {
          this.captionLabel = trueOption?.label ?? 'True';
        } else {
          this.captionLabel = falseOption?.label ?? 'False';
        }
      
    }
  
  }
}
