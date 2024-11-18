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

  filteredOptions: any [] = [];
  searchQuery!: string;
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
    console.log('$dropdown oninitss');
    console.log('filtered options before',structuredClone(this.element.valueOptions))
    // search bar filtered search
    this.filteredOptions = structuredClone(this.element.valueOptions as any);
    this.filteredOptions.forEach(obj => obj.hidden = false);
    console.log('filtered options after',structuredClone(this.element.valueOptions))

    if (this.element._id == '00001645') {
      console.log(
        '$check ',
        this.element.name,
        structuredClone(this.element.valueOptions),
        this.element._id,
      );
    }
    this.activatedRoute.queryParams.subscribe((params: any) => {
      if (params['collection']) {
        this.selectedCollection = params['collection'];
      }
    });
    if (
      Array.isArray(this.element.fValue) ||
      this.element.fType == 6 ||
      this.element.fType == 8
    ) {
      console.log('Coming into else');

      this.idFvalue = structuredClone(this.element.fValue).map(
        (item: { _id: any }) => {
          return item._id;
        },
      );

      //assign empty if already undefined
      if (this.idFvalue == null || this.idFvalue == undefined) {
        this.idFvalue = [];
      }
    } else {
      this.idFvalue = structuredClone(this.element.fValue);
    }

    console.log('idFvalue in dropdown: ', this.idFvalue, this.element.key);

    if (this.element.fType == 7) {
      this.element.valueOptions = this.element.valueOptions?.map(
        (valueOption: any) => {
          return { _id: valueOption.key, ...valueOption };
        },
      );
    }

    if (this.element.fType == 6 || this.element.fType == 8) {
      this.element.valueOptions = structuredClone(this.element.fValue) || [];

      this.element['isMultiSelect'] = true;
    } else {
      this.element['isMultiSelect'] = false;
    }
    if (
      this.element.fType != 9 &&
      this.element.fType != 6 &&
      this.element.fType != 8 &&
      this.element.fType != 7
    ) {
      this.isDropdownLoaded = true;
    }
    console.log(
      'MULTISELECT OF DROPDOWN: ',
      this.element['isMultiSelect'],
      this.element,
    );
    if (this.element.fType != 6 && this.element.fType != 8) {
      this.placeHolder = VALUE_TYPE_ENUM[this.element.fValue];
      if (this.element.key == 'parameters')
        console.log('$settingDropdown !=68');
      // this.getModel = this.element.fValue;
      this.dropdownValue = this.element.fValue;
    }
    if (
      this.element.fType == 6 ||
      this.element.fType == 7 ||
      this.element.fType == 8
    ) {
      console.log(
        '$check ',
        this.element.name,
        structuredClone(this.element.valueOptions),
        this.element._id,
      );

      console.log(
        'dropdown vlue set ',
        this.element.name,
        this.element.fValue,
        typeof this.element.fValue,
        this.element.valueOptions,
      );

      if (Array.isArray(this.element.fValue)) {
        this.placeHolder = this.element.placeHolder + '';

        console.log('DORPDMWON getModel', this.element.name);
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
        this.element.name,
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
          this.element.name,
          this.dropdownValue,
        );

        // this.dropdownValue.push('sarvesh');
      }
      console.log(
        'getmodel in dropdown component: ',
        this.dropdownValue,
        this.element.name,
        this.element.valueOptions,
      );
    }
    console.log('AFTERINIT $DROPDOWN VALUE$ ', this.element.name, this.element);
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
      (element.fType == 6 ||
        element.fType == 3 ||
        element.fType == 8 ||
        element.fType == 7 ||
        element.fType == 9)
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
          if (result.result.data && result?.result?.data?.listTable != null) {
            result.result.data.listTable = result?.result?.data?.listTable.map(
              (item: { _id: any; [key: string]: any }) => {
                if (item._id) {
                  // Find the key that is not `_id`
                  const otherKey = Object.keys(item).find(
                    (key) => key !== '_id',
                  );
                  const labelValue = otherKey ? item[otherKey] : 'name';

                  return {
                    key: item._id,
                    _id: item._id,
                    label: labelValue, // Use the dynamically found key's value as `label`
                  };
                } else {
                  // If `_id` is missing, return item as-is or handle it differently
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
            this.element.name,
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
        this.element.fType,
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
    if (
      (this.element.fType == 6 || this.element.fType == 8) &&
      this.idFvalue == undefined
    ) {
      this.idFvalue = [];
    }
    // console.log(
    //   'callDropdownCta fvalue for dropdown',
    //   structuredClone(this.element.fValue),
    //   event.value,
    //   this.idFvalue,
    //   'getmodel '
    // );
    this.idFvalue = event.value;
    if (Array.isArray(this.idFvalue)) {
      console.log('this.getObjectById(key) ', this.idFvalue);
      this.idFvalue = this.idFvalue.map((key: any) => {
        const value: any = this.getObjectById(key);
        console.log(
          'this.getObjectById(key) ',
          this.keyToMap,
          value['label '],
          this.getObjectById(key),
        );
        return value[this.keyToMap];
      });
    }

    this.element.fValue = event.value;
    this.dropdownValue = this.element.fValue;
    // console.log('element fvalue of in dropdown', this.element.fValue, this.idFvalue);
    this.onChange(this.idFvalue);

    //!THIS IS WORKING WITHOUT SELECT EMITTER
    // this.selectEmitter.emit({ value: this.element.fValue });
  }
  getObjectById(id: string) {
    console.log('gettingObjectById ', this.keyToMap);
    console.log(
      '$dropdown themeeee',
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
    if (input != null && Array.isArray(input)) {
      if (!this.isDropdownLoaded) this.element.valueOptions = [...input];
      this.dropdownValue = input.map((i) => i[this.keyToMap]);
    } else if (input != null && typeof input === 'object') {
      if (!this.isDropdownLoaded)
        this.element.valueOptions = [{ ...input, _id: input.key }];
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
    console.log('Setvalue in dropdown', value);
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

    filterOptions(event: MouseEvent) : any {
      const query = this.searchQuery.toLowerCase();
    
      // Ensure that valueOptions exists before trying to filter
      if (this.element.valueOptions && this.searchQuery !='') {
        // Filter options based on the search query
        this.filteredOptions = this.element.valueOptions.map((option: any) => {
          const matches = option.label.toLowerCase().includes(query);
          
          // Set the 'hidden' property to true for non-matching options
          return {
            ...option, 
            hidden: !matches
          };
        });
      }
      else if(this.searchQuery == ''){
        this.filteredOptions = this.filteredOptions.map((option:any) => {
          return {
          ...option, 
            hidden: false
          };
        } )
      }
    }


    inputClicked(event:MouseEvent) {
      console.log('inputClicked')
      event.preventDefault();
      event.stopPropagation();
    }


    onClose(){
      this.searchQuery =''
      //clearing filters on options
      this.filteredOptions = this.filteredOptions.map((option:any) => {
        return {
        ...option, 
          hidden: false
        };
      } )
    }
}
