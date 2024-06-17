import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-dropdown',
  templateUrl: './magic-dropdown.component.html',
  styleUrls: ['./magic-dropdown.component.scss'],
})
export class MagicDropdownComponent {
  @Input() element!: FieldInterface;

  getTypeByModule(event: boolean){
    console.log("Open changed event ", event)
  }

}
