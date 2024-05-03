import { KeyValue, KeyValuePipe } from '@angular/common';
import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  ViewChild,
} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  ValidationErrors,
} from '@angular/forms';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterItem,
} from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { isNotPresent } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ContainerComponent } from '../container/container.component';

@Component({
  selector: 'app-form-builder',
  templateUrl: './form-builder.component.html',
  styleUrls: ['./form-builder.component.scss'],
})
export class FormBuilderComponent implements OnInit {
  @Input() bgColor: string = 'transparent';
  @Input() isMagic: boolean = true;
  @Input() gridKey!: string;

  VAL_REPRESENTATION = VAL_REPRESENTATION;
  screenSize: number = 1400;
  selectedItem: any;
  @ViewChild(ContainerComponent) ContainerComponent!: ContainerComponent;

  gridsterOptions: any = {};
  print(item: any): void {
    console.log('item: ', item);
  }
  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {
    container: {
      key: 'container',
      label: 'Form Title',
      fValue: '',
      valueType: 5,
      canEdit: true,
      valRepresentation: 17,
      layout: {
        x: 0,
        y: 0,
        cols: 10,
        rows: 5,
        dragEnabled: true,
        resizeEnabled: true,

        // minItemCols: 60,
      },
    },
    // title: {
    //   key: 'title',
    //   label: 'Form Title',
    //   fValue: '',
    //   valueType: 5,
    //   canEdit: true,
    //   valRepresentation: 0,
    //   layout: {
    //     x: 0,
    //     y: 0,
    //     cols: 10,
    //     rows: 2,
    //     dragEnabled: true,
    //     resizeEnabled: true,

    //     // minItemCols: 60,
    //   },
    // },
    // input1: {
    //   key: 'input1',
    //   label: 'input1',
    //   fValue: 'input1',
    //   valueType: 5,
    //   canEdit: true,
    //   valRepresentation: 11,
    //   layout: {
    //     x: 0,
    //     y: 0,
    //     cols: 30,
    //     rows: 2,
    //     dragEnabled: true,
    //     resizeEnabled: true,

    //     // minItemCols: 60,
    //   },
    // },
    // input2: {
    //   key: 'input2',
    //   label: 'input2',
    //   fValue: 'input2',
    //   valueType: 5,
    //   canEdit: true,
    //   valRepresentation: 11,
    //   layout: {
    //     x: 3,
    //     y: 3,
    //     cols: 30,
    //     rows: 2,
    //     dragEnabled: true,
    //     resizeEnabled: true,

    //     // minItemCols: 60,
    //   },
    // },
    // inputogglet2: {
    //   key: 'toggle',
    //   label: 'toggle',
    //   fValue: true,
    //   valueType: 0,
    //   canEdit: true,
    //   valRepresentation: 15,
    //   layout: {
    //     x: 3,
    //     y: 3,
    //     cols: 30,
    //     rows: 2,
    //     dragEnabled: true,
    //     resizeEnabled: true,

    //     // minItemCols: 60,
    //   },
    // },

    // toggl2: {
    //   key: 'toggl2',
    //   label: 'toggl2',
    //   fValue: false,
    //   valueType: 0,
    //   canEdit: true,
    //   valRepresentation: 15,
    //   layout: {
    //     x: 3,
    //     y: 3,
    //     cols: 30,
    //     rows: 2,
    //     dragEnabled: true,
    //     resizeEnabled: true,

    //     // minItemCols: 60,
    //   },
    // },
    // checkbix: {
    //   key: 'checkbix',
    //   label: 'checkbix',
    //   fValue: false,
    //   valueType: 0,
    //   canEdit: true,
    //   valRepresentation: 6,
    //   layout: {
    //     x: 3,
    //     y: 3,
    //     cols: 30,
    //     rows: 2,
    //     dragEnabled: true,
    //     resizeEnabled: true,

    //     // minItemCols: 60,
    //   },
    // },
    btn: {
      key: 'btn',
      label: 'btn',
      fValue: 'btn',
      valueType: 5,
      canEdit: true,
      valRepresentation: 2,
      layout: {
        x: 5,
        y: 5,
        cols: 30,
        rows: 2,
        dragEnabled: true,
        resizeEnabled: true,

        // minItemCols: 60,
      },
    },
    // dropdown: {
    //   canEdit: true,
    //   valRepresentation: 16,
    //   key: 'dropdown',
    //   layout: {
    //     x: 5,
    //     y: 10,
    //     cols: 30,
    //     rows: 2,
    //     dragEnabled: true,
    //     resizeEnabled: true,

    //     // minItemCols: 60,
    //   },
    //   fValue: 'Key 1',
    //   data: [
    //     {
    //       label: 'Label 1',
    //       key: 'Key 1',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //     {
    //       label: 'Label 2',
    //       key: 'Key 2',
    //     },
    //   ],
    // },
  };

