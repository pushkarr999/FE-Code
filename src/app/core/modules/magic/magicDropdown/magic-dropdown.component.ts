import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-dropdown',
  templateUrl: './magic-dropdown.component.html',
  styleUrls: ['./magic-dropdown.component.scss'],
})
export class MagicDropdownComponent {
  @Input() element!: FieldInterface;
  @Output() selectEmitter: EventEmitter<any> = new EventEmitter();
  ngOnInit() {
    this.element['isMultiSelect'] = false;
  }

  changeViewType() {
    console.log('viewType changed..');
  }
  selectionChange(event: MatSelectChange) {
    console.log('selection change ', event, this.selectEmitter);
    this.selectEmitter.emit(event);
  }

}
