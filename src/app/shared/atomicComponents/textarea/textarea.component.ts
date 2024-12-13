import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { PopupComponent } from '../popup/popup.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { MagicExpressionBuilderComponent } from 'src/app/core/modules/magic/magic-expression-builder/magic-expression-builder.component';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import {
  REV_VALUETYPE_ENUM,
  REV_VAL_REPRESENTATION,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import { Router } from '@angular/router';

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: TextareaComponent,
    },
  ],
})
export class TextareaComponent implements ControlValueAccessor {
  isObject: boolean = false;
  constructor(
    public dialogRef: MatDialogRef<PopupComponent>,
    private dialog: MatDialog,
    private commonService: CommonService,
    private router: Router,
  ) {}
  @Input() magicModeEnabled: boolean = false;
  @Input() element!: FieldInterface;
  @Input() selectedElement!: any;
  @Input() inMagicModal: boolean = false;
  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  chips: string[] = [];
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  valOptions: any[] = [];
  newDataSubscription!: Subscription;
  isExpression: boolean = false;
  isSelection: boolean = false;
  isCss: boolean = false;
  isCode: boolean = false;
  inputValue: string = '';
  emailValid: boolean = true;
  getModel: string = '';
  @Input() activeTab!: number;
  @Output() chipAdded = new EventEmitter<string>();
  convertToChip(event: Event) {
    const keyboardEvent = event as KeyboardEvent;
    if (keyboardEvent.key === 'Enter') {
      keyboardEvent.preventDefault();

      const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      const inputElement = keyboardEvent.target as HTMLInputElement;
      const textValue = inputElement.value.trim();

      // Check if input matches email format
      if (emailPattern.test(textValue)) {
        this.chips.push(textValue);
        this.inputValue = ''; // Clear input after adding valid email
        this.emailValid = true; // Email is valid
      } else {
        // Handle invalid email
        this.emailValid = false; // Flag for error style in template
        console.log('Invalid email address');
      }
    }
  }

