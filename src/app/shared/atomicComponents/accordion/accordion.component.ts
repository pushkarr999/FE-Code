import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss'],
})
export class AccordionComponent {
  @Input() element!: FieldInterface;
  appIcon: FieldInterface = {};
  expansionPanelIcon: FieldInterface = {
    fValue: 'downArrow',
    key: 'downArrowExpansionPanel',
    theme: {
      scale: '0.66',
    },
  };

  ngOnInit() {
    this.appIcon = {
      fValue: this.element.fIcon,
      key: 'icon' + this.element.key,
    };
  }

  openPanel() {
    this.element.fValue = !this.element.fValue;
    if (this.element.fValue)
      this.expansionPanelIcon['fValue'] = 'downArrowActive';
    else {
      this.expansionPanelIcon['fValue'] = 'downArrow';
    }
  }
}
