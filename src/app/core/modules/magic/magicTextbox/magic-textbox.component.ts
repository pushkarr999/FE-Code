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
  @Output() input = new EventEmitter<any>();
  @Output() enterPress = new EventEmitter<any>();
  inputChanges(event: Event) {
    console.log('INPUT CHANGED', event);
    this.change.emit(event);
  }
  valueChanges(event: Event) {
    console.log('EVENT CHANGED', event);
    this.input.emit(event);
  }
  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.enterPress.emit(event);
    }
  }
}