  openExpressionBuilder() {
    if (this.magicModeEnabled && !this.inMagicModal) {
      this.dialogRef = this.dialog.open(MagicExpressionBuilderComponent, {
        height: '75vh', // '80%', // 55rem
        width: '75vw', //'79%', // 35rem
        panelClass: 'custom-panel-class',
        data: { element: this.selectedElement },
      }) as any;
    } else if (!this.magicModeEnabled || this.inMagicModal) {
      this.dialogRef = this.dialog.open(MagicExpressionBuilderComponent, {
        height: '79.53%', // 55rem
        width: '79.1%', // 35rem
        panelClass: '',
        data: { element: this.selectedElement },
      }) as any;
    }
  }
  openCodeEditor() {
    console.log('$openCodeEditor ', this.magicModeEnabled, this.inMagicModal);
    if (this.magicModeEnabled && !this.inMagicModal) {
      this.dialogRef = this.dialog.open(PopupComponent, {
        height: '55rem', // 55rem
        width: '35rem', // 35rem
        data: {
          buttonLabel: 'Save',
          buttonIcon: 'save',
          key: this.element.name,
          aceType: 'javascript',
          // theme: '{xyz:abcd}',
          theme: this.element.fValue,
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
    } else if (!this.magicModeEnabled || this.inMagicModal) {
      this.dialogRef = this.dialog.open(PopupComponent, {
        height: '75vh', //'44.18rem', // 55rem
        width: '75vw', //'49rem', // 35rem
        data: {
          buttonLabel: 'Save',
          buttonIcon: 'save',
          key: this.element.name,
          aceType: 'javascript',
          // theme: '{xyz:abcd}',
          theme: this.element.fValue,
          elementType: 6,
          buttonStyle: {
            '--button-background-color': '#FFFFFF ',
            '--button-hover-color': '#F8F9FA',
            '--button-active-color': '#E9ECEF',
            height: '2rem !important',
            width: '5rem !important',
            color: '#326EE9',
            position: 'absolute',
            right: '1.5rem',
            '--body-regular': '#326EE9',
          },
          modalPolicy: this.codeModalPolicy,
          inMagicModal: this.inMagicModal,
          // toBeUpdated: this.selectedElement['1240.theme'],
        },
      });
    }
  }
  openJsonEditor() {
    console.log('Opening JSON Editor Now');

    this.dialogRef = this.dialog.open(PopupComponent, {
      height: '44.18rem', // 55rem
      width: '49rem', // 35rem
      data: {
        buttonLabel: 'Save',
        buttonIcon: 'save',
        key: this.element.name,
        aceType: 'json',
        // theme: '{xyz:abcd}',
        theme: this.element.fValue,
        elementType: 6,
        buttonStyle: {
          '--button-background-color': '#FFFFFF ',
          '--button-hover-color': '#F8F9FA',
          '--button-active-color': '#E9ECEF',
          height: '2rem !important',
          width: '5rem !important',
          color: '#326EE9',
          position: 'absolute',
          right: '1.5rem',
          '--body-regular': '#326EE9',
        },
        modalPolicy: this.codeModalPolicy,
        // toBeUpdated: this.selectedElement['1240.theme'],
      },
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
  ngOnInit() {
    if (this.router.url.includes('magic=true')) {
      this.magicModeEnabled = true;
    }

    if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_OBJECT']) {
      this.isObject = true;
    }

    if (this.element.fValue) {
      if (typeof this.element.fValue == 'string') {
        this.getModel = this.element.fValue;
      } else if (typeof this.element.fValue == 'object') {
        this.getModel = JSON.stringify(this.element.fValue, null, 2);
      }
    } else if (!this.element.fValue) {
      // this.getModel = this.element.placeHolder + '';
    }
    if (this.element) {
      this.selectedElement = structuredClone(this.element);
    }
    if (this.selectedElement.key !== undefined) {
      const expr = 'expr';
      const regexForExpr = new RegExp(`^${expr}.*(default|user)$`);
      console.log('$check editor type ', this.selectedElement.key);

      if (/^expr\.(user|default)$/.test(this.selectedElement.key)) {
        this.isExpression = true;
        this.isCode = false;
        this.isCss = false;
        this.isObject = false;
      } else if (this.selectedElement.key == '1240.theme') {
        this.isCode = false;
        this.isCss = true;
        this.isExpression = false;
        this.isObject = false;
      } else if (
        /parsing\.[^.]+\.parsing$|[^.]+\.condition\.expr$/.test(
          this.selectedElement.key,
        )
      ) {
        this.isCode = true;
        this.isCss = false;
        this.isExpression = false;
        this.isObject = false;
        console.log('IScode is true', this.isCode, this.selectedElement.key);
      }
      //!THIS IS VERY WRONG
      else if (/^(view|access)$/.test(this.selectedElement.key)) {
        this.isObject = true;
        this.isCss = false;
        this.isExpression = false;
        this.isCode = false;
      }
    }
    // this.selectedValRepresentation = this.selectedElement[1240].valRepresentation ? this.selectedElement[1240].valRepresentation :
    console.log(
      'CELEMENT',
      this.selectedElement,
      this.selectedElement[1240],
      this.selectedElement['1240'],
    );
    // if (
    //   this.selectedElement['1240']?.valRepresentation ||
    //   this.selectedElement?.['1240.valRepresentation'] || this.selectedElement[1240]?.valRepresentation
    // ) {
    //   let selectedValRep = this.selectedElement[1240]?.valRepresentation
    //     ? this.selectedElement['1240']?.valRepresentation
    //     : this.selectedElement?.['1240.valRepresentation'];
    //     console.log('CElement inside textarea', this.selectedElement,selectedValRep);
    //   if (selectedValRep == 12) {
    //     this.isExpression = true;
    //     this.isSelection = false;
    //   } else if (selectedValRep == 20) {
    //     this.isSelection = true;
    //     this.isExpression = false;
    //     this.valOptions = this.selectedElement.valueOptions;
    //   } else {
    //     this.isExpression = false;
    //     this.isSelection = false;
    //   }
    //   console.log('CElement inside textarea', this.selectedElement);
    // }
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
        name: 'Devices',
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
        key: 'fields',
        _id: '00000002',
        fieldviews_id: '00011959',
        stroke: false,
      },
      key: 'fields',
      fieldviews_id: '00011959',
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
      _id: '00000002',
      name: 'Fields',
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
      updt: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
      onDelete: {
        dType: 0,
        value: null,
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: [],
      },
      realTimeUpdate: true,
      getSource: 0,
      fType: 0,
      copyValue: true,
      help: 'This is code',
      relation: {},
      dbConfig: {
        dbType: 0,
        source: 'some source',
        idex: false,
      },
      orgs: [
        {
          orgs_id: '00000004',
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

  openModal() {
    console.log('Modal opened');

    if (!this.magicModeEnabled || this.inMagicModal) {
      this.newDataSubscription = this.commonService
        .getCodeUpdate()
        .subscribe((newCode: any) => {
          console.log('this.dialogRef = ', this.dialogRef);
          console.log(
            'Code update...',
            structuredClone(newCode),
            typeof newCode,
          );

          // this.selectedElement['1240.theme'] = JSON.parse(newCode);
          // this.selectedElement['1240.theme'] = newCode.replaceAll(/[\s\r\n]+/g, '');
          // if (this.isExpression) {
          //   console.log('setting expression ', this.selectedElement, newCode);
          //   this.selectedElement['expr.user'] = newCode;
          //   this.element.fValue = newCode;
          // } else if (this.isSelection && this.activeTab == 3) {
          //   console.log('setting selection', newCode);
          //   this.selectedElement.valueOptions = newCode;
          //   this.element.fValue = newCode;
          //   console.log(this.element.fValue, 'aa');
          // } else {
          // if (
          //   newCode != undefined && (newCode.includes('\n') ||
          //   newCode.includes(' '))
          // ) {
          //   newCode = newCode.replace(/\n/g, '');

          //   newCode = this.removeSpacesOutsideQuotes(newCode);
          // }
          if (newCode != undefined) {
            console.log(
              'New code before ',
              structuredClone(newCode),
              typeof newCode,
            );
            // this.element.fValue = JSON.stringify(structuredClone(newCode));
            this.element.fValue = newCode;
            if (this.isObject) {
              this.element.fValue = JSON.parse(newCode);
              console.log('it is object', typeof newCode);
              // this.getModel = newCode;
            } else {
              // newCode=this.cssStringToJson(newCode)
              this.selectedElement = {
                ...this.selectedElement,
                [`${this.element.key}`]: {},
              };
              this.selectedElement[`${this.element.key}`] = newCode;
              console.log('Stringify log', this.element.fValue, newCode);
            }
            // newCode=JSON.parse(newCode);
            console.log(
              'THEMEEE',
              newCode,
              this.element.fValue,
              this.selectedElement[`${this.element.key}`],
              this.element.key,
              this.element,
              this.selectedElement,
            );
            console.log('ONCHHHHHHHHHHHH ', typeof this.element.fValue);

            // this.onChange("sasaS")
            this.valueChanged(this.element.fValue);

            //  newCode = JSON.parse(newCode);
            // this.commonService.setDatainMagicNavbar(
            //   `${this.element.key}`,
            //   newCode,
            // );
            this.newDataSubscription && this.newDataSubscription.unsubscribe();
            // console.log(
            //   'selected element',this.selectedElement,
            //   structuredClone(newCode),
            //   newCode.includes('\n'),
          }
          // );
          // }
        });
      if (this.isExpression) {
        this.openExpressionBuilder();
      } else if (this.isCode) {
        if (!this.element.fValue) {
          this.element.fValue = '';
        }
        this.openCodeEditor();
      } else if (this.isCss) {
        this.openCssEditor();
      } else if (this.isObject) {
        this.openJsonEditor();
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

        this.dialogRef = this.dialog.open(PopupComponent, {
          height: '75vh', //'44.18rem', // 55rem
          width: '75vw', //49rem', // 35rem
          data: {
            buttonLabel: 'Save',
            buttonIcon: 'save',
            key: this.element.name,
            aceType: 'javascript',
            // theme: '{xyz:abcd}',
            theme: this.element.fValue,
            elementType: 6,
            buttonStyle: {
              '--button-background-color': '#FFFFFF ',
              '--button-hover-color': '#F8F9FA',
              '--button-active-color': '#E9ECEF',
              height: '2rem !important',
              width: '5rem !important',
              color: '#326EE9',
              position: 'absolute',
              right: '1.5rem',
              '--body-regular': '#326EE9',
            },
            modalPolicy: this.codeModalPolicy,
            // toBeUpdated: this.selectedElement['1240.theme'],
          },
        });
      }
      // if (this.isExpression && this.activeTab == 3) {
      //   this.openExpressionBuilder();
      //   return;
      // } else if (this.isSelection && this.activeTab == 3) {
      //   this.openValOptions(this.valOptions);
      // } else {
      // console.log('callFunction ');
      // if (this.element.fValue == undefined) {
      //   this.element.fValue = '{}';
      // }
      // console.log(
      //   'openModal for theme',
      //   structuredClone(this.element),
      //   // structuredClone(this.selectedElement)
      // );
      // let theme = structuredClone(this.element.fValue);
      // if (!(typeof theme == 'string')) {
      //   // theme = JSON.stringify(theme);
      // }

      // const openDialog = this.dialog.open(PopupComponent, {
      //   height: '55rem', // 55rem
      //   width: '35rem', // 35rem
      //   data: {
      //     buttonLabel: 'Save',
      //     buttonIcon: 'save',
      //     key: this.element.label,
      //     aceType: 'javascript',
      //     // theme: '{xyz:abcd}',
      //     theme: this.element.fValue,
      //     elementType: 6,
      //     buttonStyle: {
      //       'background-color': '#282B2E !important',
      //       height: '2rem !important',
      //       width: '5rem !important',
      //       color: '#30D5C8',

      //       position: 'absolute',
      //       right: '1.5rem',
      //     },
      //     modalPolicy: this.codeModalPolicy,
      //     // toBeUpdated: this.selectedElement['1240.theme'],
      //   },
      // });

      // openDialog.afterClosed().subscribe((result) => {

      // })
      // }
      this.dialogRef.afterClosed().subscribe(() => {
        this.newDataSubscription?.unsubscribe();
      });
    }
  }
  openCssEditor() {
    this.dialogRef = this.dialog.open(PopupComponent, {
      height: '55rem', // 55rem
      width: '35rem', // 35rem
      data: {
        buttonLabel: 'Save',
        buttonIcon: 'save',
        key: this.element.name,
        aceType: 'scss',
        // theme: '{xyz:abcd}',
        theme: this.element.fValue,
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
    // }
  }

  inputChanges(event: any) {
    this.valueChanged(event.target?.value);
  }

  valueChanged(value: any) {
    console.log('Value changed called textarea', value);
    this.onChange(value);
    this.element.fValue = value;
    if (typeof this.element.fValue == 'object') {
      this.getModel = JSON.stringify(this.element.fValue, null, 2);
    } else {
      this.getModel = this.element.fValue;
    }
  }

  writeValue(input: any) {
    console.log('Write value in textarea ', input);
    this.element.fValue = input;
    if (input != null) {
      if (
        typeof this.element.fValue == 'object' &&
        this.element['1240'].valRepresentation ===
          REV_VAL_REPRESENTATION['CODE_EDITOR']
      ) {
        this.getModel = JSON.stringify(this.element.fValue, null, 2);
      } else {
        this.getModel = this.element.fValue;
      }
    }
    // if (
    //   input != undefined &&
    //   typeof input === 'object' &&
    //   !Array.isArray(input)
    // ) {
    //   if(this.element['1240'].valRepresentation !== REV_VAL_REPRESENTATION['CODE_EDITOR']){
    //     console.log("Code editor condition on satisfied")
    //     if (input.value != undefined && input.time != undefined) {
    //       console.log("Input value is defined")
    //       const $time = new Date(input.time);
    //       let hours = $time.getHours();
    //       let ampm = hours >= 12 ? 'PM' : 'AM';
    //       const ist_time = `${String($time.getDate()).padStart(
    //         2,
    //         '0',
    //       )}/${String($time.getMonth() + 1).padStart(2, '0')}/${String(
    //         $time.getFullYear(),
    //       ).padStart(2, '0')}, ${String(hours % 12 ? hours % 12 : 12).padStart(
    //         2,
    //         '0',
    //       )}:${String($time.getMinutes()).padStart(2, '0')} ${ampm}`;
    //       console.log("Parse value ", ` ${input.value} \n \n ${ist_time} `)
    //       this.element.fValue = ` ${input.value} \n \n ${ist_time} `;
    //     }else{
    //       this.element.fValue = input
    //     }
    //   }else{
    //     this.getModel = JSON.stringify(this.element.fValue, null, 2);
    //   }
    // } else {
    //   this.element.fValue = input;
    // }
  }

  onChange = (input: any) => {
    console.log('onChange triggered in textArea', input);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  ngAfterViewInit() {
    if (
      this.labelContent?.nativeElement?.scrollWidth >
        this.labelContent?.nativeElement?.clientWidth ||
      this.labelContent?.nativeElement?.scrollWidth >
        this.labelContent?.nativeElement?.offsetWidth
    ) {
      this.tooltipText = this.element.name;
    } else {
      this.tooltipText = undefined;
    }
  }
}