  setGridsterOptions() {
    this.gridsterOptions = {
      itemChangeCallback: (item: any, itemComponent: any) => {
        this.onResized();
        this.onLayoutChange(item, itemComponent);
      },
      emptyCellDropCallback: (item: any, itemComponent: any) => {
        this.onResized();

        this.onEmptyCell(item, itemComponent);
      },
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
        enabled: this.isMagic,
      },
      resizable: {
        enabled: this.isMagic,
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
    this.onResized();
  }
  getObjectKeys(obj: FieldInterface): FieldInterface[] {
    return Object.values(obj);
  }
  openDropDown = false;

  @Output() ctaEmitter: EventEmitter<FieldInterface> =
    new EventEmitter<FieldInterface>();
  fieldsFormArray!: FormArray<any>;

  constructor(
    private formBuilder: FormBuilder,
    private commonService: CommonService
  ) {}
  ngOnInit(): void {
    // const keyValue=new KeyValuePipe().transform(this.gridsterPolicy)
    // for (let item of ) {
    // }
    console.log('');
    this.calculate(window.innerWidth);
    // this.isMagic = this.commonService.getisMagic();
    this.setGridsterOptions();
    // this.commonService.getMagicListener().subscribe((element: any) => {
    //   //   this.toggleCustomizeWindow();
    //   this.isMagic = element.fValue;
    //   this.commonService.setisMagic(element.fValue);
    //   this.selectedItem = null;
    //   this.setGridsterOptions();
    //   console.log('asludfasbcxzc', this.isMagic);
    // });

    this.addControls();
  }
  originalOrder = (
    a: KeyValue<number, string>,
    b: KeyValue<number, string>
  ): number => {
    return 0;
  };

  addControls() {
    this.fieldsFormArray = this.formBuilder.array([]);

    for (const gridKey in this.gridsterPolicy) {
      const item: FieldInterface = this.gridsterPolicy[gridKey];
      console.log('ITEEEEEEEm ', item);
      const childs: any = item.childs;
      let childsLength: number = 0;
      if (item.childs) childsLength = Object.keys(childs)?.length;
      if (item.childs && childsLength > 0) {
        console.log('childs', item.childs);
        const tempFormGroup = this.addChildFormGroup(item);
        this.fieldsFormArray.push(tempFormGroup);
      } else {
        const tempFormGroup = this.addFormGroup(item);
        this.fieldsFormArray.push(tempFormGroup);
        console.log('jjjjjjjjjjjjikjkik', item, this.fieldsFormArray);
      }
    }
  }

  childArray: any;
  getChildsArray(
    key: any,
    parentIdx: number,
    childIndex: number,
    childKey: any
  ) {
    let childGroup = this.fieldsFormArray.controls[parentIdx].get(key);
    console.log(
      'inside getchildsarray....',
      this.fieldsFormArray.controls[parentIdx],
      parentIdx
    );

    this.childArray = childGroup;
    console.log(
      'Child group ',
      childGroup,
      this.childArray.controls[childIndex].controls[childKey],
      this.childArray.controls[childIndex].controls[childKey].hasError(
        'lengthError'
      ),
      '>>>',
      childKey
    );

    return childGroup;
  }

  onResized() {
    window.dispatchEvent(new Event('resize'));
    console.log('// this.adjustNameGap( itemComponent)');
  }

  onLayoutChange(item: any, itemComponent: any) {
    console.log(' layout change in div on  ', item, itemComponent);
  }

  onEmptyCell(item: any, itemComponent: any) {
    console.log(' layout empty in div on  ', item);

    let draggedItem = JSON.parse(item.dataTransfer.getData('application/json'));
    draggedItem['layout']['rows'] =
      draggedItem['layout']['rows'] || itemComponent.rows;
    draggedItem['layout']['cols'] =
      draggedItem['layout']['cols'] || itemComponent;
    draggedItem['layout']['x'] = itemComponent.x;
    draggedItem['layout']['y'] = itemComponent.y;
    draggedItem['action'] = 'create';
    draggedItem['policy'] = this.gridsterPolicy;
    draggedItem['gridKey'] = this.gridKey;
    draggedItem['canEdit'] = item.canEdit || true;
    draggedItem['valueType'] = 5;
    this.recursiveSetFkeys(draggedItem);
    // this.commonService.selectedElement(draggedItem);
    // this.gridsterPolicy.view.push(draggedItem);
    // this.commonService.setGridsterPolicy(this.gridsterPolicy)
    // this.gridsterPolicy.push(draggedItem);
    this.addControls();
    console.log('ajseufkcbds', draggedItem);
  }

  selectItem(item: any, event: any): void {
    // Toggle the selected state of the item

    event.stopPropagation();
    // this.isMagic = this.commonService.getisMagic();
    // // console.log('ITEMMMM', item, this.isMagic, this.gridsterPolicy);
    // if (this.isMagic && isNotPresent(item.notGrid)) {
    //   //   console.log('ITEMMMM', item, this.selectedItem);
    //   this.selectedItem = this.selectedItem === item ? null : item;
    //   console.log('asludfasbcxzc', item, this.isMagic, this.selectedItem);
    //   if (this.selectedItem != null) {
    //     this.selectedItem['action'] = 'open';
    //     this.commonService.selectedElement(this.selectedItem);
    //   } else {
    //     this.commonService.selectedElement(null);
    //   }
    // }
  }

  recursiveSetFkeys(element: any) {
    if (!isNotPresent(element.key)) {
      element['key'] =
        VAL_REPRESENTATION[element.valRepresentation] +
        Math.floor(1000 + Math.random() * 9000);
      element['fId'] =
        VAL_REPRESENTATION[element.valRepresentation] +
        Math.floor(1000 + Math.random() * 9000);
    }
    if (element.hasOwnProperty('childs')) {
      let childs = Object.keys(element.childs);
      childs.forEach((child: any) => {
        this.recursiveSetFkeys(child);
      });
    }
    // if (element.hasOwnProperty('data')) {
    //   let data = Object.keys(element.data);
    //   data.forEach((child: any) => {
    //     this.recursiveSetFkeys(element.data[child]);
    //   });
    // }
  }

  calculate(width: number) {
    // if (width >= TABLET_SCREEN) {
    //   this.screenSize = LAPTOP_SCREEN;
    // } else if (width > MOBILE_SCREEN) {
    //   this.screenSize = TABLET_SCREEN;
    // } else {
    //   this.screenSize = MOBILE_SCREEN;
    // }
  }

  addChildFormGroup(item: any) {
    let childControlGroup = this.formBuilder.group({
      [item.key]: this.formBuilder.array([]),
    });
    const innerField = childControlGroup.get(item.key) as FormArray;
    item.childs.forEach((child: any) => {
      switch (child.valueType) {
        case 0:
          innerField.push(
            this.formBuilder.group({
              // new FormGroup({
              [child.key]: new FormControl(
                { value: child.fValue, disabled: !child.canEdit },
                [this.booleanValidator]
              ),
            })
          );
          console.log('addformgroupp', child, innerField);
          break;
        case 3:
          innerField.push(
            this.formBuilder.group({
              // new FormGroup({
              [child.key]: new FormControl(
                { value: child.fValue, disabled: !child.canEdit },
                [this.integerValidator]
              ),
            })
          );
          console.log('addformgroupp', child, innerField);
          break;
        case 5:
          innerField.push(
            this.formBuilder.group({
              // new FormGroup({
              [child.key]: new FormControl(
                { value: child.fValue, disabled: !child.canEdit },
                [this.shortTextValidator]
              ),
            })
          );
          console.log('addformgroupp', child, innerField);
          break;
        case 6:
          innerField.push(
            this.formBuilder.group({
              // new FormGroup({
              [child.key]: new FormControl(
                { value: child.fValue, disabled: !child.canEdit },
                [this.longTextValidator]
              ),
            })
          );
          console.log('addformgroupp', child, innerField);
          break;
        default:
          innerField.push(
            this.formBuilder.group({
              // new FormGroup({
              [child.key]: new FormControl({
                value: child.fValue,
                disabled: !child.canEdit,
              }),
            })
          );
          console.log('addformgroupp', child, innerField);
          break;
      }

      // innerField.push(
      //   this.formBuilder.group({
      //   // new FormGroup({
      //     [child.key]: new FormControl(
      //       { value: child.fValue, disabled: !child.canEdit },
      //       [this.shortText]
      //     ),
      //   })
      // );
    });
    console.log('childControlGroup', childControlGroup);

    return childControlGroup;
  }

  addFormGroup(item: any) {
    let returnGroup: any;
    console.log('RETURN GROUP', item);
    switch (item.valueType) {
      case 0:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.booleanValidator]
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
      case 3:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.integerValidator]
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
      case 5:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.shortTextValidator]
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
      case 6:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
            { value: item.fValue, disabled: !item?.canEdit },
            [this.longTextValidator]
          ),
        });
        console.log('addformgroupp', item, returnGroup);
        break;
      default:
        returnGroup = this.formBuilder.group({
          [item.key]: new FormControl(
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

  getErrors(control: any, errorKey: string) {
    // console.log('error message:', control.controls[errorKey]?.errors?.customError);

    return control.controls[errorKey]?.errors?.customError;
  }

  changeItem(event: any, item: any, ip: any) {
    console.log('value changed>>>', item.fValue, ip.value);
  }

  dropDownToggle() {
    console.log('dropDown toggled');
    this.openDropDown = this.openDropDown ? false : true;
  }

  panelExpanded(item: any, event: any) {
    // this.layout2 = {...item.layout, rows: 20}
    // this.gridsterPolicy.forEach((obj: any) => {
    //   if (obj.key == item.key) {
    //     obj.layout = { ...obj.layout, rows: 20 };
    //     console.log('log gridsterpolicyyy', obj, this.gridsterPolicy);
    //   }
    // });
  }

  panelCollapsed(item: any, event: any) {
    // this.layout1 = {...item.layout, rows: 4}
    // this.gridsterPolicy.forEach((obj: any) => {
    //   if (obj.key == item.key) {
    //     obj.layout = { ...obj.layout, rows: 4 };
    //     console.log('log gridsterpolicyyy', obj, this.gridsterPolicy);
    //   }
    // });
  }

  callCta(event: any, item: any) {
    console.log('inside call cta from tabs');
  }

  ctaSet(event: any, item: any) {
    let newElement = { ...item };
    if (isNotPresent(item.fValue)) {
      newElement = {
        ...item,
        fValue: event?.value || event?.target?.value,
      };
    }
    this.ctaEmitter.emit(newElement);

    //if (element.hasOwnProperty('cta'))

    // this.commonService.setValue([
    //   {
    //     key: item.key,
    //     fValue: event.fValue || event?.target?.value || event?.value,
    //   },
    // ]);
  }

  onSubmit() {
    this.ContainerComponent.onSubmit();
    console.log('form submitted', this.fieldsFormArray.value);
    this.fieldsFormArray.markAllAsTouched();
  }
}
