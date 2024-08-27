import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ELEMENT_TYPES } from 'src/app/utilities/constants/constants';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-button',
  templateUrl: './magic-button.component.html',
  styleUrls: ['./magic-button.component.scss'],
})
export class MagicButtonComponent {
  @Input() element!: FieldInterface;
  @Output() submitEmitter: EventEmitter<any> = new EventEmitter();
  ELEMENT_TYPES: EnumInterface = ELEMENT_TYPES;
  elementType: number = -1;

  ngOnInit() {
    this.elementType = this.element.elementType || -1;
  }
  callClick(event: MouseEvent, element: FieldInterface) {
    this.submitEmitter.emit();
  }
}
