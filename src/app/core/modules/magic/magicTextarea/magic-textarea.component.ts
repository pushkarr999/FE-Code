import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { MagicExpressionBuilderComponent } from '../magic-expression-builder/magic-expression-builder.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-magic-textarea',
  templateUrl: './magic-textarea.component.html',
  styleUrls: ['./magic-textarea.component.scss'],
})
export class MagicTextareaComponent implements OnInit, OnDestroy {
  constructor(
    public dialogRef: MatDialogRef<PopupComponent>,
    private dialog: MatDialog,
    private commonService: CommonService,
  ) {}
  @Input() element!: FieldInterface;
  @Input() selectedElement!: any;
  @Input() isExpression: boolean = false;
  newDataSubscription!: Subscription;

  openExpressionBuilder() {
    this.dialog.open(MagicExpressionBuilderComponent, {
      height: '80vh', // 55rem
      width: '80vw', // 35rem
      data: { element: this.selectedElement },
    });
  }
  ngOnDestroy(): void {
    if (this.newDataSubscription) {
      this.newDataSubscription.unsubscribe();
    }
  }

  ngOnInit(): void {
    this.element.fValue = JSON.stringify(this.element.fValue);

    this.newDataSubscription = this.commonService
      .getCodeUpdate()
      .subscribe((newCode: any) => {
        // this.selectedElement['1240.theme'] = JSON.parse(newCode);
        // this.selectedElement['1240.theme'] = newCode.replaceAll(/[\s\r\n]+/g, '');
        if (this.isExpression) {
          console.log('setting expression ', this.selectedElement, newCode);
          this.selectedElement['expr.user'] = newCode;
          // this.element.fValue = JSON.stringify(newCode);
          this.element.fValue = newCode;
        } else {
          if (
            (newCode != undefined && newCode.includes('\n')) ||
            newCode.includes(' ')
          ) {
            newCode = newCode.replace(/\n/g, '');

            newCode = this.removeSpacesOutsideQuotes(newCode);
          }
          this.element.fValue = newCode;
          this.selectedElement = { ...this.selectedElement, '1240.theme': {} };
          this.selectedElement['1240.theme'] = newCode;
          this.commonService.setDatainMagicNavbar('1240.theme', newCode);
          console.log(
            'selected element',
            structuredClone(newCode),
            newCode.includes('\n'),
          );
        }
      });
  }
  codeModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 50,
          cols: 30,
        },
        theme: {},
        elementType: 6,
        visible: {
          isVisible: true,
          condition: {
            dependentField: [],
            expr: '',
          },
        },
        valRepresentation: 28,
        fIcon: 'devices',
        label: 'Devices',
        cta: {
          click: {
            type: 1,
            detail: {
              url: '',
              view: '',
              data: {
                params: {
                  collection: '',
                },
              },
            },
          },
        },
        visibility: 1,
        canEdit: false,
        key: 'devices',
        _id: '00000303',
        fieldviews_id: '00001303',
        stroke: false,
      },
      key: 'devices',
      fieldviews_id: '00001303',
      cta: {
        click: {
          type: 1,
          detail: {
            url: '',
            view: '',
            data: {
              params: {
                collection: '',
              },
            },
          },
        },
      },
      _id: '00000303',
      label: 'Devices',
      placeholder: '',
      valueType: 0,
      valueOptions: [{}],
      create: {
        canStore: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      edit: {
        condition: {
          dependentField: [],
          expr: '',
        },
        isEditable: true,
      },
      visible: {
        isVisible: true,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      update: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        type: 0,
        value: null,
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      realTimeUpdate: true,
      getSource: 0,
      type: 0,
      copyValue: true,
      help: 'This is code',
      relation: {},
      dbConfig: {
        dbType: 0,
        source: 'some source',
        index: false,
      },
      orgs: [
        {
          orgs_id: '00000002',
          departments_id: '00000001',
        },
      ],
      group: [],
      systemField: true,
      logChanges: true,
      createdBy: '00000001',
      modifiedBy: '00000002',
      state: 0,
      accessControl: true,
      access: {
        view: ['00000001'],
        control: ['00000001'],
      },
      visibility: 1,
      canEdit: false,
      isVisible: true,
    },
  };
  removeSpacesOutsideQuotes(inputString: any) {
    let insideQuotes = false;
    let result = inputString.replace(
      /\s*(("[^"]*")|('[^']*'))\s*|\s+/g,
      function (match: any, p1: any, p2: any) {
        if (p1 || p2) {
          insideQuotes = !insideQuotes;
          return match.trim();
        }
        return insideQuotes ? match : '';
      },
    );
    return result;
  }
  openModal() {
    if (this.isExpression) {
      this.openExpressionBuilder();
      return;
    } else {
      console.log('callFunction ');
      if (this.element.fValue == undefined) {
        this.element.fValue = '{}';
      }
      console.log(
        'openModal for theme',
        structuredClone(this.element),
        // structuredClone(this.selectedElement)
      );
      let theme = structuredClone(this.element.fValue);
      if (!(typeof theme == 'string')) {
        theme = JSON.stringify(theme);
      }

      this.dialog.open(PopupComponent, {
        height: '55rem', // 55rem
        width: '35rem', // 35rem
        data: {
          buttonLabel: 'Save',
          buttonIcon: 'save',
          key: this.element.label,
          theme: JSON.parse(theme),
          // theme: this.element.fValue,
          elementType: 6,
          buttonStyle: {
            'background-color': '#282B2E !important',
            height: '2rem !important',
            width: '5rem !important',
            color: '#30D5C8',

            position: 'absolute',
            right: '1.5rem',
          },
          modalPolicy: this.codeModalPolicy,
          // toBeUpdated: this.selectedElement['1240.theme'],
        },
      });
    }
  }
}
