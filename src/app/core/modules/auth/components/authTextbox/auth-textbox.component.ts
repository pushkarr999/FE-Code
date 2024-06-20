import { EventEmitter, Component, Input, Output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-auth-textbox',
  templateUrl: './auth-textbox.component.html',
  styleUrls: ['./auth-textbox.component.scss'],
})
export class AuthTextboxComponent {
  // @Input() element: any = {
  //   label: 'Label 1',
  //   canEdit: true,
  //   placeholder: 'Placeholder',
  // };
  // valueChanges(event: Event) {}

  @Input() element: any = {
    label: 'Label 1',
    canEdit: true,
    placeholder: 'Placeholder',
  };
  textboxFormField: any;
  hide: boolean = true;
  @Output() change = new EventEmitter<any>();
  @Output() input = new EventEmitter<any>();

  ngOnInit() {
    console.log('>>>', structuredClone(this.element));
    if (this.element.pattern) {
      this.textboxFormField = new FormControl(
        { value: this.element.fValue, disabled: !this.element.canEdit },
        [Validators.required, Validators.pattern(this.element.pattern)]
      );
    }
  }

  inputChanges(event: Event) {
    console.log('INPUT CHANGED', event);
    this.change.emit(event);
  }
  valueChanges(event: Event) {
    console.log('EVENT CHANGED', event);
    this.input.emit(event);
  }
}
