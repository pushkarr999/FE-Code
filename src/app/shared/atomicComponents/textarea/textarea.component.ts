import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
  ElementRef,
  ViewChild,
  OnDestroy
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
  CONTAINER_BREAKPOINT,
  HARDCODE_AFFECTED,
  REV_VALUETYPE_ENUM,
  REV_VAL_REPRESENTATION,
  VISIBILITY_ENUM
} from 'src/app/utilities/constants/constants';
import { Router } from '@angular/router';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
import { MatBottomSheet } from '@angular/material/bottom-sheet';

@Component({
  selector: 'app-textarea',
  templateUrl: './textarea.component.html',
  styleUrls: ['./textarea.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: TextareaComponent
    }
  ]
})
export class TextareaComponent implements ControlValueAccessor, OnDestroy {
  isObject: boolean = false;
  constructor(
    public dialogRef: MatDialogRef<PopupComponent>,
    private dialog: MatDialog,
    private commonService: CommonService,
    private router: Router,
    private _bottomSheet: MatBottomSheet
  ) {}
  @Input() magicModeEnabled: boolean = false;
  @Input() element!: FieldInterface;
  @Input() selectedElement!: any;
  @Input() typeId!: any;
  @Input() viewMapId!: string;
  @Input() inMagicModal: boolean = false;
  @Output() valueChange = new EventEmitter<any>();
  @Input() tableInput!: any;
  @ViewChild('labelContent') labelContent!: ElementRef;
  @Input() parentComponent!: string;
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  @Input() isError: boolean = false;
  tableCardAffectedChangesSubscription!: Subscription;
  tooltipText: any = '';

