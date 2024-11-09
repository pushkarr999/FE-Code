import { Component, Input } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-toggle',
  templateUrl: './magic-toggle.component.html',
  styleUrls: ['./magic-toggle.component.scss'],
})
export class MagicToggleComponent {
  @Input() element!: FieldInterface;
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  ngOnInit() {
    if (this.element.fValue == null || this.element.fValue == undefined) {
      this.element.fValue = false;
    }
  }

  toggle() {
    if (this.element.canEdit) this.element.fValue = !this.element.fValue;
  }
}
