import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { PopupComponent } from 'src/app/shared/atomicComponents/popup/popup.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { MagicExpressionBuilderComponent } from '../magic-expression-builder/magic-expression-builder.component';
import { Subscription } from 'rxjs';
import { ValOptionsComponent } from 'src/app/shared/atomicComponents/valOptions/valOptions.component';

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
  clonedSelectedElement: any;
  isExpression: boolean = false;
  isSelection: boolean = false;
  @Input() activeTab!: number;
  newDataSubscription!: Subscription;
  valOptions: any[] = [];

  openExpressionBuilder() {
    this.dialog.open(MagicExpressionBuilderComponent, {
      height: '80%', // 55rem
      width: '79%', // 35rem
      panelClass: 'custom-panel-class',
      data: { element: this.selectedElement },
    });
  }
  openValOptions(valOptions: any) {
    let action = 'edit';
    this.dialog.open(ValOptionsComponent, {
      height: '41.32rem',
      width: '20rem',
      data: { action, valOptions },
    });
  }
  ngOnDestroy(): void {
    if (this.newDataSubscription) {
      this.newDataSubscription.unsubscribe();
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    if (!this.isExpression) {
      this.element.fValue = this.element.fValue;
    }

    if (changes['selectedElement']) {
      this.clonedSelectedElement = structuredClone(this.selectedElement);
      console.log(
        'on changes in magic text...',
        structuredClone(this.clonedSelectedElement),
        changes,
      );
    }
  }

  ngOnInit(): void {
    this.selectedElement = structuredClone(this.selectedElement);
    // this.selectedValRepresentation = this.selectedElement[1240].valRepresentation ? this.selectedElement[1240].valRepresentation :
    console.log('CELEMENT', this.selectedElement, ' item ', this.element);
    if (
      this.selectedElement[1240]?.valRepresentation ||
      this.selectedElement?.['1240.valRepresentation']
    ) {
      let selectedValRep = this.selectedElement[1240]?.valRepresentation
        ? this.selectedElement[1240]?.valRepresentation
        : this.selectedElement?.['1240.valRepresentation'];

      // selectedValRep == 12
      if (this.element.key === 'expr.user') {
        this.isExpression = true;
        this.isSelection = false;
      } else if (this.element.key?.includes('.theme')) {
        this.isSelection = true;
        this.isExpression = false;
        this.valOptions = this.selectedElement.valueOptions;
      } else {
        this.isExpression = false;
        this.isSelection = false;
      }
      console.log('CElement inside textarea', this.selectedElement);
    }

    // this.element.fValue = JSON.stringify(this.element.fValue);
    console.log(
      'element selected...',
      structuredClone(this.element),
      structuredClone(this.selectedElement),
      this.selectedElement.fValue,
    );
    console.log('Element in ngoninit in magictextarea', this.element);

    // this.newDataSubscription = this.commonService
    //   .getCodeUpdate()
    //   .subscribe((newCode: any) => {
    //     // this.selectedElement['1240.theme'] = JSON.parse(newCode);
    //     // this.selectedElement['1240.theme'] = newCode.replaceAll(/[\s\r\n]+/g, '');
    //     if (this.isExpression) {
    //       console.log('setting expression ', this.selectedElement, newCode);
    //       this.selectedElement['expr.user'] = newCode;
    //       this.element.fValue = newCode;
    //     } else {
    //       if (
    //         (newCode != undefined && newCode.includes('\n')) ||
    //         newCode.includes(' ')
    //       ) {
    //         newCode = newCode.replace(/\n/g, '');

    //         newCode = this.removeSpacesOutsideQuotes(newCode);
    //       }
    //       this.element.fValue = newCode;

    //       this.selectedElement = { ...this.selectedElement, [`${this.element.key}`]: {} };
    //       this.selectedElement[`${this.element.key}`] = newCode;
    //       console.log("THEMEEE",this.selectedElement[`${this.element.key}`]);

    //       this.commonService.setDatainMagicNavbar(`${this.element.key}`, newCode);
    //       console.log(
    //         'selected element',this.selectedElement,
    //         structuredClone(newCode),
    //         newCode.includes('\n'),
    //       );
    //     }
    //   });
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
  cssStringToJson(styleString: string) {
    // Remove the surrounding curly braces and trim any leading/trailing whitespace
    styleString = styleString.replace(/^\{|\}$/g, '').trim();

    // Split the input string by semicolons to get individual style properties
    const styleArray = styleString.split(';');

    // Initialize an empty object to hold the style properties
    const styleObject: any = {};

    // Iterate over the styleArray to process each property
    styleArray.forEach((style) => {
      // Split each property by the colon to separate key and value
      const [key, value] = style.split(':');

      // Check if key and value exist to avoid adding empty properties
      if (key && value) {
        // Trim whitespace
        const trimmedKey: string = key; //.trim();
        let trimmedValue: string = value; //.trim();

        // Remove any existing quotes around the value
        console.log(trimmedValue, 'trimmed');
        if (trimmedValue.startsWith("'") && trimmedValue.endsWith("'")) {
          trimmedValue = trimmedValue.slice(1, -1);
        } else if (trimmedValue.startsWith('"') && trimmedValue.endsWith('"')) {
          console.log('trimming');
          trimmedValue = trimmedValue.slice(1, -1);
        }

        // Wrap the value in double quotes
        //   trimmedValue = `${trimmedValue}`;

        // Add the key-value pair to the styleObject
        styleObject[trimmedKey] = trimmedValue;
      }
    });

    return styleObject;
  }
  openModal() {
    this.newDataSubscription = this.commonService
      .getCodeUpdate()
      .subscribe((newCode: any) => {
        console.log('Code update...', structuredClone(newCode), typeof newCode);

        // this.selectedElement['1240.theme'] = JSON.parse(newCode);
        // this.selectedElement['1240.theme'] = newCode.replaceAll(/[\s\r\n]+/g, '');
        if (this.isExpression) {
          console.log('setting expression ', this.selectedElement, newCode);
          this.selectedElement['expr.user'] = newCode;
          this.element.fValue = newCode;
        } else if (this.isSelection && this.activeTab == 3) {
          console.log('setting selection', newCode);
          this.selectedElement.valueOptions = newCode;
          this.element.fValue = newCode;
          console.log(this.element.fValue, 'aa');
        } else {
          // if (
          //   newCode != undefined && (newCode.includes('\n') ||
          //   newCode.includes(' '))
          // ) {
          //   newCode = newCode.replace(/\n/g, '');

          //   newCode = this.removeSpacesOutsideQuotes(newCode);
          // }
          if (newCode != undefined) {
            console.log('New code before ', structuredClone(newCode));
            this.element.fValue = JSON.stringify(structuredClone(newCode));
            // newCode=this.cssStringToJson(newCode)
            console.log('Stringify log', this.element.fValue, newCode);

            // this.selectedElement = {
            //   ...this.selectedElement,
            //   [`${this.element.key}`]: {},
            // };
            this.selectedElement[`${this.element.key}`] = JSON.stringify(
              structuredClone(newCode),
            );
            // newCode=JSON.parse(newCode);
            console.log(
              'Setting to selected element ',
              newCode,
              typeof JSON.stringify(structuredClone(newCode)),
              this.selectedElement[`${this.element.key}`],
            );
            console.log(
              'THEMEEE',
              newCode,
              this.selectedElement[`${this.element.key}`],
              this.element.key,
              this.element,
              this.selectedElement,
            );

            //  newCode = JSON.parse(newCode);
            this.commonService.setDatainMagicNavbar(
              `${this.element.key}`,
              newCode,
            );
            this.newDataSubscription && this.newDataSubscription.unsubscribe();
            // console.log(
            //   'selected element',this.selectedElement,
            //   structuredClone(newCode),
            //   newCode.includes('\n'),
          }
          // );
        }
      });
    if (this.isExpression && this.activeTab == 3) {
      this.openExpressionBuilder();
      return;
    } else if (this.isSelection && this.activeTab == 3) {
      this.openValOptions(this.valOptions);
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
        // theme = JSON.stringify(theme);
      }

      this.dialog.open(PopupComponent, {
        height: '55rem', // 55rem
        width: '35rem', // 35rem
        data: {
          buttonLabel: 'Save',
          buttonIcon: 'magicSave',
          key: this.element.label,
          theme: theme,
          aceType: 'scss',
          // theme: this.element.fValue,
          elementType: 6,
          buttonStyle: {
            '--button-background-color': '#282B2E',
            '--button-hover-color': '#3D3D3D',
            '--button-click-color': '#181A1C',
            '--button-disabled-color': '#636363',
            'border-radius': '4px !important',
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
