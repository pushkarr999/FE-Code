import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-textbox',
  templateUrl: './magic-textbox.component.html',
  styleUrls: ['./magic-textbox.component.scss'],
})
export class MagicTextboxComponent {
  @Input() element!: FieldInterface;
  inputChanges(event: Event) {
    console.log('INPUT CHNAGED', event);
  }
}
