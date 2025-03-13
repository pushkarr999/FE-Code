import { Component, Input } from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-object-to-text',
  templateUrl: './object-to-text.component.html',
  styleUrls: ['./object-to-text.component.scss'],
})
export class ObjectToTextComponent {
  @Input() element!: FieldInterface;
  @Input() magicModeEnabled!: boolean;
  @Input() inMagicModal!: boolean;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  visibility: any;
  tooltipText: any;
  headerTooltipText: any;


  constructor() {}

  ngOnInit(): void {

  }
}
