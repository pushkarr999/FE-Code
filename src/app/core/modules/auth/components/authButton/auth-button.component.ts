import { EventEmitter, Component, Input, Output } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-auth-button',
  templateUrl: './auth-button.component.html',
  styleUrls: ['./auth-button.component.scss'],
})
export class AuthButtonComponent {
  @Input() element: any = {
    label: 'Submit',
    canEdit: true,
  };

  @Input() isLoading: boolean = false;

  ngOnInit() {
    console.log('element in auth button', structuredClone(this.element));
  }

  btnClicked(element: FieldInterface) {}
}
