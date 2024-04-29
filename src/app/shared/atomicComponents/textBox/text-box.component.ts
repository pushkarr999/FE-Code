import { Component, Input, ViewEncapsulation } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-text-box',
  templateUrl: './text-box.component.html',
  styleUrls: ['./text-box.component.scss'],
  encapsulation: ViewEncapsulation.None // should not be used, figure out some other way to apply css
})
export class TextBoxComponent {
  @Input() item!: FieldInterface;

  ngOnInit(): void {
    console.log("input object", this.item);
  }
}
