import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-textarea',
  templateUrl: './magic-textarea.component.html',
  styleUrls: ['./magic-textarea.component.scss'],
})
export class MagicTextareaComponent {
  @Input() element!: FieldInterface;
}
