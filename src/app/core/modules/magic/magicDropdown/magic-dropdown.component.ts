import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-dropdown',
  templateUrl: './magic-dropdown.component.html',
  styleUrls: ['./magic-dropdown.component.scss'],
})
export class MagicDropdownComponent implements OnChanges {
  @Input() element!: FieldInterface;
  @Output() selectEmitter: EventEmitter<any> = new EventEmitter();
  ngOnInit() {
    this.element['isMultiSelect'] = false;
    if (this.element.fValue) {
      // ! need for this is in expression builder
      // this.selectEmitter.emit({
      //   value: this.element.fValue,
      // });
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    // console.log('dropdown element changed ', this.element);
  }

  changeViewType() {
    console.log('viewType changed..');
  }
  selectionChange(event: MatSelectChange) {
    console.log('selection change ', event, this.selectEmitter);
    this.selectEmitter.emit(event);
  }

}
