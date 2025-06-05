import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { PopupComponent } from '../popup/popup.component';

@Component({
  selector: 'app-cron-input',
  templateUrl: './cron-input.component.html',
  styleUrls: ['./cron-input.component.scss'],
})
export class CronInputComponent {
  @Input() element!: FieldInterface;

  cronInputModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 3,
          cols: 30,
        },
        theme: {
          'background-color': '#484C50',
          'font-family': 'poppins',
          color: 'white !important',
          'font-weight': '500',
          'font-size': '0.75rem !important',
          'line-height': '0.975rem',
        },
        isVisible: true,
        valRepresentation: 71,
        fIcon: 'devices',
        name: 'Devices',

        visibility: 1,
        edit: { isEditable: false },
        key: 'devices',
        _id: '00000303',
        fieldviews_id: '00001303',
        stroke: false,
      },
      isVisible: true,
      fValue: '',
    },
  };
  constructor(private dialog: MatDialog) {}
  openCronInputModal() {
    this.cronInputModalPolicy['00000123'].fValue = this.element.fValue;
    this.dialog.open(PopupComponent, {
      height: '12rem', // 55rem
      width: '35rem', // 35rem
      data: {
        key: 'edit theme',
        title: `Scheduler`,
        theme: {
          height: '2rem',
        },
        elementType: 8,
        buttonLabel: 'Set',
        buttonStyle: {
          // 'background-color': '#282B2E !important',
          width: '5rem !important',
          height: '2rem !important',
          // color: '#F36565',

          position: 'absolute',
          right: '0.75rem',
        },
        cronInput: this.element.fValue,
        modalPolicy: this.cronInputModalPolicy,
      },
    });
  }
}
