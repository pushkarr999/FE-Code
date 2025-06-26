import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ControlValueAccessor } from '@angular/forms';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-label-button',
  templateUrl: './label-button.component.html',
  styleUrls: ['./label-button.component.scss'],
})
export class LabelButtonComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() viewMapId!: any;
  @Input() selectedElement!: FieldInterface;
  @Input() inMagicModal: boolean = false;
  @Output() dataEmitted: EventEmitter<any> = new EventEmitter<any>();
  newDataSubscription!: Subscription;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  valOptions: any[] = [];
  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};
  constructor(
    private dialog: MatDialog,
    private commonService: CommonService,
  ) {}

  ngOnInit(): void {
    // this.element=structuredClone(this.element)
    this.valOptions = structuredClone(this.element.fValue || []);
    // this.valOptions = [
    //   // { label: 'test11', key: 'test11' },
    //   // { label: 'test12', key: 'test12' },
    //   // { label: 'test13', key: 'test13' },
    //   // { label: 'test14', key: 'test14' },
    // ];

    this.buttonElement = {
      1240:{

        // disabled: !this.element.edit?.isEditable,
        name: this.element.value ? this.element.value[0] : 'Edit',
        key: 'edit',
        edit: { isEditable: this.element.edit?.isEditable },
        theme: {
          stroke: 'none !important',
          color: '#326ee9',
          fill: '#326ee9 ',
          disabledFill: '#86A5E5',
          '--disabled-color': '',
          '--button-hover-color': '#F8F9FA',
          '--button-click-color': '#E9ECEF',
          '--button-disabled-color': '#DEE2E6',
          'font-family': 'poppins',
          'font-weight': '500',
          width: '32px !important',
          'justify-content': 'space-around !important',
        },
        // '1240': {
           isVisible: true ,
           fIcon: this.element['1240'].fIcon + '',
          // },
        valRepresentation: 2,
      },
      edit:{
        isEditable: this.element.edit?.isEditable 
      }
    };
  }
  ngOnChanges(changes: SimpleChanges) {
    // console.log();
    this.valOptions = structuredClone(this.element.fValue || []);
  }
  ngOnDestroy(): void {
    if (this.newDataSubscription) {
      this.newDataSubscription.unsubscribe();
    }
  }

  openValOptions(valOptions: any, placeHolder: string) {
    let action = 'edit';

    let valueType = this.commonService.getLabelButtonValueType();

    this.dialog.open(ValOptionsComponent, {
      height: '41.3rem',
      width: '20rem',
      data: {
        action,
        valOptions,
        placeHolder,
        viewmapId: this.viewMapId,
        apiData: {
          _id: this.selectedElement._id,
          fieldKey: this.selectedElement.key,
          collectionKey: this.selectedElement.dbConfig?.source,
        },
        valueType: valueType,
        title: this.selectedElement?.name,
        inMagicModal: this.inMagicModal,
      },
    });
  }
  onClickAction() {
    // if (this.selectedElement.fType == 4) {
    this.newDataSubscription = this.commonService
      .getCodeUpdate()
      .subscribe((newCode: any) => {
        if (newCode != undefined) {
          //formatting

          const updatedArray = newCode.map((item: { label: any; key: any }) => {
            return {
              label: item.label,
              key: item.key,
            };
          });
          // this.selectedElement.valueOptions = updatedArray;
          this.element.fValue = updatedArray;
          this.valOptions = updatedArray;

          this.dataEmitted.emit({
            value: this.element.fValue,
          });
          this.onChange(this.element.fValue);
          this.newDataSubscription && this.newDataSubscription.unsubscribe();
        }
      });
    this.openValOptions(this.valOptions, this.element.placeHolder + '');
    this.onChange(this.element.fValue);
  }
  buttonElement: any = {
    name: '',
    key: 'edit',
    edit: { isEditable: true },
    theme: {
      stroke: 'none !important',
      color: '#326ee9',
      fill: '#326ee9 ',
      disabledFill: '#86A5E5',
      '--disabled-color': '',
      '--button-hover-color': '#F8F9FA',
      '--button-click-color': '#E9ECEF',
      '--button-disabled-color': '#DEE2E6',
      'font-family': 'poppins',
      'font-weight': '500',
      width: '70px !important',
      'justify-content': 'space-around !important',
    },
    '1240': { isVisible: true },
    fIcon: '',
    valRepresentation: 2,
    // label: 'edit',
    // key: 'edit',
    // theme: {
    //   stroke: 'none !important',
    //   color: '#326ee9',
    //   fill: '#326ee9 ',
    //   '--button-hover-color': '#F8F9FA',
    //   '--button-click-color': '#E9ECEF',
    //   '--button-disabled-color': '#000000',
    //   'font-family': 'poppins',
    //   'font-weight': '500',
    //   width: '70px !important',
    //   'justify-content': 'space-around !important',
    // },
    // fIcon: this.element['1240'].fIcon + '',
    // valRepresentation: 2,
  };
  writeValue(input: any) {
    this.element.fValue = input;
  }

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {
    this.onTouched = onTouched;
  }
}

// }s
