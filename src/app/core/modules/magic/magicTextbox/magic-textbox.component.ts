import { Component, EventEmitter, Input, Output } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-textbox',
  templateUrl: './magic-textbox.component.html',
  styleUrls: ['./magic-textbox.component.scss'],
})
export class MagicTextboxComponent {
  @Input() element!: FieldInterface;
  @Output() change = new EventEmitter<any>();
  inputChanges(event: Event) {
    console.log('INPUT CHNAGED', event);
    this.change.emit(event);
  }
  valueChanges(event: Event) {}
}
