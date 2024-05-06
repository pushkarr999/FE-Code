import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
})
export class ChipsComponent {
  @Input() element!: FieldInterface;
  iconElement!: FieldInterface;

  ngOnInit() {
    // this.iconElement = {
    //   key: this.element.key + 'icon' || '',
    //   fValue: this.element.fIcon,
    //   theme: {
    //     scale: 0.34,
    //     'background-color': 'pink',
    //   },
    // };
    console.log('Element length', this.element.label?.length);
    if (this.element.label !== undefined && this.element.label?.length > 22) {
      this.element.label = this.element.label.substring(0, 22) + '...';
    }
  }
}
