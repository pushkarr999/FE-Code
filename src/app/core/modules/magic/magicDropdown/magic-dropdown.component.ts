import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-dropdown',
  templateUrl: './magic-dropdown.component.html',
  styleUrls: ['./magic-dropdown.component.scss'],
})
export class MagicDropdownComponent {
  @Input() element!: FieldInterface;
  ngOnInit() {
    this.element['isMultiSelect'] = false;
  }

  changeViewType() {
    console.log('viewType changed..');
  }
}
