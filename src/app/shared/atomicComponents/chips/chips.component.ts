import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
})
export class ChipsComponent implements OnChanges {
  @Input() element!: FieldInterface;
  @Input() chips: string[] = [];
  @Input() tableInput!: any;
  @Output() chipRemoved = new EventEmitter<string>();

  isHovered: boolean = false;
  isActive: boolean = false;

  iconElement!: FieldInterface;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  removeChip(chip: string) {
    this.chipRemoved.emit(chip); // Remove chip
    console.log('Chipsss', this.chips);
  }
  ngOnInit() {
    // this.iconElement = {
    //   key: this.element.key + 'icon' || '',
    //   fValue: this.element.fIcon,
    //   theme: {
    //     scale: 0.34,
    //     'background-color': 'pink',
    //   },
    // };
    console.log('CHipssss', this.element, this.chips, this.tableInput);

    if (this.element.name !== undefined && this.element.name?.length > 22) {
      this.element.name = this.element.name.substring(0, 22) + '...';
    }
    if (this.chips.length == 0 && this.tableInput) {
      // this.chips = this.tableInput.split(',') || [];
      this.chips.push(this.tableInput || ['']);
      console.log('Initial chips', this.chips);
    }
    if (this.chips.length == 0 && !this.tableInput) {
      // this.chips = this.element.fValue?.split(',') || [];
      this.chips.push(this.element.fValue || ['']);

      console.log('Initial chips', this.chips);
    }
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('CHipssss', changes, this.element.fValue);
  }
}
