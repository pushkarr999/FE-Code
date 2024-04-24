import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-checkbox',
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
})
export class CheckboxComponent {
  @Input() element: any = {
    fKey: 'checkbox' + Math.random(),
    fLabel: 'Check Me!',
    fValue: true,
    canEdit: true,
  };
  toggleCheckbox() {
    if (this.element.canEdit) this.element.fValue = !this.element.fValue;
  }
}
