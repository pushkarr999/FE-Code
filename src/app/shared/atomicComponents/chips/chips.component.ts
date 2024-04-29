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
    //   fKey: this.element.fKey + 'icon' || '',
    //   fValue: this.element.fIcon,
    //   theme: {
    //     scale: 0.34,
    //     'background-color': 'pink',
    //   },
    // };
    console.log('Element length', this.element.fLabel?.length);
    if (this.element.fLabel !== undefined && this.element.fLabel?.length > 22) {
      this.element.fLabel = this.element.fLabel.substring(0, 22) + '...';
    }
  }
}
