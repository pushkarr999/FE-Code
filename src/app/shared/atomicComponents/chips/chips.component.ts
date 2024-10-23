import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
})
export class ChipsComponent implements OnChanges {
  @Input() element!: FieldInterface;
  @Input() chips: string[] = [];
  @Output() chipRemoved = new EventEmitter<string>();
  iconElement!: FieldInterface;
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
    console.log('CHipssss', this.element, this.chips);

    if (this.element.label !== undefined && this.element.label?.length > 22) {
      this.element.label = this.element.label.substring(0, 22) + '...';
    }
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('CHipssss', changes);
  }
}
