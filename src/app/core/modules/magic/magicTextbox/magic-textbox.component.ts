import { Component, EventEmitter, Input, Output } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-textbox',
  templateUrl: './magic-textbox.component.html',
  styleUrls: ['./magic-textbox.component.scss'],
})
export class MagicTextboxComponent {
  @Input() element!: FieldInterface;
  @Input() smallTextbox!: boolean;
  @Input() isInsideModal: boolean = false;
  @Input() error!: boolean;
  @Output() change = new EventEmitter<any>();
  @Output() input = new EventEmitter<any>();
  @Output() enterPress = new EventEmitter<any>();
  isExpr = false;
  inputChanges(event: Event) {
    // console.log('INPUT CHANGED', event);
    this.change.emit(event);
  }

  ngOnInit() {
    if (
      this.element.key === 'exprfields' ||
      this.element.key === 'exproperator' ||
      this.element.key === 'exprvalue'
    ) {
      this.isExpr = true;
    } else {
      this.isExpr = false;
    }
  }

  valueChanges(event: any) {
    // console.log('EVENT CHANGED', event, this.input);
    if (event.target && event.target.value) {
      if (this.element.fType === 1 || this.element.fType === 2) {
        event.target.value = parseFloat(event.target.value);
      }
    }

    this.input.emit(event);
  }
  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.enterPress.emit(event);
    }
  }
}
