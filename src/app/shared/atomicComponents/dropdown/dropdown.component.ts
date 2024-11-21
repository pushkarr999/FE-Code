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
  REV_VALUETYPE_ENUM,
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
  keyToMap: keyof IValueOptions = '_id';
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

    // search bar filtered search
    this.filteredOptions = structuredClone(this.element.valueOptions as any);
    this.filteredOptions.forEach(obj => obj.hidden = false);

    //change selected collection
    this.activatedRoute.queryParams.subscribe((params: any) => {
      if (params['collection']) {
        this.selectedCollection = params['collection'];
      }
    });
    
    if(this.element.fType == 4 || this.element.fType == 16 || this.element.fType == 0){
      this.keyToMap = 'key'
    }
    //set to empty if it is null
    if(this.element.fValue == null){
      if(this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_STRING"]
      || this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_INTEGER"] || 
      this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_FLOAT"]){
        this.element.fValue = []
      }
    }

    if (
      (Array.isArray(this.element.fValue)) ||
      this.element.fType == 6 ||
      this.element.fType == 8 || this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_STRING"]
      || this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_INTEGER"] || 
      this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_FLOAT"]
    ) {
      console.log('Coming into else');

      //stores the fValue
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


    //insert _id in valueOptions
    if (this.element.fType == 7) {
      this.element.valueOptions = this.element.valueOptions?.map(
        (valueOption: any) => {
          return { _id: valueOption.key, ...valueOption };
        },
      );
    }
  
    //if for types m2o,m2m,o2m
    if (
      this.element.fType == 6 ||
      this.element.fType == 7 ||
      this.element.fType == 8
    ) {
      this.placeHolder = this.element.placeHolder + '';

      //tells if we have to map valueOptions with key or _id
      this.keyToMap = '_id';
      const keyArray: any = KEYS_WITH_BINDING_ON_KEY;

      //for keys like dbConfig.source map with key
      if (
        keyArray[this.selectedCollection] &&
        keyArray[this.selectedCollection].includes(this.element.key)
      ) {
        this.keyToMap = 'key';
      }
    }

    //multi-select for type o2m,m2m and multi-select
    if (this.element.fType == 6 || this.element.fType == 8 || this.element.fType == 16) {
      this.element['isMultiSelect'] = true;
    } else {
      this.element['isMultiSelect'] = false;
    }

    //these types do not fetch dropdown valueOptions from read API so they are already loaded
    if (
      this.element.fType != 9 &&
      this.element.fType != 6 &&
      this.element.fType != 8 &&
      this.element.fType != 7 
    ) {      
      this.isDropdownLoaded = true;
    }

    if (this.element.fType != 6 && this.element.fType != 8) {
      //change the keys of type number to string so that dropdown can work      
      if(typeof this.element.fValue == 'number'){
        this.dropdownValue = this.element.fValue + ''
      }
      else{
        this.dropdownValue = this.element.fValue;
      } 
    }
    else if(this.element.fType == 8){
      if (
        this.idFvalue == undefined
      ) {
        this.idFvalue = [];
      }

      //handles condition and inserts correct value in idFvalue array
      if (Array.isArray(this.idFvalue)) {
        this.idFvalue = this.element.fValue.map((value: any) => {
          return value[this.keyToMap];
        });
      }
      this.element.fValue = this.idFvalue;
      //ngModel is binded on this
      this.dropdownValue = this.element.fValue;
      console.log("THIS IS THE DROPDOWNVALUE ON INIT",structuredClone(this.dropdownValue));
      
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('On changes in dropdown ', changes, this.dropdownValue);
    if (changes['element']) {
      //change the keys of type number to string so that dropdown can work      
      if (this.element.fType != 6 && this.element.fType != 8) {
        //change the keys of type number to string so that dropdown can work      
        if(typeof this.element.fValue == 'number'){
          this.dropdownValue = this.element.fValue + ''
        }
        else{
          this.dropdownValue = this.element.fValue;
        } 
      }
      else if(this.element.fType == 8){
        if (
          this.idFvalue == undefined
        ) {
          this.idFvalue = [];
        }
  
        //handles condition and inserts correct value in idFvalue array
        if (Array.isArray(this.idFvalue)) {
          this.idFvalue = this.element.fValue.map((value: any) => {
            return value[this.keyToMap];
          });
        }
        this.element.fValue = this.idFvalue;
        //ngModel is binded on this
        this.dropdownValue = this.element.fValue;
        console.log("THIS IS THE DROPDOWNVALUE ON INIT",structuredClone(this.dropdownValue));
        
      }
    }
  }

  //this calls read API for type o2m,m2o,m2m,related
  callAPI(element: FieldInterface) {

    //if condition to check if dropdown is not already loaded or there was an error before 
    //and there are relation types
    if (
      (this.isError || !this.isDropdownLoaded) &&
      (element.fType == 6 ||
        element.fType == 7 ||
        element.fType == 8 ||
        element.fType == 9)
    ) {

      //start loader
      this.isDropdownLoaded = false;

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

      //make query from expr in relation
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

      //!ADDING EXTRA ORGS CONDITION
      if(apiInput.fields['listTable']['query']){        
        if(apiInput.fields['listTable']['query'] != ""){

          if(element.relation?.source == 'users'){
            apiInput.fields['listTable']['query'] += ` and orgs.orgs_id eq '${userCredentials.orgId}'`
          }
          else{
            apiInput.fields['listTable']['query'] += ` and orgs_id eq '${userCredentials.orgId}'`
          }
        }
        else{
          if(element.relation?.source == 'users'){
            apiInput.fields['listTable']['query'] = `orgs.orgs_id eq '${userCredentials.orgId}'`
          }
          else{
            apiInput.fields['listTable']['query'] = `orgs_id eq '${userCredentials.orgId}'`
          }
        }
      }
      else{
        if(element.relation?.source == 'users'){
          apiInput.fields['listTable']['query'] = `orgs.orgs_id eq '${userCredentials.orgId}'`
        }
        else{
          apiInput.fields['listTable']['query'] = `orgs_id eq '${userCredentials.orgId}'`
        }
      }

      //!-----------EXPERIMENTAL CODE--------------
      // apiInput.fields['listTable']['limit'] = "listTable limit 5";
      //-------------------------------------------

      if (element.relation?.queryKey) {
        apiInput.fields['listTable'][element.relation.queryKey] = 1;
      }
      this.isError = false;
      this.isLoading = true;
      this.backendService.readv4(apiInput).subscribe(
        (result: any) => {
          console.log(
            'result from dropdown API',result.result.data
          );

          //check if we got the list data
          //Here listTable has the data that is shown inside valueOptions
          if (result.result.data && result?.result?.data?.listTable != null) {

            //map valueOptions from the response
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

            //assign valueOptions
            element.valueOptions = result.result.data.listTable;

            //stores the _id or key, the ids that are stored in db
            this.ids = result.result.data.listTable.map((item: any) => {
              return item[this.keyToMap];
            });

          } else {
            element.valueOptions = [];
            this.isLoading = false;
            this.isDropdownLoaded = true;
            this.isError = true;
          }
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
    }
  }

  //sorts the valueOptions array of object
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

  //this is called on selection change event in mat-select
  selectionChange(event: MatSelectChange, dropdown: FieldInterface) {

    //if the dropdown is of multiple select and idFvalue is null , then set to blank array
    if (
      (this.element.fType == 16 || this.element.fType == 6 || this.element.fType == 8 || this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_STRING"]
      || this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_INTEGER"] || 
      this.element.valueType == REV_VALUETYPE_ENUM["ARRAY_OF_FLOAT"]) &&
      this.idFvalue == undefined
    ) {
      this.idFvalue = [];
    }

    //set the idFvalue to the select dropdown state
    this.idFvalue = event.value;

    //handles condition and inserts correct value in idFvalue array
    if (Array.isArray(this.idFvalue)) {
      this.idFvalue = this.idFvalue.map((key: any) => {
        const value: any = this.getObjectById(key);
        return value[this.keyToMap];
      });
    }

    this.element.fValue = event.value;

    //ngModel is binded on this
    this.dropdownValue = this.element.fValue;

    console.log("THIS IS THE SELECTION CHANGE",this.dropdownValue, event);
    
    this.onChange(this.idFvalue);
  }

  getObjectById(id: string) {    
    return this.element.valueOptions?.find(
      (option: IValueOptions) => option[this.keyToMap] === id,
    );
  }

  //The writeValue() method updates the value of the custom form control and calls the onChange() callback function.
  writeValue(input: any) {
    this.element.fValue = input;
    console.log('$settingDropdown writeValue ', input, this.element.name);

    //if dropdown in multi-select
    if (input != null && typeof input === 'object') {
      if (!this.isDropdownLoaded){
        if(this.element.fType != 8){
          this.element.valueOptions = [{ ...input, _id: input.key }];
        }        
        else{

          //fill valueOptions for type 8
          this.element.valueOptions = input?.map(
            (valueOption: any) => {
              return { _id: valueOption['_id'],key:valueOption[this.keyToMap],label:valueOption['name'] };
            },
          );
        }
      }
      
      if(this.element.fType != 8 && this.element.fType != 16){
        this.dropdownValue = input.key;
      }
      else if(this.element.fType == 16){
        this.dropdownValue = input
      }
      else{
        this.dropdownValue = input.map((i:any) => i[this.keyToMap]);
      }
      console.log("[TYPE OF]",this.dropdownValue,this.element.name);
    } else {
      if(typeof input == 'number'){
        this.dropdownValue = input + ''
      }
      else{
        this.dropdownValue = input;
      }
      console.log("[TYPE OF]",this.dropdownValue,this.element.name);
    }
  }

  onChange = (input: any) => {
    console.log('$dropdownd VALUE onchange', input);
  };

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: any) {}

  //used for some mat-icon??
  setValue(value: any) {
    this.element.fValue = value;
    console.log('Setvalue in dropdown', value);
    if (this.element.cta) {
      this.element['resourceId'] = this.resourceId;
      this.commonService.callCta(this.element);
    }
  }

  //used for icon dropdown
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

  //for search filtering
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


  //for search in dropdown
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
