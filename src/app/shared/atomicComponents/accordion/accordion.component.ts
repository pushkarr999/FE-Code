import { Component, Input, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { GridsterConfig } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { isNotPresent } from 'src/app/utilities/helpers';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss'],
})
export class AccordionComponent {
  @Input() element!: FieldInterface;
  @Input() gridsterPolicy!: { [key: string]: FieldInterface };
  appIcon: FieldInterface = {};
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  expansionPanelIcon: FieldInterface = {
    fValue: 'downArrow',
    key: 'expansionPanel',
    theme: {
      height: '12px',
      width: '12px',
    },
  };
  rows: number = 2;
  magicModeEnabled: boolean = false;
  constructor(
    private commonService: CommonService,
    private router: Router,
  ) {}

  ngOnInit() {
    for (let child in this.element.childs) {
      this.rows += 2;
    }
    if (this.router.url.includes('magic=true')) {
      this.magicModeEnabled = true;
    }
    this.appIcon = {
      fValue: this.element.fIcon,
      key: 'icon' + this.element.key,
      theme: {
        height: '16px',
      },
    };

    if (this.element.fValue) {
      this.expansionPanelIcon['fValue'] = 'upArrowActive';

      if (this.element.layout !== undefined) {
        this.element.layout = { ...this.element.layout, rows: this.rows };
      }
    } else {
      this.expansionPanelIcon['fValue'] = 'downArrow';
      if (this.element.layout !== undefined) {
        this.element.layout = { ...this.element.layout, rows: 2 };
      }
    }
  }

  openPanel(event: Event) {
    event.stopPropagation();
    this.element.fValue = !this.element.fValue;
    if (this.element.fValue) {
      this.expansionPanelIcon['fValue'] = 'upArrowActive';
      if (this.element.layout !== undefined) {
        this.element.layout = { ...this.element.layout, rows: this.rows };
        this.commonService.emitGridster({
          y: this.element.layout.y,
          action: 'push',
          rows: this.rows,
        });
      }
    } else {
      this.expansionPanelIcon['fValue'] = 'downArrow';
      if (this.element.layout !== undefined) {
        this.element.layout = { ...this.element.layout, rows: 2 };
        this.commonService.emitGridster({
          y: this.element.layout.y,
          action: 'pull',
          rows: this.rows,
        });
      }
    }
  }

  callCta(item: FieldInterface) {
    console.log('Clicked Item', item);
    const editMode = this.commonService.getEditMode();
    if (!isNotPresent(item.cta) && !editMode) {
      this.commonService.callCta(item);
    }
  }
}
