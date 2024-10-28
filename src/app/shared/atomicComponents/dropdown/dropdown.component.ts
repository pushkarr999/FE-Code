import {
  Component,
  Input,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatSelect, MatSelectChange } from '@angular/material/select';
import { ActivatedRoute } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  VALUE_TYPE_ENUM,
  VISIBILITY_ENUM,
  KEYS_WITH_BINDING_ON_KEY,
} from 'src/app/utilities/constants/constants';
import IValueOptions from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrls: ['./dropdown.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: DropdownComponent,
    },
  ],
})
export class DropdownComponent
  implements OnInit, OnChanges, ControlValueAccessor
{
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    private activatedRoute: ActivatedRoute,
  ) {}
  @Input() element: FieldInterface = {};
  @Input() magicModeEnabled!: boolean;
  @Input() isLoading: boolean = false;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  @Input() isIcon: boolean = false;
  @Input() resourceId: string = '';
  @Output() selectEmitter: EventEmitter<any> = new EventEmitter();
  keyToMap: keyof IValueOptions = 'key';
  isError: boolean = false;
  placeHolder!: string;
  isDropdownLoaded: boolean = false;
  selectedIds: string[] = [];
  // getModel: any = ['brand1'];
  dropdownValue: any = [];
  ids: any;
  idFvalue: any;
  selectedCollection!: string;

  @ViewChild('dropdown') dropdown!: MatSelect;
  ngOnInit(): void {
    if (this.element._id == '00001645') {
      console.log(
        '$check ',
        this.element.label,
        structuredClone(this.element.valueOptions),
        this.element._id,
      );
    }
    this.activatedRoute.queryParams.subscribe((params: any) => {
      if (params['collection']) {
        this.selectedCollection = params['collection'];
      }
    });
    console.log(
      'DROPDOWN INIT ',
      this.element,
      structuredClone(this.element.fValue),
    );
    if (Array.isArray(this.element.fValue)) {
      this.idFvalue = structuredClone(this.element.fValue).map(
        (item: { _id: any }) => {
          return item._id;
        },
      );
    } else {
      this.idFvalue = structuredClone(this.element.fValue);
    }

    console.log('idFvalue in dropdown: ', this.idFvalue, this.element.key);

    if (this.element.type == 7) {
      this.element.valueOptions = this.element.valueOptions?.map(
        (valueOption: any) => {
          return { _id: valueOption.key, ...valueOption };
        },
      );
    }

    if (this.element.type == 6 || this.element.type == 8) {
      this.element.valueOptions = structuredClone(this.element.fValue) || [];

      this.element['isMultiSelect'] = true;
    } else {
      this.element['isMultiSelect'] = false;
    }
    if (
      this.element.type != 9 &&
      this.element.type != 6 &&
      this.element.type != 8 &&
      this.element.type != 7
    ) {
      this.isDropdownLoaded = true;
    }
    console.log(
      'MULTISELECT OF DROPDOWN: ',
      this.element['isMultiSelect'],
      this.element,
    );
    if (this.element.type != 6 && this.element.type != 8) {
      this.placeHolder = VALUE_TYPE_ENUM[this.element.fValue];
      if (this.element.key == 'parameters')
        console.log('$settingDropdown !=68');
      // this.getModel = this.element.fValue;
      this.dropdownValue = this.element.fValue;
    }
    if (
      this.element.type == 6 ||
      this.element.type == 7 ||
      this.element.type == 8
    ) {
      console.log(
        '$check ',
        this.element.label,
        structuredClone(this.element.valueOptions),
        this.element._id,
      );

      console.log(
        'dropdown vlue set ',
        this.element.label,
        this.element.fValue,
        typeof this.element.fValue,
        this.element.valueOptions,
      );

      if (Array.isArray(this.element.fValue)) {
        this.placeHolder = this.element.placeHolder + '';

        console.log('DORPDMWON getModel', this.element.label);
      } else if (typeof this.placeHolder == 'string') {
        this.placeHolder = this.element.placeHolder + '';
      }
      console.log('placeHolder in dropdown component: ', this.placeHolder);
      this.keyToMap = '_id';
      const keyArray: any = KEYS_WITH_BINDING_ON_KEY;

      if (
        keyArray[this.selectedCollection] &&
        keyArray[this.selectedCollection].includes(this.element.key)
      ) {
        console.log('element for key is mapped ', this.element);
        this.keyToMap = 'key';
      }
      console.log(
        'element for key is mapped ',
        this.element.label,
        this.keyToMap,
      );

      if (Array.isArray(this.element.fValue)) {
        if (this.element.key == 'parameters')
          console.log('$settingDropdown =8 and array');

        this.dropdownValue = this.element.fValue.map(
          (item: any) => item[this.keyToMap],
        );
        console.log(
          'dropdown valueSetting ',
          this.element.label,
          this.dropdownValue,
        );

        // this.dropdownValue.push('sarvesh');
      }
      console.log(
        'getmodel in dropdown component: ',
        this.dropdownValue,
        this.element.label,
        this.element.valueOptions,
      );
    }
    console.log(
      'AFTERINIT $DROPDOWN VALUE$ ',
      this.element.label,
      this.element,
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('On changes in dropdown ', changes, this.dropdownValue);
    if (changes['element']) {
      if (this.element.key == 'parameters')
        console.log('$settingDropdown ngonchanges');

      this.dropdownValue = this.element.fValue;
    }
  }

  callAPI(element: FieldInterface) {
    // return;
    // this.isDropdownLoaded = true;
    // return

    if (
      // false &&
      (this.isError || !this.isDropdownLoaded) &&
      (element.type == 6 ||
        element.type == 3 ||
        element.type == 8 ||
        element.type == 7 ||
        element.type == 9)
    ) {
      this.isDropdownLoaded = false;
      console.log(
        'element in dropdown callAPI',

        element,
        this.keyToMap,
      );

      const userCredentials = this.commonService.getUserCredentials();

      const apiInput: any = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        fields: {},
        collection: element.relation?.source,
        showHidden: false,
      };

      apiInput.fields['listTable'] = {};
      if (element.relation?.projectionKey) {
        apiInput.fields['listTable'][element.relation.projectionKey] = 1;
      }

      if (element.relation?.expr) {
        if (element.dbConfig?.source) {
          apiInput.fields['listTable']['query'] = element.relation.expr.replace(
            '${dbConfig.source}',
            `'${element.dbConfig.source}'`,
          );
        } else {
          apiInput.fields['listTable']['query'] = element.relation.expr;
        }
      }

      if (element.relation?.queryKey) {
        apiInput.fields['listTable'][element.relation.queryKey] = 1;
      }
      this.isError = false;
      this.isLoading = true;
      this.backendService.readv4(apiInput).subscribe(
        (result: any) => {
          console.log(
            'result from dropdown API',
            result.result.data,
            this.keyToMap,
          );
          if (result.result.data) {
            result.result.data.listTable = result.result.data.listTable.map(
              (item: { _id: any; name: any; key: any; label: any }) => {
                if (item._id && item.name) {
                  return { key: item._id, label: item.name, _id: item._id };
                } else if (item.key && item.label) {
                  return item;
                } else {
                  return item;
                }
              },
            );
            element.valueOptions = result.result.data.listTable;

            this.ids = result.result.data.listTable.map((item: any) => {
              return item[this.keyToMap];
            });
          } else {
            element.valueOptions = [];
            this.isLoading = false;
            this.isDropdownLoaded = true;
            this.isError = true;
          }
          console.log(
            'valueOptions from dropdown API',
            result.result.data.listTable,
            this.ids,
          );
          console.log(
            'afterAPI $DROPDOWN VALUE$ ',
            this.element.label,
            this.element,
          );

          this.isLoading = false;

          this.isDropdownLoaded = true;
        },
        (err) => {
          this.isLoading = false;

          this.isDropdownLoaded = true;
          this.isError = true;
          this.element.valueOptions = [];
        },
      );
    } else {
      // this.element.valueOptions = this.sortValueOptions(
      //   this.element.valueOptions,
      //   this.element.fValue
      // );
      console.log(
        'element.valueOptions ',
        this.element.type,
        this.element.valueOptions,
      );
    }
  }
  sortValueOptions(valueOptions: any, fValue: string[]): any {
    valueOptions = structuredClone(valueOptions);
    return valueOptions.slice().sort((a: any, b: any) => {
      const indexA = fValue.indexOf(a.key);
      const indexB = fValue.indexOf(b.key);

      // If both are in fvalue, maintain their relative order in fvalue
      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }

      // If only a is in fvalue, it comes first
      if (indexA !== -1) {
        return -1;
      }

      // If only b is in fvalue, it comes first
      if (indexB !== -1) {
        return 1;
      }

      // Otherwise, maintain original order
      return 0;
    });
  }
  callDropDownCta(event: MatSelectChange, dropdown: FieldInterface) {
    console.log(
      'callDropdownCta fvalue for dropdown',
      this.element,
      event.value,
      'getmodel ',
      this.ids,
    );
    this.idFvalue = event.value;
    console.log(
      '$dropdownd after getobjectbyid',
      structuredClone(this.idFvalue),
      this.element.fValue,
    );
    if (Array.isArray(this.idFvalue)) {
      this.idFvalue = this.idFvalue.map((key: any) => {
        console.log('this.getObjectById(key) ', this.getObjectById(key));
        const value: any = this.getObjectById(key);
        return value[this.keyToMap];
      });
    }
    this.element.fValue = this.idFvalue;
    this.dropdownValue = this.element.fValue;
    console.log('element fvalue ', this.element.fValue);
    this.onChange(this.idFvalue);
    this.selectEmitter.emit({ value: this.element.fValue });
  }
  getObjectById(id: string) {
    console.log('gettingObjectById ', this.keyToMap);
    console.log(
      '$dropdown ',
      this.element.valueOptions?.find(
        (option: IValueOptions) => option[this.keyToMap] === id,
      ),
    );

    return this.element.valueOptions?.find(
      (option: IValueOptions) => option[this.keyToMap] === id,
    );
  }
  writeValue(input: any) {
    this.element.fValue = input;
    console.log('$settingDropdown writeValue ', input);
    if (Array.isArray(input)) {
      // this.element = {...this.element, valueOptions: this.element.valueOptions?.map((vOp) => )}
      this.dropdownValue = input.map((i) => i['_id']);
    } else if (
      typeof input === 'object' &&
      input?.key &&
      input.key !== undefined &&
      input.key !== null
    ) {
      // this.element = { ...this.element, valueOptions:  };
      this.dropdownValue = input.key;
    } else {
      this.dropdownValue = input;
    }
    console.log(
      '$dropdownd writeValue fvalue',
      this.dropdownValue,
      ' element ',
      this.element,
    );
  }

  onChange = (input: any) => {
    console.log('$dropdownd VALUE onchange', input);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {}

  trackByKey(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.key;
  }
  setValue(value: any) {
    this.element.fValue = value;
    if (this.element.cta) {
      this.element['resourceId'] = this.resourceId;
      this.commonService.callCta(this.element);
    }
  }
  giveValueOptionsLabel(value: string) {
    let label: any = '';
    if (this.element.valueOptions) {
      this.element.valueOptions?.forEach((option: FieldInterface) => {
        if (option.key == value) {
          label = option.label;
        }
      });
      return label;
    }
  }
}
