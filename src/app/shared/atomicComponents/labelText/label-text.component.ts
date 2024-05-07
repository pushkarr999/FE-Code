import { Component, Input, OnInit } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-label-text',
  templateUrl: './label-text.component.html',
  styleUrls: ['./label-text.component.scss'],
})
export class LabelTextComponent implements OnInit {
  @Input() item!: FieldInterface;

  ngOnInit(): void {
    console.log('input object', this.item);
    if (
      this.item.label &&
      this.item.label.length > 25 &&
      !this.item.skipValidation
    ) {
      this.item.label = this.item.label.substring(0, 22) + '...';
      console.log('text length greater than 25', this.item.label);
    }
  }
}
