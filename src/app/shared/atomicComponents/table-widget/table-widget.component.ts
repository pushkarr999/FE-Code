import { Component, Input, OnInit } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-table-widget',
  templateUrl: './table-widget.component.html',
  styleUrls: ['./table-widget.component.scss'],
})
export class TableWidgetComponent implements OnInit {
  @Input() data: any = [
    {
      check: false,
      _id: '00000022',
      name: 'New Test2',
      ostatus: '--',
      devicetypes_id: 'STS Modbus',
    },
    {
      check: false,
      _id: '00000020',
      name: 'Test',
      ostatus: '--',
      devicetypes_id: 'STS Modbus',
    },
    {
      check: false,
      _id: '00000016',
      name: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.',
      ostatus: '--',
      devicetypes_id: 'STS Modbus',
    },
  ];
  @Input() fields: any = [
    {
      _id: '00015484',
      name: ' Device Name',
      key: 'name',
      fieldviews_id: '00014847',
      valueType: 3,
      valueOptions: [{}],
      create: {
        canStore: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        isEditable: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      updt: {
        updateSource: 1,
        sendToDevice: false,
        conditionalSend: [],
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        dType: 3,
        type: 0,
        value: null,
      },
      parsing: {
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      expr: {
        user: '',
        sys: '',
        default: '',
      },
      validation: [],
      realTimeUpdate: false,
      read: {
        getSource: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      fType: 3,
      copyValue: true,
      help: '',
      typeId: ['00000000'],
      relation: {
        expr: null,
        source: '',
        localKey: '',
        queryKey: '',
        projectionKey: '',
      },
      dbConfig: {
        collectionType: false,
        dbType: 0,
        source: 'devices',
        idex: false,
        primaryKey: '_id',
      },
      orgs_id: ['00000011'],
      groups: [],
      group: [],
      systemField: false,
      placeHolder: 'Enter Value',
      logChanges: false,
      createdAt: 1737962807,
      createdBy: '00000019',
      updatedAt: 1737962807,
      updatedBy: '00000019',
      state: 0,
      accessControl: false,
      access: {
        view: [],
        control: [],
        crt: [],
        updt: [],
        dlt: [],
      },
      parentId: [],
      value: null,
      isDefault: false,
      defv: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      reqv: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      chkv: {
        isValueCheck: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      unqv: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      childOf: [],
      __v: 0,
      parent: 'List Table',
      parentGridKey: '00015492',
      access_view: true,
      access_control: true,
      canEdit: true,
      isVisible: true,
      fValue: null,
    },
    {
      _id: '00015516',
      name: 'Devicetype ',
      key: 'devicetypes_id',
      valueType: 3,
      valueOptions: [{}],
      create: {
        canStore: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        isEditable: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      updt: {
        updateSource: 1,
        sendToDevice: true,
        conditionalSend: [],
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        dType: 3,
        type: 0,
        value: null,
      },
      parsing: {
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      expr: {
        user: '',
        sys: '',
        default: '',
      },
      validation: [],
      realTimeUpdate: false,
      read: {
        getSource: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      fType: 7,
      copyValue: true,
      help: '',
      typeId: ['00000000'],
      relation: {
        expr: null,
        source: 'devicetypes',
        localKey: 'devicetypes_id',
        queryKey: '_id',
        projectionKey: 'name',
      },
      dbConfig: {
        collectionType: true,
        dbType: 0,
        source: 'devices',
        idex: false,
        primaryKey: '_id',
      },
      orgs_id: ['00000011'],
      groups: [],
      group: [],
      systemField: false,
      placeHolder: 'Modules Types Id',
      logChanges: false,
      createdAt: 1737962808,
      createdBy: '00000019',
      updatedAt: 1737962808,
      updatedBy: '00000019',
      state: 0,
      accessControl: false,
      access: {
        view: [],
        control: [],
        crt: [],
        updt: [],
        dlt: [],
      },
      parentId: [],
      value: null,
      isDefault: false,
      defv: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      reqv: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      chkv: {
        isValueCheck: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      unqv: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      childOf: [],
      __v: 0,
    },
    {
      _id: '00015482',
      name: 'Identifier',
      key: '_id',
      valueType: 3,
      valueOptions: [{}],
      create: {
        canStore: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        isEditable: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      updt: {
        updateSource: 1,
        sendToDevice: false,
        conditionalSend: [],
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        dType: 3,
        type: 0,
        value: null,
      },
      parsing: {
        ui2db: {
          dependentField: [],
          parsing: '',
        },
        db2ui: {
          dependentField: [],
          parsing: '',
        },
        device2db: {
          dependentField: [],
          parsing: '',
        },
        db2device: {
          dependentField: [],
          parsing: '',
        },
      },
      expr: {
        user: '',
        sys: '',
        default: '',
      },
      validation: [],
      realTimeUpdate: false,
      read: {
        getSource: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      fType: 3,
      copyValue: true,
      help: '',
      typeId: ['00000000'],
      relation: {
        expr: null,
        source: '',
        localKey: '',
        queryKey: '',
        projectionKey: '',
      },
      dbConfig: {
        collectionType: false,
        dbType: 0,
        source: 'devices',
        idex: true,
        primaryKey: '_id',
      },
      orgs_id: ['00000011'],
      groups: [],
      group: [],
      systemField: true,
      placeHolder: 'Enter Value',
      logChanges: false,
      createdAt: 1737962807,
      createdBy: '00000019',
      updatedAt: 1737962807,
      updatedBy: '00000019',
      state: 0,
      accessControl: false,
      access: {
        view: [],
        control: [],
        crt: [],
        updt: [],
        dlt: [],
      },
      parentId: [],
      value: null,
      isDefault: false,
      defv: {
        isDefault: false,
        value: 0,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      reqv: {
        isRequired: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      chkv: {
        isValueCheck: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      unqv: {
        isUnique: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      childOf: [],
      __v: 0,
    },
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
