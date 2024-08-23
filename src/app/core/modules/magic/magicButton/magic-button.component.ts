import { Component, EventEmitter, Input, Output } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-button',
  templateUrl: './magic-button.component.html',
  styleUrls: ['./magic-button.component.scss'],
})
export class MagicButtonComponent {
  @Input() element!: FieldInterface;
  @Output() submitEmitter: EventEmitter<any> = new EventEmitter();

  callClick(event: MouseEvent, element: FieldInterface) {
    this.submitEmitter.emit();
  }
}
