import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatSelect, MatSelectChange } from '@angular/material/select';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  VALUE_TYPE_ENUM,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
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
export class DropdownComponent implements OnInit, ControlValueAccessor {
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
  ) {}
  @Input() element: FieldInterface = {};
  @Input() magicModeEnabled!: boolean;
  @Input() isLoading: boolean = false;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  @Input() isIcon: boolean = false;
  @Input() resourceId: string = '';
  isError: boolean = false;
  placeHolder!: string;
  isDropdownLoaded: boolean = false;
  selectedIds: string[] = [];
  getModel: any;
  ids: any;
  idFvalue: any;

  @ViewChild('dropdown') dropdown!: MatSelect;
  ngOnInit(): void {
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

    console.log('idFvalue in dropdown: ', this.idFvalue), this.element.key;

    if (this.element.type == 6 || this.element.type == 8) {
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
      this.getModel = this.element.fValue;
    }
    if (this.element.type == 6 || this.element.type == 8) {
      if (Array.isArray(this.element.fValue)) {
        this.placeHolder = this.element.fValue
          .map((item: { name: any }) => item.name)
          .join(', ');
      } else if (typeof this.placeHolder == 'string') {
        this.placeHolder = this.element.placeHolder + '';
      }
      console.log('placeHolder in dropdown component: ', this.placeHolder);
      if (Array.isArray(this.element.fValue)) {
        this.getModel = this.element.fValue.map(
          (item: { _id: any }) => item._id,
        );
      } else if (typeof this.element.fValue == 'string') {
        this.getModel = this.element.fValue;
      }
      console.log('getmodel in dropdown component: ', this.getModel);
    }
  }
  callAPI(element: FieldInterface) {
    console.log(
      'CALLING API ',
      this.element,
      this.isError,
      this.isDropdownLoaded,
    );
    if (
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
        element.relation?.projectionKey,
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
      this.backendService.readv4(apiInput).subscribe(
        (result: any) => {
          console.log('result from dropdown API', result.result.data.listTable);
          result.result.data.listTable = result.result.data.listTable.map(
            (item: { _id: any; name: any; key: any; label: any }) => {
              if (item._id && item.name) {
                return { key: item._id, label: item.name };
              } else if (item.key && item.label) {
                return item;
              } else {
                return item;
              }
            },
          );
          element.valueOptions = result.result.data.listTable;

          this.ids = result.result.data.listTable.map((item: { key: any }) => {
            return item.key;
          });
          console.log(
            'valueOptions from dropdown API',
            result.result.data.listTable,
            this.ids,
          );
          this.isDropdownLoaded = true;
        },
        (err) => {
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
      this.getModel,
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
        return this.getObjectById(key)?.key;
      });
    }
    this.element.fValue = this.idFvalue;
    this.onChange(this.idFvalue);
  }
  getObjectById(id: string) {
    console.log(
      '$dropdown ',
      this.element.valueOptions?.find(
        (option: { key: string }) => option.key === id,
      ),
    );

    return this.element.valueOptions?.find(
      (option: { key: string }) => option.key === id,
    );
  }
  writeValue(input: any) {
    console.log('Write value in form ', input);
    this.element.fValue = input;
    this.getModel = input;
    // console.log("$dropdownd writeValue fvalue", this.element.fValue, input);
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