  chips: string[] = [];
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  valOptions: any[] = [];
  newDataSubscription!: Subscription;
  hardcodeAffectedSubscription!: Subscription;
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
      }
    }
  }

  cronInputModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 1,
          cols: 30
        },
        theme: {
          'background-color': '#484C50',
          'font-family': 'poppins',
          color: 'white !important',
          'font-weight': '500',
          'font-size': '0.75rem !important',
          'line-height': '0.975rem'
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
        stroke: false
      },
      isVisible: true,
      fValue: ''
    }
  };
  openCronInput(event: any) {
    if (this.element['1240'].valRepresentation == 70) {
      // event?.preventDefault();
      console.log('openCronInputopenCronInputopenCronInput');
      this.cronInputModalPolicy['00000123'].fValue = this.element.fValue;
      const isMobile = window.innerWidth <= CONTAINER_BREAKPOINT;

      const dialogRef = this.dialog.open(PopupComponent, {
        height: '30rem', // 55rem
        width: isMobile ? '100%' : '75vw',
        maxWidth: '100vw',
        maxHeight: '90vh',
        hasBackdrop: true,
        autoFocus: false,
        position: isMobile ? { bottom: '0' } : undefined,
        panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',
        data: {
          key: 'edit theme',
          title: `Scheduler`,
          theme: {
            height: '2rem'
          },
          elementType: 8,
          buttonLabel: 'Set',
          // buttonIcon:'save',
          buttonStyle: {
            // 'background-color': '#282B2E !important',
            // width: '5rem !important',
            'padding-inline': '1rem',
            height: '2rem !important',
            // color: '#F36565',

            position: 'absolute',
            right: '0.75rem'
          },
          cronInput: this.element.fValue,
          modalPolicy: this.cronInputModalPolicy
        }
      });
      dialogRef.afterClosed().subscribe((value) => {
        if (isPresent(value)) {
          console.log('dialogdialogdialog ', value);
          this.inputChanges({
            target: {
              value: value
            }
          });
          this.element.fValue = value;
          this.humanInput = this.parseCronToHuman();
        }
      });
    }
  }

  parseCronToHuman(): string {
    const [min, hour, dom, month, dow] = this.element.fValue.trim().split(' ');

    // Helper functions
    const isEvery = (val: string, total: number) =>
      val === '*' || val === `*/1`;
    const to12Hr = (h: number) => {
      const period = h >= 12 ? 'PM' : 'AM';
      const hr = h % 12 || 12;
      return `${hr} ${period}`;
    };
    const formatTime = (h: string, m: string) => {
      if (h.includes('-')) {
        const timeMatch: any = h.trim().match(/^(\d+)\s*(-)\s*(\d+)$/);
        console.log('timeMatch ', timeMatch, '-', h, '-');
        const hourtStart = parseInt(timeMatch[1], 10);
        const ampmStart = hourtStart >= 12 ? 'PM' : 'AM';
        const hour12Start = hourtStart % 12 || 12;

        const hourtEnd = parseInt(timeMatch[3], 10);
        const ampmEnd = hourtEnd >= 12 ? 'PM' : 'AM';
        const hour12End = hourtEnd % 12 || 12;
        return `between ${hour12Start} ${ampmStart} to ${hour12End} ${ampmEnd}`;
      }
      const hour = parseInt(h, 10);
      const minute = parseInt(m, 10);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const hour12 = hour % 12 || 12;
      return `at ${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
    };

    if (
      /^\*\/\d+$/.test(min) &&
      hour === '*' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every ${min.replace('*/', '')} minutes`;
    }

    if (
      /^\d+$/.test(min) &&
      hour === '*' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every ${min}th minute of the hour`;
    }

    if (
      min === '0' &&
      /^\*\/\d+$/.test(hour) &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every ${hour.replace('*/', '')} hours`;
    }

    if (
      min === '0' &&
      hour === '*' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every hour`;
    }

    if (
      min === '0' &&
      hour.match(/^\d+-\d+$/) &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      const [from, to] = hour.split('-').map(Number);
      return `Every day between ${to12Hr(from)} to ${to12Hr(to)}`;
    }

    if (
      min === '0' &&
      hour === '0' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every day at 12:00 AM`;
    }

    if (
      min === '0' &&
      hour === '0' &&
      dom === '*' &&
      month === '*' &&
      dow === '1-5'
    ) {
      return `Every weekday`;
    }

    if (dow === '1-5') {
      return `Every weekday ${formatTime(hour, min)}`;
    }
    if (dow === '6,0') {
      return `Every weekend ${formatTime(hour, min)}`;
    }

    if (/^[0-6]$/.test(dow) && dom === '*' && month === '*') {
      const days = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday'
      ];
      return `Every ${days[parseInt(dow)]} ${formatTime(hour, min)}`;
    }

    if (dow === '6,0') {
      return `Every weekend ${formatTime(hour, min)}`;
    }

    if (dom === '1' && month === '*' && dow === '*') {
      return `Every 1st of the month ${formatTime(hour, min)}`;
    }

    if (dom === '7' && month === '*' && dow === '*') {
      return `Every 7th of the month ${formatTime(hour, min)}`;
    }

    if (dom === '1' && hour === '0' && min === '0') {
      return `Every month`;
    }

    if (dom === '28-31' && month === '*' && dow === '*') {
      return `Every last day of the month ${formatTime(hour, min)}`;
    }
    if (
      !isNaN(parseInt(min, 10)) &&
      !isNaN(parseInt(hour, 10)) &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every day at ${formatTime(hour, min)}`;
    }
    return `Unrecognized cron expression`;
  }
  getOrdinal(n: string | number): string {
    const num = typeof n === 'string' ? parseInt(n) : n;
    if ([11, 12, 13].includes(num % 100)) return 'th';
    const lastDigit = num % 10;
    return ['th', 'st', 'nd', 'rd'][lastDigit] || 'th';
  }

  openExpressionBuilder() {
    let isInsideTable = false;
    if (this.tableInput != undefined) {
      isInsideTable = true;
    }
    const isMobile = window.innerWidth <= CONTAINER_BREAKPOINT;
    console.log('isMobileisMobile');
    if (this.magicModeEnabled && !this.inMagicModal) {
      this.dialogRef = this.dialog.open(MagicExpressionBuilderComponent, {
        height: '75vh', // '80%', // 55rem
        width: isMobile ? '100%' : '75vw',
        maxWidth: '100vw',
        maxHeight: '90vh',
        hasBackdrop: true,
        autoFocus: false,
        position: isMobile ? { bottom: '0' } : undefined,
        panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',
        data: {
          element: this.selectedElement,
          viewmapId: this.viewMapId,
          isInsideTable: isInsideTable,
          apiData: {
            typeId: this.typeId,
            key: this.element.key,
            collection: this.element.dbConfig?.source
          }
        }
      }) as any;
    } else if (!this.magicModeEnabled || this.inMagicModal) {
      const magicModalDbConfigSource =
        this.commonService.getMagicModalDbConfigSource();
      if (magicModalDbConfigSource && magicModalDbConfigSource.length > 0) {
        (this.element as any)['relation.source'] = magicModalDbConfigSource;
      }

      this.dialogRef = this.dialog.open(MagicExpressionBuilderComponent, {
        height: '79.53%', // 55rem
        width: isMobile ? '100%' : '75vw',
        maxWidth: '100vw',
        maxHeight: '90vh',
        hasBackdrop: true,
        autoFocus: false,
        position: isMobile ? { bottom: '0' } : undefined,
        panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',
        data: {
          element: this.element,
          viewmapId: this.viewMapId,
          isInsideTable: isInsideTable,
          inMagicModal: this.inMagicModal,
          apiData: {
            typeId: this.typeId,
            key: this.element.key,
            collection: this.element.dbConfig?.source
          }
        }
      }) as any;
    }
  }
  isEditable() {
    return (this.element.edit && !this.element.edit.isEditable) as boolean;
  }
  openCodeEditor() {
    console.log('$openCodeEditor', this.element);

    const isMobile = window.innerWidth <= CONTAINER_BREAKPOINT;

    if (this.magicModeEnabled && !this.inMagicModal) {
      this.dialogRef = this.dialog.open(PopupComponent, {
        height: '75vh', // 55rem
        width: isMobile ? '100%' : '75vw',
        maxWidth: '100vw',
        maxHeight: '90vh',
        hasBackdrop: true,
        autoFocus: false,
        position: isMobile ? { bottom: '0' } : undefined,
        panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',
        data: {
          buttonLabel: 'Save',
          title: `${this.element?.name} Code Editor`,
          buttonIcon: 'save',
          valRepresentation: 28,
          apiData: {
            typeId: this.typeId,
            key: this.element.key,
            collection: this.element.dbConfig?.source
          },
          key: this.element.name,
          aceType: 'javascript',
          // theme: '{xyz:abcd}',
          theme: this.element.fValue,
          elementType: 6,
          buttonStyle: {
            'background-color': '#282B2E !important',
            height: '2rem !important',
            // width: '5rem !important',
            // color: '#30D5C8',
            position: 'absolute',
            // right: '1.5rem',
            width: 'fit-content !important',
            border: '1px solid  #326EE9 !important',
            'border-radius': '4px !important',
            color: '#326EE9',
            fill: '#326EE9',
            stroke: '#326EE9'
          },
          viewmapId: this.viewMapId,
          modalPolicy: this.codeModalPolicy,
          inMagicModal: this.inMagicModal
          // toBeUpdated: this.selectedElement['1240.theme'],
        }
      });
      this.dialogRef.afterClosed().subscribe((result) => {
        console.log('CLOSING CODE EDITOR', result);
        if (result != undefined) {
          // this.valueChanged(this.element.fValue)
          // this.commonService.setUpdateModalData()
        }
      });
    } else if (!this.magicModeEnabled || this.inMagicModal) {
      this.dialogRef = this.dialog.open(PopupComponent, {
        height: '75vh', //'44.18rem', // 55rem
        width: isMobile ? '100%' : '75vw',
        maxWidth: '100vw',
        maxHeight: '90vh',
        hasBackdrop: true,
        autoFocus: false,
        position: isMobile ? { bottom: '0' } : undefined,
        panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',
        data: {
          buttonLabel: 'Save',
          buttonIcon: 'save',
          title: `${this.element?.name} Code Editor`,
          key: this.element.name,
          aceType: 'javascript',
          valRepresentation: 28,
          apiData: {
            typeId: this.typeId,
            key: this.element.key,
            collection: this.element.dbConfig?.source
          },
          // theme: '{xyz:abcd}',
          theme: this.element.fValue,
          elementType: 6,
          buttonStyle: {
            '--button-background-color': '#FFFFFF ',
            '--button-hover-color': '#F8F9FA',
            '--button-active-color': '#E9ECEF',
            height: '2rem !important',
            // width: '5rem !important',
            // color: '#326EE9',
            position: 'absolute',
            right: '1.5rem',
            '--body-regular': '#326EE9',
            // 'margin-right': '1rem',
            width: 'fit-content !important',
            border: '1px solid  #326EE9 !important',
            'border-radius': '4px !important',
            color: '#326EE9',
            fill: '#326EE9',
            stroke: '#326EE9'
          },
          modalPolicy: this.codeModalPolicy,
          viewmapId: this.viewMapId,
          inMagicModal: this.inMagicModal
          // toBeUpdated: this.selectedElement['1240.theme'],
        }
      });
      this.dialogRef.afterClosed().subscribe((result) => {
        console.log('CLOSING CODE EDITOR', result);
        if (result != undefined) {
          // this.valueChanged(this.element.fValue)
        }
      });
    }
  }
  openJsonEditor() {
    // this._bottomSheet.open(PopupComponent, {
    //   closeOnNavigation: true,
    //   panelClass: 'custom-bottom-sheet',
    //   data: {
    //     buttonLabel: 'Save',
    //     buttonIcon: 'save',
    //     key: this.element.name,
    //     valRepresentation: REV_VAL_REPRESENTATION['JSON_EDITOR'],
    //     title: `${this.element?.name} JSON Editor`,
    //     aceType: 'json',
    //     // theme: '{xyz:abcd}',
    //     theme: this.element.fValue,
    //     elementType: 6,
    //     apiData: {
    //       typeId: this.typeId,
    //       key: this.element.key,
    //       collection: this.element.dbConfig?.source,
    //     },
    //     buttonStyle: {
    //       '--button-background-color': '#FFFFFF ',
    //       '--button-hover-color': '#F8F9FA',
    //       '--button-active-color': '#E9ECEF',
    //       height: '2rem !important',
    //       // width: '5rem !important',
    //       // color: '#326EE9',
    //       position: 'absolute',
    //       right: '1.5rem',
    //       '--body-regular': '#326EE9',
    //       width: 'fit-content !important',
    //       border: '1px solid  #326EE9 !important',
    //       'border-radius': '4px !important',
    //       color: '#326EE9',
    //       fill: '#326EE9',
    //       stroke: '#326EE9',
    //     },
    //     modalPolicy: this.codeModalPolicy,
    //     inMagicModal: this.inMagicModal,
    //     viewmapId: this.viewMapId,
    //     // toBeUpdated: this.selectedElement['1240.theme'],
    //   },
    // });
    // return;
    const isMobile = window.innerWidth <= CONTAINER_BREAKPOINT;
    this.dialogRef = this.dialog.open(PopupComponent, {
      height: '75vh', // 55rem
      // width: '75vw', // 35rem
      width: isMobile ? '100%' : '75vw',
      maxWidth: '100vw',
      maxHeight: '90vh',
      hasBackdrop: true,
      autoFocus: false,
      position: isMobile ? { bottom: '0' } : undefined,
      panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',
      // restoreFocus: true,

      data: {
        buttonLabel: 'Save',
        buttonIcon: 'save',
        key: this.element.name,
        valRepresentation: REV_VAL_REPRESENTATION['JSON_EDITOR'],
        title: `${this.element?.name} JSON Editor`,
        aceType: 'json',
        // theme: '{xyz:abcd}',
        theme: this.element.fValue,
        elementType: 6,
        apiData: {
          typeId: this.typeId,
          key: this.element.key,
          collection: this.element.dbConfig?.source
        },
        buttonStyle: {
          '--button-background-color': '#FFFFFF ',
          '--button-hover-color': '#F8F9FA',
          '--button-active-color': '#E9ECEF',
          height: '2rem !important',
          // width: '5rem !important',
          // color: '#326EE9',
          position: 'absolute',
          right: '1.5rem',
          '--body-regular': '#326EE9',
          width: 'fit-content !important',
          border: '1px solid  #326EE9 !important',
          'border-radius': '4px !important',
          color: '#326EE9',
          fill: '#326EE9',
          stroke: '#326EE9'
        },
        modalPolicy: this.codeModalPolicy,
        inMagicModal: this.inMagicModal,
        viewmapId: this.viewMapId
        // toBeUpdated: this.selectedElement['1240.theme'],
      }
    });
    this.dialogRef.afterClosed().subscribe((result) => {
      console.log('CLOSING CODE EDITOR', result);
      if (result != undefined) {
        // this.valueChanged(this.element.fValue)
      }
    });
  }
  openValOptions(valOptions: any) {
    let action = 'edit';
    console.log('Valoptions element', this.selectedElement);

    this.dialog.open(ValOptionsComponent, {
      height: '41.32rem',
      width: '20rem',
      data: {
        action,
        valOptions,
        viewmapId: this.viewMapId,
        title: this.selectedElement?.name,
        apiData: {
          _id: this.selectedElement._id,
          fieldKey: 'valueOptions',
          collectionKey: 'fields'
        }
      }
    });
  }
  humanInput!: string;
  ngOnInit() {
    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.magicModeEnabled = true;
    } else {
      this.magicModeEnabled = false;
    }
    if (this.tableInput != undefined) {
      this.element = structuredClone(this.element);
    }
    if (this.element['1240'].valRepresentation == 70) {
      this.humanInput = this.parseCronToHuman();
    } else this.formatValue();
    // this.selectedValRepresentation = this.selectedElement[1240].valRepresentation ? this.selectedElement[1240].valRepresentation :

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
    if (this.tableInput !== undefined) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          if (table._id == this.tableId) {
            table.fValue.forEach((row: any) => {
              // console.log(
              //   '$tableCardAffectedChangesSubscriptionTEXTAREA ',
              //   this.element.name,
              //   table._id,
              //   table.fValue,
              //   this.rowId,
              //   this.tableId,
              //   row
              // );
              if (
                (row.idx == this.rowId || row._id == this.rowId) &&
                isPresent(row?.$affected)
              ) {
                row?.$affected?.forEach((aff: any) => {
                  if (aff.key == this.element.key) {
                    this.element = structuredClone(this.element);
                    this.element = updateJSON(this.element, aff);
                    console.log('$VALUS SET ', row, row._id, this.element);
                    this.formatValue();
                  }
                });
              }
            });
          }
        });
    }
  }
  formatValue() {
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
      console.log('$selectedELelement ', this.selectedElement.key);
      const regexForExpr = new RegExp(`^${expr}.*(default|user)$`);
      if (
        /^expr\.(user|default)$/.test(this.selectedElement.key) ||
        this.selectedElement['1240'].valRepresentation == 47
      ) {
        this.isExpression = true;
        this.isCode = false;
        this.isCss = false;
        this.isObject = false;
      } else if (
        this.selectedElement.key == '1240.theme' ||
        this.selectedElement['1240'].valRepresentation == 48
      ) {
        this.isCode = false;
        this.isCss = true;
        this.isExpression = false;
        this.isObject = false;
      } else if (
        /parsing\.[^.]+\.parsing$|[^.]+\.condition\.expr$/.test(
          this.selectedElement.key
        ) ||
        this.selectedElement['1240'].valRepresentation == 28
      ) {
        this.isCode = true;
        this.isCss = false;
        this.isExpression = false;
        this.isObject = false;
      }
      //!THIS IS VERY WRONG
      else if (
        /^(view|access|magicModalview)$/.test(this.selectedElement.key) ||
        this.selectedElement['1240'].valRepresentation == 49
      ) {
        this.isObject = true;
        this.isCss = false;
        this.isExpression = false;
        this.isCode = false;
      }
    }
    // this.selectedValRepresentation = this.selectedElement[1240].valRepresentation ? this.selectedElement[1240].valRepresentation :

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

    //THIS IS FOR HARDCODE AFFECTED
    let objectKeys = Object.keys(HARDCODE_AFFECTED);
    let isHardCodeAffected = false;
    for (let key of objectKeys) {
      if (HARDCODE_AFFECTED[key].change.includes(this.element.key)) {
        isHardCodeAffected = true;
      }
    }
    if (isHardCodeAffected) {
      this.hardcodeAffectedSubscription = this.commonService
        .getHardCodeAffected()
        .subscribe((value: any) => {
          if (value.type == 'valuechange' && value.key == this.element.key) {
            console.log('HARDCODE EFFECTED FOUND', value);
            this.element.fValue = value.value;
            this.element['1240'].fValue = value.value;
            this.selectedElement.fValue = value.value;
            this.selectedElement['1240'].fValue = value.value;
            this.onChange(value.value);
            this.valueChange.emit({
              value: value.value,
              key: this.element.key
            });
            // this.getModel = value.value;
            if (typeof value.value == 'object') {
              this.getModel = JSON.stringify(value.value, null, 2);
            } else {
              this.getModel = value.value;
            }
          }
        });
    }
  }

  codeModalPolicy = {
    '00000123': {
      '1240': {
        layout: {
          x: 0,
          y: 0,
          rows: 50,
          cols: 30
        },
        theme: {},
        elementType: 6,
        isVisible: true,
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
                  collection: ''
                }
              }
            }
          }
        },
        visibility: 1,
        edit: { isEditable: false },
        key: 'fields',
        _id: '00000002',
        fieldviews_id: '00011959',
        stroke: false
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
                collection: ''
              }
            }
          }
        }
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
          expr: ''
        }
      },
      edit: {
        condition: {
          dependentField: [],
          expr: ''
        },
        isEditable: true
      },
      updt: {
        updateSource: 0,
        sendToDevice: false,
        condition: {
          dependentField: [],
          expr: ''
        }
      },
      onDelete: {
        dType: 0,
        value: null
      },
      validation: [],
      query: {
        userQuery: [],
        defaultQuery: []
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
        idex: false
      },
      orgs: [
        {
          orgs_id: '00000004',
          departments_id: '00000001'
        }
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
        control: ['00000001']
      },
      visibility: 1,
      isVisible: true
    }
  };

  openModal() {
    console.log('OPENMODAL ', this.element);
    if (this.element['1240'].valRepresentation == 70) {
      this.openCronInput({});
    } else if (
      (this.element.edit &&
        this.element.edit?.isEditable &&
        !this.magicModeEnabled) ||
      (this.inMagicModal &&
        this.magicModeEnabled &&
        this.element.edit &&
        this.element.edit.isEditable)
    ) {
      this.newDataSubscription = this.commonService
        .getCodeUpdate()
        .subscribe((newCode: any) => {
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
            // this.element.fValue = JSON.stringify(structuredClone(newCode));
            this.element.fValue = newCode;
            if (this.isObject) {
              this.element.fValue = JSON.parse(newCode);
              // this.getModel = newCode;
            } else {
              // newCode=this.cssStringToJson(newCode)
              this.selectedElement = {
                ...this.selectedElement,
                [`${this.element.key}`]: {}
              };
              this.selectedElement[`${this.element.key}`] = newCode;
            }
            // newCode=JSON.parse(newCode);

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

      if (this.selectedElement['1240'].valRepresentation == 47) {
        this.openExpressionBuilder();
      } else if (this.selectedElement['1240'].valRepresentation == 28) {
        if (!this.element.fValue) {
          this.element.fValue = '';
        }
        this.openCodeEditor();
      } else if (this.selectedElement['1240'].valRepresentation == 48) {
        this.openCssEditor();
      } else if (this.selectedElement['1240'].valRepresentation == 49) {
        this.openJsonEditor();
      } else {
        if (this.element.fValue == undefined) {
          this.element.fValue = '{}';
        }

        let theme = structuredClone(this.element.fValue);
        if (!(typeof theme == 'string')) {
          // theme = JSON.stringify(theme);
        }
        const isMobile = window.innerWidth <= CONTAINER_BREAKPOINT;

        this.dialogRef = this.dialog.open(PopupComponent, {
          height: '75vh', //'44.18rem', // 55rem
          width: isMobile ? '100%' : '75vw',
          maxWidth: '100vw',
          maxHeight: '90vh',
          hasBackdrop: true,
          autoFocus: false,
          position: isMobile ? { bottom: '0' } : undefined,
          panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',
          data: {
            viewmapId: this.viewMapId,
            buttonLabel: 'Save',
            buttonIcon: 'save',
            title: `${this.element?.name} Code Editor`,
            key: this.element.name,
            aceType: 'javascript',
            apiData: {
              typeId: this.typeId,
              key: this.element.key,
              collection: this.element.dbConfig?.source
            },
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
              '--body-regular': '#326EE9'
            },
            modalPolicy: this.codeModalPolicy,
            inMagicModal: this.inMagicModal

            // toBeUpdated: this.selectedElement['1240.theme'],
          }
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
      // this.dialogRef.afterClosed().subscribe(() => {
      //   this.newDataSubscription?.unsubscribe();
      // });
    }
  }
  openCssEditor() {
    const isMobile = window.innerWidth <= CONTAINER_BREAKPOINT;

    this.dialogRef = this.dialog.open(PopupComponent, {
      height: '75vh', // 55rem
      width: isMobile ? '100%' : '75vw',
      maxWidth: '100vw',
      maxHeight: '90vh',
      hasBackdrop: true,
      autoFocus: false,
      position: isMobile ? { bottom: '0' } : undefined,
      panelClass: isMobile ? 'mobile-dialog' : 'desktop-dialog',

      data: {
        viewmapId: this.viewMapId,
        buttonLabel: 'Save',
        buttonIcon: 'save',
        key: this.element.name,
        title: `${this.element?.name} Code Editor`,
        aceType: 'scss',
        valRepresentation: REV_VAL_REPRESENTATION['CSS_EDITOR'],
        apiData: {
          typeId: this.typeId,
          key: this.element.key,
          collection: this.element.dbConfig?.source
        },
        // theme: '{xyz:abcd}',
        theme: this.element.fValue,
        elementType: 6,
        buttonStyle:
          this.magicModeEnabled && !this.inMagicModal
            ? {
                'background-color': '#282B2E !important',
                height: '2rem !important',
                width: '5rem !important',
                color: '#30D5C8',

                position: 'absolute',
                right: '1.5rem'
              }
            : {
                '--button-background-color': '#FFFFFF ',
                '--button-hover-color': '#F8F9FA',
                '--button-active-color': '#E9ECEF',
                height: '2rem !important',
                // width: '5rem !important',
                // color: '#326EE9',
                position: 'absolute',
                right: '1.5rem',
                '--body-regular': '#326EE9',
                // 'margin-right': '1rem',
                width: 'fit-content !important',
                border: '1px solid  #326EE9 !important',
                'border-radius': '4px !important',
                color: '#326EE9',
                fill: '#326EE9',
                stroke: '#326EE9'
              },
        modalPolicy: this.codeModalPolicy,
        inMagicModal: this.inMagicModal
        // toBeUpdated: this.selectedElement['1240.theme'],
      }
    });
    // }
  }

  inputChanges(event: any) {
    console.log('inputChanges log in text area', event);
    this.valueChange.emit({ value: event.target.value, key: this.element.key });
    this.valueChanged(event.target?.value);
  }
  ngOnChanges(change: SimpleChanges) {
    if (change['tableInput'] != undefined) {
      if (this.tableInput == '--') {
        this.element.fValue = null;
      } else {
        this.element.fValue = structuredClone(this.tableInput);
      }
    }
  }

  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription?.unsubscribe();
    }
    if (this.hardcodeAffectedSubscription) {
      this.hardcodeAffectedSubscription.unsubscribe();
    }
  }

  valueChanged(value: any) {
    this.onChange(value);
    this.valueChange.emit({ value: value, key: this.element.key });
    this.element.fValue = value;
    if (typeof this.element.fValue == 'object') {
      this.getModel = JSON.stringify(this.element.fValue, null, 2);
    } else {
      this.getModel = this.element.fValue;
    }
  }

  writeValue(input: any) {
    this.element.fValue = input;
    if (input != null) {
      if (
        typeof this.element.fValue == 'object' &&
        (this.element['1240'].valRepresentation ===
          REV_VAL_REPRESENTATION['CODE_EDITOR'] ||
          this.element['1240'].valRepresentation ==
            REV_VAL_REPRESENTATION['EXPRESSION_BUILDER'] ||
          this.element['1240'].valRepresentation ==
            REV_VAL_REPRESENTATION['CSS_EDITOR'] ||
          this.element['1240'].valRepresentation ==
            REV_VAL_REPRESENTATION['JSON_EDITOR'])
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

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  ngAfterViewInit() {
    setTimeout(() => {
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
    }, 1000);
  }
}
