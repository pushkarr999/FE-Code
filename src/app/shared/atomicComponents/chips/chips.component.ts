import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-chips',
  templateUrl: './chips.component.html',
  styleUrls: ['./chips.component.scss']
})
export class ChipsComponent {
  @Input() element!: FieldInterface;
  iconElement: FieldInterface = {}

  ngOnInit(){
    this.iconElement = {
      fKey: this.element.fKey + 'icon' || '',
      fValue: this.element.fIcon,
      theme:{
        'scale': 0.34,
        'background-color': 'pink'
      }
    }
  }
}
