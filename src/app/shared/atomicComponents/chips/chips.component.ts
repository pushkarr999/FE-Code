import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss'],
})
export class ChipsComponent {
  @Input() element!: FieldInterface;
  @Input() chips: string[] = [];
  iconElement!: FieldInterface;

  ngOnInit() {
    console.log("chipsss",this.chips);
    
    // this.iconElement = {
    //   key: this.element.key + 'icon' || '',
    //   fValue: this.element.fIcon,
    //   theme: {
    //     scale: 0.34,
    //     'background-color': 'pink',
    //   },
    // };

    if (this.element.label !== undefined && this.element.label?.length > 22) {
      this.element.label = this.element.label.substring(0, 22) + '...';
    }
  }
}
