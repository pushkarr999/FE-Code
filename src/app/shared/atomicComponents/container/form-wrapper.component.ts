import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  AbstractControl,
  ControlValueAccessor,
  FormArray,
  FormBuilder,
  FormControl,
  NG_VALUE_ACCESSOR,
  ValidationErrors,
} from '@angular/forms';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-form-wrapper',
  templateUrl: './form-wrapper.component.html',
  styleUrls: ['./form-wrapper.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: FormWrapperComponent,
    },
  ],
})
export class FormWrapperComponent
  implements OnInit, ControlValueAccessor, OnChanges, AfterViewInit
{
  @ViewChild('FormWrapperComponent', { static: true })
  FormWrapperComponent!: ElementRef;
  gridsterOptions: GridsterConfig = {}; // Options required for gridster
  @Input() bgColor: string = 'white'; // states the background color to be set for gridster element
  @Input() element!: FieldInterface; // FormWrapper containing childs form elements
  fieldsFormArray!: FormArray<FormControl>;

  VAL_REPRESENTATION = VAL_REPRESENTATION;

  constructor(private formBuilder: FormBuilder) {}
  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {
    title: {
      key: 'title',
      label: 'Form Title',
      fValue: '',
      valueType: 5,
      canEdit: true,
      valRepresentation: 0,
      layout: {
        x: 0,
        y: 0,
        cols: 10,
        rows: 2,
        dragEnabled: true,
        resizeEnabled: true,

        // minItemCols: 60,
      },
    },
    input1: {
      key: 'input1',
      label: 'input1',
      fValue: 'input1',
      valueType: 5,
      canEdit: true,
      valRepresentation: 11,
      layout: {
        x: 0,
        y: 0,
        cols: 30,
        rows: 2,
        dragEnabled: true,
        resizeEnabled: true,

        // minItemCols: 60,
      },
    },
  };
  setGridsterOptions() {
    this.gridsterOptions = {
      itemChangeCallback: () => {},
      emptyCellDropCallback: () => {},
      gridType: GridType.VerticalFixed,
      compactType: CompactType.None,
      margin: 0,
      outerMargin: true,
      outerMarginTop: null,
      outerMarginRight: null,
      outerMarginBottom: null,
      outerMarginLeft: null,
      useTransformPositioning: true,
      mobileBreakpoint: 200,
      minCols: 30,
      maxCols: 30,
      minRows: 1,
      maxRows: 100,
      maxItemCols: 60,
      minItemCols: 1,
      maxItemRows: 100,
      minItemRows: 1,
      maxItemArea: 50000,
      minItemArea: 1,
      defaultItemCols: 1,
      defaultItemRows: 1,
      fixedRowHeight: 16,
      keepFixedHeightInMobile: false,
      keepFixedWidthInMobile: false,
      scrollSensitivity: 10,
      scrollSpeed: 20,
      enableEmptyCellClick: false,
      enableEmptyCellContextMenu: true,
      enableEmptyCellDrop: true,
      enableEmptyCellDrag: false,
      emptyCellDragMaxCols: 50,
      emptyCellDragMaxRows: 50,
      ignoreMarginInRow: false,
      draggable: {
        enabled: false,
      },
      resizable: {
        enabled: false,
      },
      swap: true,
      pushItems: true,
      disablePushOnDrag: false,
      disablePushOnResize: false,
      pushDirections: { north: true, east: true, south: true, west: true },
      pushResizeItems: false,
      displayGrid: DisplayGrid.Always,
      disableWindowResize: false,
      disableWarnings: false,
      scrollToNewItems: false,
    };
  }
  ngOnInit(): void {
    this.gridsterPolicy = this.element['1240'].childs || {};
    this.setGridsterOptions();
    this.addControls();
    this.onChange(this.fieldsFormArray.value);

    console.log('FormWrapper INIT ', this.element, this.gridsterPolicy);

    this.fieldsFormArray.valueChanges.subscribe((data) => {
      console.log('DAAATA ');
      this.onChange(this.fieldsFormArray.value);
    });
  }
  ngAfterViewInit(): void {
    // setTimeout(() => {
    //   console.log(
    //     'FormWrapperComponent ',
    //     this.FormWrapperComponent.nativeElement.offsetHeight
    //   );
    // }, 20);
  }
  inputChanges(event: any) {
    this.onChange(event.target.value);
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log('FormWrapper VLAUE ', this.element.childs);
    this.gridsterPolicy = this.element.childs || {};
    this.setGridsterOptions();
    this.addControls();
    this.onChange(this.fieldsFormArray.value);
  }
  getObjectValues(obj: FieldInterface): FieldInterface[] {
    return Object.values(obj);
  }

  addControls() {
    this.fieldsFormArray = this.formBuilder.array([]);

    for (const gridKey in this.gridsterPolicy) {
      const item: FieldInterface = this.gridsterPolicy[gridKey];
      console.log('ITEEEEEEEm ', item);

      const tempFormGroup = this.addFormGroup(item);
      this.fieldsFormArray.push(tempFormGroup);
      console.log('jjjjjjjjjjjjikjkik', item, this.fieldsFormArray);
    }
  }
  addFormGroup(item: FieldInterface) {
    let returnGroup: any;
    console.log('RETURN GROUP', item);
    item = item['1240'];
    switch (item.valueType) {
      case 0:
        returnGroup = this.formBuilder.group({
          [item.key || '']: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.booleanValidator]
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
      case 3:
        returnGroup = this.formBuilder.group({
          [item.key || '']: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.integerValidator]
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
      case 5:
        returnGroup = this.formBuilder.group({
          [item.key || '']: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.shortTextValidator]
          ),
        });

        console.log('addformgroupp', item, returnGroup);
        break;
      case 6:
        returnGroup = this.formBuilder.group({
          [item.key || '']: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.longTextValidator]
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
      default:
        returnGroup = this.formBuilder.group({
          [item.key || '']: new FormControl(
            {
              value: item.fValue,
              disabled: !item?.canEdit,
            },
            []
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
    }
    console.log('RETURN GROUP', returnGroup);
    return returnGroup;
  }

  shortText(control: AbstractControl): ValidationErrors | null {
    let valid;
    if (
      control.value &&
      control.value.length <= 3 &&
      control.value.length >= 1
    ) {
      valid = true;
    }
    return valid ? null : { customError: 'min 1 and max 3' };
  }

  shortTextValidator(control: AbstractControl): ValidationErrors | null {
    let valid;
    if (
      control.value &&
      control.value.length <= 25 &&
      control.value.length >= 3
    ) {
      valid = true;
    }
    return valid ? null : { customError: 'minimum 3 max 25' };
  }

  booleanValidator(control: AbstractControl): ValidationErrors | null {
    console.log('validator boolean', control);
    const valid = typeof control.value === 'boolean';
    return valid ? null : { customError: 'Must be either true or false' };
  }
  integerValidator(control: AbstractControl): ValidationErrors | null {
    const numberRegex = /^[0-9]+$/;
    const valid = numberRegex.test(control.value);
    return valid ? null : { customError: 'Should be an integer value' };
  }
  longTextValidator(control: AbstractControl): ValidationErrors | null {
    let valid;
    if (
      control.value &&
      control.value.length >= 2 &&
      control.value.length <= 250
    ) {
      valid = true;
    }
    return valid ? null : { customError: 'minimum 2 max 250' };
  }

  writeValue(input: any) {
    console.log('WRITE VALUE', input);

    this.element.fValue = input;
  }

  onChange = (input: any) => {
    console.log('FormWrapper VLAUE WRITE VALUE', input);
    this.writeValue(input);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}
  onSubmit() {
    console.log('form submitted', this.fieldsFormArray.value);
    this.fieldsFormArray.markAllAsTouched();
    this.onChange(this.fieldsFormArray.value);
  }
}
