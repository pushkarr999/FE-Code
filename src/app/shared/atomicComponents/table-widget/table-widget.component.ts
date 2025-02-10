import { Component, Input, OnInit } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-table-widget',
  templateUrl: './table-widget.component.html',
  styleUrls: ['./table-widget.component.scss'],
})
export class TableWidgetComponent implements OnInit {
  @Input() data: any = [
  ];
  @Input() fields: any = [
  ];

  // element:any={}
  element: any = {
    name: 'List Table',
    childs: {},
    fValue: [],
  };
  fieldview = {
    view: {
      '1240': {
        valRepresentation: 0,
        layout: {
          x: 0,
          y: 0,
          rows: 1,
          cols: 16,
        },
        visible: {
          isVisible: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
      },
    },
  };
  isTableLoaded: boolean = false;
  ngOnInit(): void {
    this.element.fValue = this.data;
    this.fields.forEach((field: FieldInterface) => {
      console.log('$FIELD ', field);
      const id = field?._id;
      if (field) {
        const maxLength = this.clampNumber(
          this.getMaxKeyLength(this.data, field?.key + ''),
          5,
          20,
        );

        field = structuredClone({
          ...field,
          1240: { ...this.fieldview['view']['1240'], name: field.name },
        });

        field['1240']['layout']['cols'] = structuredClone(maxLength);
        console.log('MAXKEY LENGTH ', maxLength, field['1240']['layout']);
      }
      this.element.childs[id as string] = field;
    });
    this.isTableLoaded = true;
  }
  clampNumber(num: number, min: number, max: number) {
    return Math.max(min, Math.min(num, max));
  }
  getMaxKeyLength(arr: any[], key: string) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;

    return arr.reduce((maxLength, obj) => {
      if (obj.hasOwnProperty(key) && typeof obj[key] === 'string') {
        return Math.max(maxLength, obj[key].length);
      }
      return maxLength;
    }, 0);
  }
}
