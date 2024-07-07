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

  ngOnInit() {
    console.log('>>>', structuredClone(this.element));
  }

  inputChanges(event: Event) {
    console.log('INPUT CHANGED', event);
    this.change.emit(event);
  }
  valueChanges(event: Event) {
    console.log('EVENT CHANGED', event, this.input);
    this.input.emit(event);
  }
}
