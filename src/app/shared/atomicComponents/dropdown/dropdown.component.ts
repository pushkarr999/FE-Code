import { Component, Input } from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
})
export class DropdownComponent {
  @Input() element: any = {
    canEdit: false,
    fValue: 'Key 1',
    childs: [
      {
        fLabel: 'Label 1',
        fKey: 'Key 1',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
      {
        fLabel: 'Label 2',
        fKey: 'Key 2',
      },
    ],
  };
  @Input() isLoading: boolean = false;
  callDropDownCta(event: MatSelectChange, dropdown: FieldInterface) {}
}
