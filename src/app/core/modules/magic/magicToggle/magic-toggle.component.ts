import { Component, EventEmitter, Input, Output } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-toggle',
  templateUrl: './magic-toggle.component.html',
  styleUrls: ['./magic-toggle.component.scss'],
})
export class MagicToggleComponent {
  @Input() element!: FieldInterface;
  @Input() removeLabelMinWith: boolean = false;
  @Output() emitToggle: EventEmitter<boolean> = new EventEmitter<boolean>();
  VISIBILITY_ENUM = VISIBILITY_ENUM;

  ngOnInit() {
    if (this.element.fValue == null || this.element.fValue == undefined) {
      this.element.fValue = false;
    }
  }

  toggle() {
    if (this.element.edit?.isEditable) {
      this.element.fValue = !this.element.fValue;
      this.emitToggle?.emit(this.element.fValue);
    }
  }
}
