import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-button',
  templateUrl: './magic-button.component.html',
  styleUrls: ['./magic-button.component.scss'],
})
export class MagicButtonComponent {
  @Input() element!: FieldInterface;
}
