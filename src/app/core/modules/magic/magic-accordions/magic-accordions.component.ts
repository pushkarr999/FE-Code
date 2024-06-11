import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-magic-accordions',
  templateUrl: './magic-accordions.component.html',
  styleUrls: ['./magic-accordions.component.scss'],
})
export class MagicAccordionsComponent {
  @Input() label!: string;
  @Input() existingFieldList!: any[];
}
