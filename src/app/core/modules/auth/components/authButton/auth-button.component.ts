import { EventEmitter, Component, Input, Output } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-auth-button',
  templateUrl: './auth-button.component.html',
  styleUrls: ['./auth-button.component.scss'],
})
export class AuthButtonComponent {
  @Input() element: FieldInterface = {
    label: 'Submit',
    canEdit: true,
  };

  btnClicked(element: FieldInterface) {}
}
