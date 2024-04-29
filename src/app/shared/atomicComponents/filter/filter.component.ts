import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss']
})
export class FilterComponent {
  @Input() element!: FieldInterface;
}
