import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-toggle',
  templateUrl: './magic-toggle.component.html',
  styleUrls: ['./magic-toggle.component.scss'],
})
export class MagicToggleComponent {
  @Input() element!: FieldInterface;
}
