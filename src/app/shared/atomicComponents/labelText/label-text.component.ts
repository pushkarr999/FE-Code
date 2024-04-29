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
    if (this.item.value.fLabel && this.item.value.fLabel.length > 25) {
      this.item.value.fLabel = this.item.value.fLabel.substring(0, 22) + '...';
      console.log('text length greater than 25', this.item.value.fLabel);
    }
  }
}
