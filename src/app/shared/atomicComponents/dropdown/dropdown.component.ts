import { GETPARAMS_API } from './../../../utilities/constants/constants';
import {
  Component,
  Input,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ElementRef,
  OnDestroy,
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
  AFFECTED_ACTION,
  HARDCODE_AFFECTED,
} from 'src/app/utilities/constants/constants';
import IValueOptions from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { SeeMoreModalComponent } from '../seeMoreModal/seeMoreModal.component';
import { MatDialog } from '@angular/material/dialog';
import {
  arraysAreDifferent,
  isNotPresent,
  sortChildsBasedOnY,
  isPresent,
  updateJSON,
  findObjectByKey,
} from 'src/app/utilities/helpers';
import { Subscription } from 'rxjs';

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
  implements OnInit, OnChanges, ControlValueAccessor, OnDestroy
{
  apiInput: any;
  fieldKey: any;
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
  ) {}
  @Input() element: FieldInterface = {};
  @Input() insideTableCard: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  @Input() affectedValue!: any;
  @Input() idNameMapFromTable!: {};
  @Input() magicModeEnabled!: boolean;
  @Input() inMagicModal: boolean = false;
  @Input() isLoading: boolean = false;
  @Input() isTimeDropDown: boolean = false;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  @Input() isIcon: boolean = false;
  @Input() resourceId: string = '';
  @Output() selectEmitter: EventEmitter<any> = new EventEmitter();

  @Input() tableInput!: any;
  @Input() valueOptions!: any;
  @Output() valueChange = new EventEmitter<any>();

  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';
  activatedRouteSubscription!: Subscription;
  tableCardAffectedChangesSubscription!: Subscription;
  hardcodeAffectedSubscription!: Subscription;
  filteredOptions: any[] = [];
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

  fValueCount: number = 0; //number of items present in fvalue
  isMultiple: boolean = false; //for multiselect dropdown
  totalCount: number | undefined = 0; //total items present in (dropdown api call from paginator)/valueoptions
  dropDownApiLimit: number = 0; //limit of items to call in dropdown api or rendering value options
  showSeeMore: boolean = false; //see more button ngIf
  fvalueCopy!: any; //to store copy of fvalue to compare changes

  unselectedOptions: any[] = []; // to store and render unselected options
  isDropdownValueArray: boolean = false;
  idNameMap: { [key: string]: string } = {}; //mapping _id with label to render label by providing id

  @ViewChild('dropdown') dropdown!: MatSelect;
  ngOnInit(): void {
    console.log(
      'dropdowninit',
      this.element.name,
      structuredClone(this.element),
    );
    // console.log('$dropdownAPiLIMIT ', structuredClone(this.dropDownApiLimit), structuredClone(this.fValueCount), this.element.name, this.element.fValue);
    //setting fvalue count, isMultiple and dropdownApiLimit depeding on ftype
    if (
      (Array.isArray(this.element.fValue) || this.element.fValue == null) &&
      (this.element.fType == 8 ||
        this.element.fType == 9 ||
        this.element.fType == 16)
    ) {
      this.isMultiple = true;
      this.fValueCount = this.element.fValue?.length;
      if (this.fValueCount) this.dropDownApiLimit = 6 - this.fValueCount;
      else this.dropDownApiLimit = 6;

      if (this.element.fType == 16)
        this.totalCount = this.element.valueOptions?.length; //get total count of items from valueOptions (ftype multiselection)
    }
    //(this.element.valueType == 1 || this.element.valueType == 2 || this.element.valueType == 3 || this.element.valueType == 0) &&
    else if (
      this.element.fType == 4 || //typeof this.element.fValue == 'string' &&
      this.element.fType == 7 //typeof this.element.fValue == 'object' &&
    ) {
      this.isMultiple = false;

      if (this.element.fValue != null) this.fValueCount = 1;
      this.dropDownApiLimit = 6 - this.fValueCount;

      //handling null fvalues
      if (
        this.element.fValue == null &&
        this.element.fType == 7 &&
        this.element.valueOptions &&
        this.element?.valueOptions?.length == 0
      ) {
        this.fValueCount = 0;
        this.dropDownApiLimit = 6;
      }
      if (this.element.fValue == null && this.element.fType == 4) {
        this.fValueCount = 0;
        this.dropDownApiLimit = 6;
      }
      if (this.element.fType == 4 && this.element.valueOptions) {
        this.totalCount = this.element.valueOptions?.length;
        this.showSeeMore = this.totalCount > 6;
      }
    }
    if (this.element.fType == 16 && this.element.valueOptions) {
      this.totalCount = this.element.valueOptions?.length;
      this.showSeeMore = this.totalCount > 6;
    }

    //storing fvalue for check changes
    // this.fvalueCopy = structuredClone(this.element.fValue)

    // search bar filtered search
    this.filteredOptions = structuredClone(this.element.valueOptions as any);

    if (this.filteredOptions && Array.isArray(this.filteredOptions))
      this.filteredOptions.forEach((obj) => (obj.hidden = false));

    //change selected collection
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params: any) => {
        if (params['collection']) {
          this.selectedCollection = params['collection'];
        }
      },
    );

    if (
      this.element.fType == 4 ||
      this.element.fType == 16 ||
      this.element.fType == 0
    ) {
      this.keyToMap = 'key';
    }
    //set to empty if it is null
    if (this.element.fValue == null) {
      if (
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING'] ||
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER'] ||
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']
      ) {
        this.element.fValue = [];
      }
    }

    if (
      Array.isArray(this.element.fValue) ||
      this.element.fType == 6 ||
      this.element.fType == 8 ||
      this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING'] ||
      this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER'] ||
      this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']
    ) {
      //stores the fValue
      if (
        this.element?.fValue?.length > 0 &&
        typeof this.element.fValue[0] == 'object'
      ) {
        this.idFvalue = structuredClone(this.element.fValue).map(
          (item: { _id: any }) => {
            return item?._id || item;
          },
        );

        //assign empty if already undefined
        if (this.idFvalue == null || this.idFvalue == undefined) {
          this.idFvalue = [];
        }
      } else {
        this.idFvalue = structuredClone(this.element.fValue);
      }
    } else {
      this.idFvalue = structuredClone(this.element.fValue);
    }

    //insert _id in valueOptions
    // if (this.element.fType == 7) {
    if (this.element.valueOptions && Array.isArray(this.element.valueOptions))
      console.log(
        'valueOps before',
        this.element.key,
        structuredClone(this.element.valueOptions),
        this.element,
      );
    this.element.valueOptions = this.element.valueOptions?.map(
      (valueOption: any) => {
        return {
          _id: valueOption._id,
          ...valueOption,
          label: valueOption.name || valueOption.label,
          oldKey: valueOption['key'],
          key: valueOption[this.keyToMap],
        };
      },
    );
    // }
    console.log('valueOps after', structuredClone(this.element.valueOptions));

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
    if (
      this.element.fType == 6 ||
      this.element.fType == 8 ||
      this.element.fType == 16
    ) {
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
      if (
        typeof this.element.fValue == 'number' &&
        this.element.valueType != 2
      ) {
        this.dropdownValue = this.element.fValue + '';
      } else {
        this.dropdownValue = this.element.fValue;
      }
    } else if (this.element.fType == 8) {
      if (this.idFvalue == undefined) {
        this.idFvalue = [];
      }

      //handles condition and inserts correct value in idFvalue array
      // if (Array.isArray(this.idFvalue)) {
      //   this.idFvalue = this.element.fValue.map((value: any) => {
      //     return value[this.keyToMap] || value;
      //   });
      // }
      // this.element.fValue = this.idFvalue;
      //ngModel is binded on this
      this.dropdownValue = this.element.fValue;
    }
    if (
      this.element.relation?.queryKey != null &&
      this.element.relation?.queryKey != undefined &&
      this.element.relation?.queryKey
    ) {
      this.keyToMap = this.element.relation?.queryKey || (this.keyToMap as any);
    }

    //calculate unselected options on init for selection type
    if (
      this.element.fType == 16 ||
      this.element.fType == 4 ||
      this.element.fType == 0
    ) {
      this.unselectedOptions = this.getUnselectedOptions();
    }

    //recalculating idnameMap
    if (
      ((Array.isArray(this.element.fValue) || this.element.fValue == null) &&
        this.element.fType == 8) ||
      this.element.fType == 9 ||
      this.element.fType == 7
    ) {
      this.idNameMap = {};
      console.log(
        'These are the valueOptions noww in dropdownn',
        this.element.valueOptions,
        this.idNameMap,
        this.idNameMapFromTable,
        this.rowId,
      );
      if (this.element.valueOptions && Array.isArray(this.element.valueOptions))
        this.element.valueOptions?.forEach((item: any) => {
          if (
            this.element.relation?.queryKey != null &&
            this.element.relation?.queryKey != undefined &&
            this.element.relation?.queryKey
          ) {
            this.keyToMap =
              this.element.relation?.queryKey || (this.keyToMap as any);
            if (this.keyToMap == 'key') {
              this.keyToMap = 'oldKey' as any;
            }
          }

          this.idNameMap[item[this.keyToMap]] = item.label
            ? item.label
            : item.name;
        });
    } else if (this.element.fType == 4 || this.element.fType == 16) {
      this.idNameMap = {};
      if (
        this.element.valueOptions &&
        Array.isArray(this.element.valueOptions)
      ) {
        this.element.valueOptions?.forEach((item: any) => {
          this.idNameMap[item.key] = item.label;
        });
      }
    } else if (this.element.fType == 0) {
      this.idNameMap = {};
      this.element.valueOptions?.forEach((item: any) => {
        this.idNameMap[item.key] = item.label;
      });
    }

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
            this.element.fValue = value.value;
            this.dropdownValue = value.value;

            //reset dropdown
            this.fValueCount = 0;
            this.dropDownApiLimit = 6;

            this.fvalueCopy = value.value;
            this.idFvalue = value.value;
            this.idNameMap = {};
            // this.element.valueOptions = [];
            if (this.element.fType != 4 && this.element.fType != 16) {
              this.element.valueOptions = [];
              this.filteredOptions = [];
            }
            //-----------------------
            this.isDropdownValueArray = this.checkDropdownValueisArray();
            this.onChange(value.value);

            this.valueChange.emit({
              value: value.value,
              key: this.element.key,
            });
            if (value.key == 'interval1') {
              console.log('$hardcode affected ');
              this.unselectedOptions = value.valueOptions;
            }
            this.elementChanged();
          }
        });
    }

    this.tableCardAffectedChangesSubscription = this.commonService
      .getTableCardAffectedChanges()
      .subscribe((table: FieldInterface) => {
        if (table._id == this.tableId) {
          table?.fValue?.forEach((row: any) => {
            if (
              (row.idx == this.rowId || row._id == this.rowId) &&
              isPresent(row?.$affected)
            ) {
              console.log('$VALUS SET ', row, this.element);
              row?.$affected?.forEach((aff: any) => {
                if (aff.key == this.element.key) {
                  this.element = structuredClone(this.element);
                  this.element = updateJSON(this.element, aff);
                  this.dropdownValue = this.element.fValue;
                  this.idFvalue = this.element.fValue;
                }
              });
            }
          });
        }
      });
    this.isDropdownValueArray = this.checkDropdownValueisArray();
    // console.log("Calling checkDropdownValueisArray here",structuredClone(this.dropdownValue),this.element)
  }

  ngOnDestroy() {
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
    if (this.hardcodeAffectedSubscription)
      this.hardcodeAffectedSubscription.unsubscribe();
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
  }

  elementChanged() {
    if (
      this.element.fType != 6 &&
      this.element.fType != 8 &&
      this.element.fValue != null
    ) {
      //change the keys of type number to string so that dropdown can work
      if (
        typeof this.element.fValue == 'number' &&
        this.element.valueType != 2
      ) {
        this.dropdownValue = this.element.fValue + '';
      } else if (
        typeof this.element.fValue == 'object' &&
        !Array.isArray(this.element.fValue) &&
        this.element.fType == 7
      ) {
        if (this.element.fValue._id) {
          this.dropdownValue = this.element.fValue._id;
        }
      } else if (this.element.fValue == '--') {
        this.dropdownValue = '';
      } else {
        this.dropdownValue = this.element.fValue;
      }
    } else if (this.element.fType == 8) {
      if (this.idFvalue == undefined) {
        this.idFvalue = [];
      }
      this.dropdownValue = this.element.fValue;
    }
  }
  runAffectedOnce = false;
  ngOnChanges(changes: SimpleChanges): void {
    // console.log(
    //   'This is the dropdown element',
    //   structuredClone(this.element),
    //   this.valueOptions
    // );
    if (changes['tableInput']) {
      if (this.tableInput != undefined) {
        this.rowId = structuredClone(this.rowId);
        this.element = structuredClone(this.element);
        this.element.fValue = structuredClone(this.tableInput);
        this.idFvalue = structuredClone(this.tableInput);

        if (
          Array.isArray(this.valueOptions) &&
          this.valueOptions.length > 0 &&
          typeof this.valueOptions[0] == 'object'
        ) {
          let valOptions: any = [];
          if (this.element.fType == 8) {
            this.valueOptions.forEach((input: any) => {
              let obj = {
                [this.keyToMap]:
                  this.keyToMap === '_id' ? input._id : input.key,
                label: input.name,
              };
              if (this.keyToMap === '_id') {
                obj['key'] = input.key;
              } else {
                obj['_id'] = input._id;
              }
              valOptions.push(obj);
            });
            this.element.valueOptions = valOptions;
          }
        } else {
          if (this.element.fType == 7) {
            if (this.valueOptions._id && this.valueOptions.name) {
              let obj = {
                [this.keyToMap]:
                  this.keyToMap === '_id'
                    ? this.valueOptions._id
                    : this.valueOptions.key,
                label: this.valueOptions.name,
              };
              if (this.keyToMap === '_id') {
                obj['key'] = this.valueOptions.key;
              } else {
                obj['_id'] = this.valueOptions._id;
              }
              this.element.valueOptions = [JSON.parse(JSON.stringify(obj))];
            }
          }
        }

        //recalculating idnameMap
        if (
          ((Array.isArray(this.element.fValue) ||
            this.element.fValue == null) &&
            this.element.fType == 8) ||
          this.element.fType == 9 ||
          this.element.fType == 7
        ) {
          this.idNameMap = {};

          this.element.valueOptions?.forEach((item: any) => {
            if (
              this.element.relation?.queryKey != null &&
              this.element.relation?.queryKey != undefined &&
              this.element.relation?.queryKey
            ) {
              this.keyToMap =
                this.element.relation?.queryKey || (this.keyToMap as any);
              if (this.keyToMap == 'key') {
                this.keyToMap = 'oldKey' as any;
              }
            }

            this.idNameMap[item[this.keyToMap]] = item.label
              ? item.label
              : item.name;
          });
        } else if (this.element.fType == 4 || this.element.fType == 16) {
          this.idNameMap = {};
          if (
            this.element.valueOptions &&
            Array.isArray(this.element.valueOptions)
          ) {
            this.element.valueOptions?.forEach((item: any) => {
              this.idNameMap[item.key] = item.label;
            });
          }
        } else if (this.element.fType == 0) {
          this.idNameMap = {};
          this.element.valueOptions?.forEach((item: any) => {
            this.idNameMap[item.key] = item.label;
          });
        }
      }
      if (this.tableInput == undefined) {
        this.element = structuredClone(this.element);
        this.element.fValue = this.tableInput;
      }
    }

    if (changes['element']) {
      //change the keys of type number to string so that dropdown can work
      console.log('dropdownchanges', structuredClone(this.element));
      this.elementChanged();
      //THIS IS A HARDCODE CONDITION FOR REPORTS

      if (!this.runAffectedOnce) {
        // for affected triggering
        if (this.element.key) {
          this.runAffectedOnce = true;
          if (HARDCODE_AFFECTED.hasOwnProperty(this.element.key)) {
            let uniqueCode =
              this.commonService.getGlobalFormValue()['oldValue']?.commonForm1
                ?.uniquecode;
            console.log('Unique code on dropdown init', uniqueCode);

            switch (uniqueCode) {
              case 'UT_METE4043':
                this.element.type = 'meterlog';
                break;
              case 'UT_MATR3483':
                this.element.type = 'matrix';
                break;
              case 'UT_GAUG3620':
                this.element.type = 'gaugeWidget';
                break;
              case 'UT_LINE9007':
                this.element.type = 'lineWidget';
                break;
              case 'UT_PIE 2861':
                this.element.type = 'pieWidget';
                break;
              case 'UT_CARD2392':
                this.element.type = 'cardWidget';
                break;
              case 'UT_PICT3655':
                this.element.type = 'pictorialWidget';
                break;
              default:
                this.element.type = undefined;
                break;
            }
            this.commonService.setHardCodeAffected({
              changed: this.element.key,
              type: this.element.type,
              value: this.element.fValue,
              action: 'load',
            });
          }
        }
      }
    }
  }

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

  //this calls read API for type o2m,m2o,m2m,related
  callAPI(element: FieldInterface, isDropdownOpen: boolean) {
    if (isDropdownOpen) {
      if (element.affectee) {
        for (let aff of element.affectee) {
          if (!!aff.action && aff.action.includes(AFFECTED_ACTION['onClick'])) {
            this.commonService.setApplyAffectee(aff);
          }
        }
      }
      //if condition to check if dropdown is not already loaded or there was an error before
      //and there are relation types
      //! commenting below condition to call everytime on open of dropdown
      // (this.isError || !this.isDropdownLoaded) &&
      if (
        (element.fType == 6 ||
          element.fType == 7 ||
          element.fType == 8 ||
          element.fType == 9) &&
        this.element.key
      ) {
        //start loader
        this.isDropdownLoaded = false;

        let isGetParam =
          GETPARAMS_API[this.element.key] &&
          GETPARAMS_API[this.element.key]['dbConfig.source'] ==
            this.element.dbConfig?.source;

        console.log('THIS IS GET PARAMS', isGetParam);

        if (!isGetParam) {
          const userCredentials = this.commonService.getUserCredentials();
          this.apiInput = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: {},
            collection: element.relation?.source,
            showHidden: false,
          };

          this.apiInput.fields['listTable'] = {};

          if (element.relation?.projectionKey) {
            this.apiInput.fields['listTable'][element.relation.projectionKey] =
              1;
          }

          //make query from expr in relation
          if (element.relation?.expr) {
            if (element.dbConfig?.source) {
              this.apiInput.fields['listTable']['query'] =
                element.relation.expr.replace(
                  '${dbConfig.source}',
                  `'${element.dbConfig.source}'`,
                );
            } else {
              this.apiInput.fields['listTable']['query'] =
                element.relation.expr;
            }
          }

          //!ADDING EXTRA ORGS CONDITION
          if (this.apiInput.fields['listTable']['query']) {
            if (this.apiInput.fields['listTable']['query'] != '') {
              if (element.relation?.source == 'users') {
                this.apiInput.fields['listTable']['query'] +=
                  ` and orgs.orgs_id eq '${userCredentials.orgId}'`;
              } else if (element.relation?.source != 'orgs') {
                this.apiInput.fields['listTable']['query'] +=
                  ` and orgs_id eq '${userCredentials.orgId}'`;
              }
            } else {
              if (element.relation?.source == 'users') {
                this.apiInput.fields['listTable']['query'] =
                  `orgs.orgs_id eq '${userCredentials.orgId}'`;
              } else if (element.relation?.source != 'orgs') {
                this.apiInput.fields['listTable']['query'] =
                  `orgs_id eq '${userCredentials.orgId}'`;
              }
            }
          } else {
            if (element.relation?.source == 'users') {
              this.apiInput.fields['listTable']['query'] =
                `orgs.orgs_id eq '${userCredentials.orgId}'`;
            } else if (element.relation?.source != 'orgs') {
              this.apiInput.fields['listTable']['query'] =
                `orgs_id eq '${userCredentials.orgId}'`;
            }
          }

          //setting limit
          if (this.dropDownApiLimit > 0)
            this.apiInput.fields['listTable']['limit'] =
              `listTable limit ${this.dropDownApiLimit}`;
          // apiInput.fields['listTable']['limit'] = `listTable limit 6`;
          //asking for paginator data
          this.apiInput.fields['paginator'] = {
            _id: 1,
            // query: this.apiInput.fields.listTable['query']
          };

          //setting query to not include already chosen data present in fvalue
          if (element.fValue) {
            if (
              typeof this.element.fValue == 'object' &&
              (this.element.fType == 6 || this.element.fType == 7)
            ) {
              // this.apiInput.fields['listTable']['query'] +=
              //   `and _id ne '${this.element.fValue['key']}'`;

              if (this.keyToMap == '_id') {
                this.apiInput.fields.listTable.query =
                  this.apiInput.fields['listTable']['query'] &&
                  this.apiInput.fields['listTable']['query'] != ''
                    ? this.apiInput.fields['listTable']['query'] +
                      ` and _id nin ['${
                        this.element.fValue['_id']
                          ? this.element.fValue['_id']
                          : this.element.fValue['key']
                      }'] `
                    : `_id nin ['${
                        this.element.fValue['_id']
                          ? this.element.fValue['_id']
                          : this.element.fValue['key']
                      }'] `;
              } else if (this.keyToMap == 'key') {
                this.apiInput.fields.listTable.query =
                  this.apiInput.fields['listTable']['query'] &&
                  this.apiInput.fields['listTable']['query'] != ''
                    ? this.apiInput.fields['listTable']['query'] +
                      ` and key nin ['${
                        this.element.fValue['_id']
                          ? this.element.fValue['_id']
                          : this.element.fValue['key']
                      }'] `
                    : `key nin ['${
                        this.element.fValue['_id']
                          ? this.element.fValue['_id']
                          : this.element.fValue['key']
                      }'] `;
              }
              // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
            } else if (
              typeof this.element.fValue == 'string' &&
              this.element.fType == 7
            ) {
              // this.apiInput.fields['listTable']['query'] +=
              //   `and _id ne '${this.element.fValue['key']}'`;

              if (this.keyToMap == '_id')
                this.apiInput.fields.listTable.query =
                  this.apiInput.fields['listTable']['query'] &&
                  this.apiInput.fields['listTable']['query'] != ''
                    ? this.apiInput.fields['listTable']['query'] +
                      ` and _id nin ['${this.element.fValue}'] `
                    : `_id nin ['${this.element.fValue}'] `;
              else if (this.keyToMap == 'key')
                this.apiInput.fields.listTable.query =
                  this.apiInput.fields['listTable']['query'] &&
                  this.apiInput.fields['listTable']['query'] != ''
                    ? this.apiInput.fields['listTable']['query'] +
                      ` and key nin ['${this.element.fValue}'] `
                    : `key nin ['${this.element.fValue}'] `;
              // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
            } else if (
              Array.isArray(this.element.fValue) &&
              (this.element.fType == 8 ||
                this.element.fType == 9 ||
                this.element.fType == 16)
            ) {
              // this.element.fValue.forEach((item) => {
              //   this.apiInput.fields['listTable']['query'] +=
              //     ` and _id ne '${item._id}'`;
              // });

              if (this.keyToMap == '_id') {
                this.apiInput.fields.listTable.query =
                  this.apiInput.fields['listTable']['query'] &&
                  this.apiInput.fields['listTable']['query'] != ''
                    ? this.apiInput.fields['listTable']['query'] +
                      ` and _id nin [${this.element.fValue.map((item: any) => {
                        return `'${item?._id || item?.key || item}'`;
                      })}] `
                    : `_id nin [${this.element.fValue.map((item: any) => {
                        return `'${item?._id || item?.key || item}'`;
                      })}] `;
              } else if (this.keyToMap == 'key') {
                this.apiInput.fields.listTable.query =
                  this.apiInput.fields['listTable']['query'] &&
                  this.apiInput.fields['listTable']['query'] != ''
                    ? this.apiInput.fields['listTable']['query'] +
                      ` and key nin [${this.element.fValue.map((item: any) => {
                        return `'${item._id}'`;
                      })}] `
                    : `key nin [${this.element.fValue.map((item: any) => {
                        return `'${item._id}'`;
                      })}] `;
              }
            }
          }
          // else if(typeof this.element.fValue == 'string' && (this.element.fType == 4)){
          //   apiInput.fields['listTable']['query'] += `and  `
          // }

          if (element.relation?.queryKey) {
            this.apiInput.fields['listTable'][element.relation.queryKey] = 1;
            this.apiInput.fields['listTable']['key'] = 1;
          }
          this.apiInput.fields['listTable']['_id'] = 1;
          // this.apiInput.fields.paginator.query=this.apiInput.fields['listTable'].query
          console.log('mewQuery', this.apiInput);
          // this.isError = false;
          this.isLoading = true;
          this.backendService.readv4(this.apiInput).subscribe(
            (result: any) => {
              //storing total count of items from read result
              this.totalCount = result?.result?.data?.paginator;
              console.log(
                'checkingseemore',
                this.totalCount,
                this.dropdownValue,
                this.element.fType != 7,
              );
              if (this.element.fType != 7) {
                if (this.totalCount != null && this.dropdownValue?.length > 0) {
                  this.showSeeMore =
                    this.totalCount + this.dropdownValue?.length > 6;
                } else if (
                  this.totalCount == null &&
                  this.dropdownValue?.length > 0
                ) {
                  this.showSeeMore = this.dropdownValue?.length > 6;
                } else if (
                  (this.dropdownValue?.length == 0 ||
                    this.dropdownValue == undefined) &&
                  this.totalCount != null
                ) {
                  this.showSeeMore = this.totalCount > 6;
                  console.log('intoto', this.dropdownValue, this.totalCount);
                }
              } else {
                this.showSeeMore =
                  this.totalCount != null && this.totalCount > 5;
              }

              console.log(
                'checkings',
                this.totalCount,
                this.dropdownValue?.length,
              );
              // if (this.totalCount) this.showSeeMore = this.totalCount > 6;

              //check if we got the list data
              //Here listTable has the data that is shown inside valueOptions
              if (
                result.result.data &&
                result?.result?.data?.listTable != null
              ) {
                //map valueOptions from the response
                result.result.data.listTable =
                  result?.result?.data?.listTable.map(
                    (item: { _id: any; [key: string]: any }) => {
                      if (item._id) {
                        // Find the key that is not `_id`
                        const otherKey = Object.keys(item).find(
                          (key) => key !== '_id',
                        );
                        const labelValue = otherKey ? item[otherKey] : 'name';

                        return {
                          key: item[this.keyToMap],
                          // key:item['key'],
                          oldKey: item['key'],
                          _id: item[this.keyToMap],
                          label: labelValue, // Use the dynamically found key's value as `label`
                        };
                      } else {
                        // If `_id` is missing, return item as-is or handle it differently
                        return item;
                      }
                    },
                  );

                //assign valueOptions
                let results: any = result.result.data.listTable;

                //concat existing and result
                let valueOptionKeys = [];
                let existingValOptions = structuredClone(element.valueOptions);
                if (existingValOptions && existingValOptions.length > 0) {
                  valueOptionKeys = results?.map((item: any) => item?.key);
                }
                if (existingValOptions && existingValOptions.length > 0) {
                  for (let option of existingValOptions) {
                    if (
                      option.key != undefined &&
                      !valueOptionKeys.includes(option.key)
                    ) {
                      // option = { ...option, oldKey: option.key}
                      results.push(option);
                    }
                  }
                }
                console.log('finalresults', results);
                // element.valueOptions = result.result.data.listTable; concatinating below instead of just assigning
                element.valueOptions = results;

                //stores the _id or key, the ids that are stored in db
                this.ids = result.result.data.listTable.map((item: any) => {
                  return item[this.keyToMap];
                });
              } else {
                // element.valueOptions = []; //not empyting valueoptions here because selected data might be already present
                this.isLoading = false;
                this.isDropdownLoaded = true;
                this.isError = true;
              }
              //filtering unselected options
              this.unselectedOptions = this.getUnselectedOptions();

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
          this.getParams(element);
        }
      }
    }
    this.unselectedOptions = this.getUnselectedOptions();
  }

  getParams(element: any) {
    const userCredentials = this.commonService.getUserCredentials();
    this.apiInput = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      filter: {
        skip: 0,
        resourceId: [],
      },
    };

    let filter = '';
    if (this.element.key) {
      let constObj = GETPARAMS_API[this.element.key];
      //setting limit
      if (this.dropDownApiLimit > 0)
        this.apiInput.filter['limit'] = this.dropDownApiLimit;
      else {
        this.apiInput.filter['limit'] = 10;
      }
      function findKeyInObject(
        obj: any,
        key: string,
        maxDepth = 2,
      ): [any, boolean] {
        // Check top-level keys first
        if (obj.hasOwnProperty(key)) {
          return [obj[key], true];
        }

        // Recursively search nested objects if depth allows
        if (maxDepth > 0) {
          for (const prop in obj) {
            if (typeof obj[prop] === 'object' && obj[prop] !== null) {
              const [foundValue, found] = findKeyInObject(
                obj[prop],
                key,
                maxDepth - 1,
              );
              if (found) {
                return [foundValue, true];
              }
            }
          }
        }

        return [undefined, false]; // Key not found
      }

      if (element.fValue) {
        if (
          typeof this.element.fValue == 'object' &&
          (this.element.fType == 6 || this.element.fType == 7)
        ) {
          // this.apiInput.fields['listTable']['query'] +=
          //   `and _id ne '${this.element.fValue['key']}'`;
          console.log(
            'This is the fvalue for dropdown to be sent in getParams',
            this.element.fValue['_id'],
          );
          if (this.keyToMap == '_id')
            filter = `_id nin ['${
              this.element.fValue['_id']
                ? this.element.fValue['_id']
                : this.element.fValue['key']
            }'] `;
          else if (this.keyToMap == 'key')
            filter = `key nin ['${
              this.element.fValue['_id']
                ? this.element.fValue['_id']
                : this.element.fValue['key']
            }'] `;
          // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
        } else if (
          typeof this.element.fValue == 'string' &&
          this.element.fType == 7
        ) {
          // this.apiInput.fields['listTable']['query'] +=
          //   `and _id ne '${this.element.fValue['key']}'`;
          console.log(
            'This is the fvalue for dropdown to be sent in getParams',
            this.element.fValue,
          );
          if (this.keyToMap == '_id')
            filter = `_id nin ['${this.element.fValue}'] `;
          else if (this.keyToMap == 'key')
            filter = `key nin ['${this.element.fValue}'] `;
          // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
        } else if (
          Array.isArray(this.element.fValue) &&
          (this.element.fType == 8 ||
            this.element.fType == 9 ||
            this.element.fType == 16)
        ) {
          // this.element.fValue.forEach((item) => {
          //   this.apiInput.fields['listTable']['query'] +=
          //     ` and _id ne '${item._id}'`;
          // });
          console.log(
            'This is the fvalue for dropdown to be sent in getParams',
            this.element.fValue,
          );
          if (this.keyToMap == '_id') {
            filter = `_id nin [${this.element.fValue.map((item: any) => {
              return `'${item?._id || item?.key || item}'`;
            })}] `;
          } else if (this.keyToMap == 'key') {
            filter = `key nin [${this.element.fValue.map((item: any) => {
              return `'${item._id}'`;
            })}] `;
          }
        }
      }
      let matchingType12Object;

      if (constObj['dbConfig.source'] == 'reports') {
        //get typeId
        let dtTypeValue = [];
        let source = '';
        let sourceFilter = '';
        let parameterId = [];
        let resourceId = [];
        let dtType: any = '';

        let formValue = this.commonService.getGlobalFormValue();
        let uniqueCode = formValue['oldValue'].commonForm1?.uniquecode;
        let newFormValue =
          formValue['newValue'].commonfilters.dtType || undefined;
        let oldFormValue =
          formValue['oldValue'].commonfilters.dtType || undefined;
        console.log(
          'THIS IS LOG dtType',
          oldFormValue,
          newFormValue,
          formValue,
        );
        if (formValue['newValue'].commonfilters.hasOwnProperty('dtType')) {
          dtTypeValue = newFormValue;
        } else if (oldFormValue) {
          for (let val of oldFormValue) {
            if (val['_id']) {
              dtTypeValue.push(val['_id']);
            } else if (typeof val != 'object') {
              dtTypeValue.push(val);
            }
          }
        }

        newFormValue = undefined;
        oldFormValue = undefined;
        newFormValue =
          formValue['newValue'].commonfilters.reprtResSrc || undefined;
        oldFormValue =
          formValue['oldValue'].commonfilters.reprtResSrc || undefined;

        if (formValue['newValue'].commonfilters.hasOwnProperty('reprtResSrc')) {
          source = newFormValue;
        } else if (oldFormValue) {
          source = oldFormValue;
        }

        let matchingType12 = this.commonService
          .getNavbarFieldsData()
          .find((obj) => obj['_id'] == source);

        if (matchingType12) {
          source = matchingType12.key || 'devices';
        } else {
          source = 'devices';
        }
        console.log('THIS IS LOG', matchingType12);
        let foundNew = false;
        let foundOld = false;
        //get resid
        [newFormValue, foundNew] = findKeyInObject(
          formValue['newValue'],
          `resId1`,
        );
        [oldFormValue, foundOld] = findKeyInObject(
          formValue['oldValue'],
          `resId1`,
        );
        // console.log("Logging the newformvalue states", newFormValue,foundNew,oldFOrmValue,foundOld)
        if (foundNew) {
          resourceId = newFormValue;
        } else if (oldFormValue) {
          for (let val of oldFormValue) {
            if (val['_id']) {
              resourceId.push(val['_id']);
            } else if (typeof val != 'object') {
              resourceId.push(val);
            }
          }
        }

        newFormValue = undefined;
        oldFormValue = undefined;
        if (formValue['oldValue'].commonfilters) {
          newFormValue =
            formValue['newValue'].commonfilters.resExpr1 || undefined;
          oldFormValue =
            formValue['oldValue'].commonfilters.resExpr1 || undefined;
        }
        // else if (formValue['oldValue'].filtersform123) {
        //   newFormValue =
        //     formValue['newValue'].filtersform123.filters || undefined;
        //   oldFormValue =
        //     formValue['oldValue'].filtersform123.filters || undefined;
        // }
        console.log('THIS IS LOG', formValue, oldFormValue, newFormValue);
        if (
          formValue['newValue'].commonfilters?.hasOwnProperty('resExpr1')
          // ||
          // formValue['newValue'].reportfilters23?.hasOwnProperty('filters') ||
          // formValue['newValue'].filtersform123?.hasOwnProperty('filters')
        ) {
          sourceFilter = newFormValue;
        } else if (oldFormValue) {
          sourceFilter = oldFormValue;
        }

        newFormValue = undefined;
        oldFormValue = undefined;
        if (formValue['oldValue'].reportfilters23) {
          newFormValue =
            formValue['newValue'].reportfilters23.datatype ?? undefined;
          oldFormValue =
            formValue['oldValue'].reportfilters23.datatype ?? undefined;
          console.log(
            'THIS IS LOG',
            structuredClone(formValue),
            oldFormValue,
            newFormValue,
            formValue['newValue'].reportfilters23.datatype,
          );
        } else if (formValue['oldValue'].filtersform123) {
          newFormValue =
            formValue['newValue'].filtersform123.datatype ?? undefined;
          oldFormValue =
            formValue['oldValue'].filtersform123.datatype ?? undefined;
        }
        if (
          formValue['newValue'].reportfilters23?.hasOwnProperty('datatype') ||
          formValue['newValue'].filtersform123?.hasOwnProperty('datatype')
        ) {
          dtType = newFormValue;
          // console.log('THIS IS LOGsss1', dtType, newFormValue);
        } else if (oldFormValue) {
          dtType = oldFormValue;
          // console.log('THIS IS LOGsss2', dtType, newFormValue);
        }

        if (this.element.key == 'fieldVal') {
          newFormValue = undefined;
          oldFormValue = undefined;
          console.log('Form value when fieldVal Open ', formValue);
          if (formValue['oldValue'].values123) {
            newFormValue =
              formValue['newValue'].values123.paramVal || undefined;
            oldFormValue =
              formValue['oldValue'].values123.paramVal || undefined;
          } else if (formValue['oldValue'].column) {
            newFormValue = formValue['newValue'].column.paramVal || undefined;
            oldFormValue = formValue['oldValue'].column.paramVal || undefined;
          }

          if (
            formValue['newValue'].column?.hasOwnProperty('paramVal') ||
            formValue['newValue'].values123?.hasOwnProperty('paramVal')
          ) {
            console.log('new form value report ', newFormValue);
            parameterId = newFormValue;
          } else if (oldFormValue) {
            console.log('Old form value report ', oldFormValue);
            for (let val of oldFormValue) {
              if (val['_id']) {
                parameterId.push(val['_id']);
              } else if (typeof val != 'object') {
                parameterId.push(val);
              }
            }
          }

          this.apiInput.filter['parameterId'] = parameterId;
        }

        console.log('dtTypes', dtType);

        if (uniqueCode == 'UT_METE4043') {
          if (dtType != null && dtType == true) {
            this.apiInput['dtType'] = 0;
          } else if (dtType != null && dtType == false) {
            this.apiInput['dtType'] = 1;
          } else {
            this.apiInput['dtType'] = 0;
          }
        }

        this.apiInput.filter['sourceFilter'] = sourceFilter;
        this.apiInput.filter['source'] = source;
        if (matchingType12 && matchingType12.dbConfig?.collectionType)
          this.apiInput.filter['typeId'] = dtTypeValue;
        this.apiInput.filter['resourceId'] = resourceId;
      } else if (constObj['dbConfig.source'] == 'widgets') {
        const index = parseInt((constObj.key.match(/\d+$/) || [])[0], 10);
        let dtTypeValue = [];
        let source = '';
        let sourceFilter = '';
        let parameterId: any[] = [];
        let resourceId = [];

        let formValue = this.commonService.getGlobalFormValue();
        // console.log('THIS IS THE FORMVALUE', formValue);
        //get resid
        let [newFormValue, foundNew] = findKeyInObject(
          formValue['newValue'],
          `resId${index}`,
        );
        let [oldFOrmValue, foundOld] = findKeyInObject(
          formValue['oldValue'],
          `resId${index}`,
        );
        // console.log("Logging the newformvalue states", newFormValue,foundNew,oldFOrmValue,foundOld)
        if (foundNew) {
          resourceId = newFormValue;
        } else if (oldFOrmValue) {
          for (let val of oldFOrmValue) {
            if (val['_id']) {
              resourceId.push(val['_id']);
            } else if (typeof val != 'object') {
              resourceId.push(val);
            }
          }
        }
        [newFormValue, foundNew] = [undefined, false];
        [oldFOrmValue, foundOld] = [undefined, false];
        console.log('New form value in widgets ', formValue);
        //for param
        [newFormValue, foundNew] = findKeyInObject(
          formValue['newValue'],
          `params${index}`,
        );
        [oldFOrmValue, foundOld] = findKeyInObject(
          formValue['oldValue'],
          `params${index}`,
        );
        //   const policy=this.commonService.getGridsterPolicy();
        //   const parameterValue=findObjectByKey(policy?policy['body']:{},  `params${index}`)
        //   console.log("New form value widgetPARAMS ", newFormValue, " oldFormValue ", oldFOrmValue,parameterValue?.fValue)

        //   if (foundNew) {
        //     if (newFormValue != '' && isPresent(newFormValue)) parameterId = [newFormValue];
        //   }
        // if(isPresent(parameterValue?.fValue)){
        //     parameterId=[parameterValue.fValue]
        //   }
        //   else{

        //     parameterId=[]
        console.log(
          'WIDGET PARAMS ',
          structuredClone(oldFOrmValue),
          structuredClone(newFormValue),
          structuredClone(foundNew),
        );
        //   }
        if (foundNew) {
          if (newFormValue == '' || newFormValue == null) {
            parameterId = [];
          } else parameterId = [newFormValue];
        } else if (
          oldFOrmValue &&
          oldFOrmValue != '' &&
          typeof oldFOrmValue == 'string'
        ) {
          console.log('Old form value report ', oldFOrmValue);
          // for (let val of (oldFOrmValue) as any) {
          // parameterId.push(oldFOrmValue['_'])
          oldFOrmValue = oldFOrmValue as any;
          if (oldFOrmValue['_id']) {
            parameterId.push(oldFOrmValue['_id']);
          } else if (typeof oldFOrmValue != 'object') {
            parameterId.push(oldFOrmValue);
          }
          // }
        }

        [newFormValue, foundNew] = [undefined, false];
        [oldFOrmValue, foundOld] = [undefined, false];

        //for resExpr
        [newFormValue, foundNew] = findKeyInObject(
          formValue['newValue'],
          `resExpr${index}`,
        );
        [oldFOrmValue, foundOld] = findKeyInObject(
          formValue['oldValue'],
          `resExpr${index}`,
        );
        if (foundNew) {
          sourceFilter = newFormValue;
        } else if (oldFOrmValue) {
          sourceFilter = oldFOrmValue;
        }
        [newFormValue, foundNew] = [undefined, false];
        [oldFOrmValue, foundOld] = [undefined, false];
        //for source
        [newFormValue, foundNew] = findKeyInObject(
          formValue['newValue'],
          `src${index}`,
        );
        [oldFOrmValue, foundOld] = findKeyInObject(
          formValue['oldValue'],
          `src${index}`,
        );
        if (foundNew) {
          source = newFormValue;
        } else if (oldFOrmValue) {
          source = oldFOrmValue;
        }

        let matchingType12 = this.commonService
          .getNavbarFieldsData()
          .find((obj) => obj['_id'] == source);
        matchingType12Object = matchingType12;
        console.log('THIS IS THE SOURCE', source, matchingType12);
        if (matchingType12) {
          source =
            (matchingType12.key == 'devices' ||
            matchingType12.key == 'consumptions' ||
            matchingType12?.relation?.source == 'devices'
              ? 'devices'
              : matchingType12.key) || 'devices';
        } else {
          source = 'devices';
        }
        [newFormValue, foundNew] = [undefined, false];
        [oldFOrmValue, foundOld] = [undefined, false];
        //for typeid
        [newFormValue, foundNew] = findKeyInObject(
          formValue['newValue'],
          `srcTyp${index}`,
        );
        [oldFOrmValue, foundOld] = findKeyInObject(
          formValue['oldValue'],
          `srcTyp${index}`,
        );

        console.log('foundNEW ', foundNew, newFormValue);
        if (foundNew) {
          dtTypeValue = newFormValue;
        } else if (oldFOrmValue) {
          for (let val of oldFOrmValue) {
            if (val['_id']) {
              dtTypeValue.push(val['_id']);
            } else if (typeof val != 'object') {
              dtTypeValue.push(val);
            }
          }
        }

        //to get common data as well
        // if (!dtTypeValue.includes('00000000')) dtTypeValue.push('00000000');

        this.apiInput.filter['resourceId'] = resourceId || [];
        this.apiInput.filter['sourceFilter'] = sourceFilter || '';
        this.apiInput.filter['source'] = source || '';
        if (
          matchingType12 &&
          (matchingType12.dbConfig?.collectionType ||
            matchingType12.key == 'consumptions')
        )
          this.apiInput.filter['typeId'] = dtTypeValue;
        this.apiInput.filter['parameterId'] = parameterId;
      }

      this.apiInput['fDbType'] = constObj['fDbType'];

      if (filter != '') {
        this.apiInput.filter['filter'] = filter;
      }
      let uniqueCode =
        this.commonService.getGlobalFormValue()['oldValue']?.commonForm1
          ?.uniquecode;
      if (
        matchingType12Object &&
        matchingType12Object?.relation?.source == 'devices'
      ) {
        switch (uniqueCode) {
          case 'UT_GAUG3620':
            this.apiInput['fDbType'] = 2;
            break;
          case 'UT_LINE9007':
            this.apiInput['fDbType'] = 1;
            break;
          case 'UT_PIE 2861':
            this.apiInput['fDbType'] = 0;
            break;
          case 'UT_CARD2392':
            this.apiInput['fDbType'] = 2;
            break;
          case 'UT_PICT3655':
            this.apiInput['fDbType'] = 2;
            break;
          default:
            this.apiInput['fDbType'] = constObj['fDbType'];
            break;
        }
      }

      this.apiInput['projection'] = constObj['projection'];
      if (this.apiInput['projection'] == 0) {
        delete this.apiInput.filter['parameterId'];
      }
      // this.isError = false;
      this.isLoading = true;
      this.backendService.readParams(this.apiInput).subscribe(
        (result: any) => {
          //storing total count of items from read result
          console.log('THIS IS LOG', result);

          this.totalCount = result?.body?.data[0]?.paginator;
          // if (this.totalCount) this.showSeeMore = this.totalCount > 6;

          if (this.element.fType != 7) {
            if (this.totalCount != null && this.dropdownValue?.length > 0) {
              this.showSeeMore =
                this.totalCount + this.dropdownValue?.length > 6;
            } else if (
              this.totalCount == null &&
              this.dropdownValue?.length > 0
            ) {
              this.showSeeMore = this.dropdownValue?.length > 6;
            } else if (
              (this.dropdownValue?.length == 0 ||
                this.dropdownValue == undefined) &&
              this.totalCount != null
            ) {
              this.showSeeMore = this.totalCount > 6;
              console.log('intoto', this.dropdownValue, this.totalCount);
            }
          } else {
            this.showSeeMore = this.totalCount != null && this.totalCount > 5;
          }

          //check if we got the list data
          //Here listTable has the data that is shown inside valueOptions
          if (result.body.data && result?.body?.data[0]?.listTable != null) {
            //map valueOptions from the response
            result.body.data[0].listTable =
              result?.body?.data[0]?.listTable.map(
                (item: { _id: any; [key: string]: any }) => {
                  if (item._id) {
                    // Find the key that is not `_id`
                    const otherKey = Object.keys(item).find(
                      (key) => key !== '_id',
                    );
                    const labelValue = otherKey ? item[otherKey] : 'name';

                    return {
                      key: item[this.keyToMap],
                      // key:item['key'],
                      oldKey: item['key'],
                      _id: item[this.keyToMap],
                      label: labelValue, // Use the dynamically found key's value as `label`
                    };
                  } else {
                    // If `_id` is missing, return item as-is or handle it differently
                    return item;
                  }
                },
              );

            //assign valueOptions
            let results: any = result.body?.data[0].listTable;
            console.log(
              'finalresultsbefore',
              element.valueOptions,
              result.body.data[0].listTable,
            );

            //concat existing and result
            let valueOptionKeys = [];
            let existingValOptions = structuredClone(element.valueOptions);
            if (existingValOptions && existingValOptions.length > 0) {
              valueOptionKeys = results?.map((item: any) => item?.key);
            }
            if (existingValOptions && existingValOptions.length > 0) {
              for (let option of existingValOptions) {
                if (
                  option.key != undefined &&
                  !valueOptionKeys.includes(option.key)
                ) {
                  // option = { ...option, oldKey: option.key}
                  results.push(option);
                }
              }
            }
            console.log('finalresults', results);
            // element.valueOptions = result.result.data.listTable; concatinating below instead of just assigning
            element.valueOptions = results;

            //stores the _id or key, the ids that are stored in db
            this.ids = result.body?.data[0].listTable.map((item: any) => {
              return item[this.keyToMap];
            });
          } else {
            // element.valueOptions = []; //not empyting valueoptions here because selected data might be already present
            this.isLoading = false;
            this.isDropdownLoaded = true;
            this.isError = true;
          }
          //filtering unselected options
          this.unselectedOptions = this.getUnselectedOptions();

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
  // sortValueOptions(valueOptions: any, fValue: string[]): any {
  //   valueOptions = structuredClone(valueOptions);
  //   return valueOptions.slice().sort((a: any, b: any) => {
  //     const indexA = fValue.indexOf(a.key);
  //     const indexB = fValue.indexOf(b.key);

  //     // If both are in fvalue, maintain their relative order in fvalue
  //     if (indexA !== -1 && indexB !== -1) {
  //       return indexA - indexB;
  //     }

  //     // If only a is in fvalue, it comes first
  //     if (indexA !== -1) {
  //       return -1;
  //     }

  //     // If only b is in fvalue, it comes first
  //     if (indexB !== -1) {
  //       return 1;
  //     }

  //     // Otherwise, maintain original order
  //     return 0;
  //   });
  // }
  findOldKey(valueOptions: any, id: any) {
    // Try to find matching item by _id, key, or oldKey
    const foundItem = valueOptions.find(
      (item: any) => item._id === id || item.key === id || item.oldKey === id,
    );

    return foundItem?.oldKey || null;
  }
  //this is called on selection change event in mat-select
  selectionChange(event: MatSelectChange, dropdown: FieldInterface) {
    //if the dropdown is of multiple select and idFvalue is null , then set to blank array
    if (
      (this.element.fType == 16 ||
        this.element.fType == 6 ||
        this.element.fType == 8 ||
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_STRING'] ||
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER'] ||
        this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) &&
      this.idFvalue == undefined
    ) {
      this.idFvalue = [];
    }

    //change the value type
    if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']) {
      if (Array.isArray(event.value)) {
        event.value = event.value.map((str) => parseInt(str, 10));
      }
    } else if (this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']) {
      if (Array.isArray(event.value)) {
        event.value = event.value.map((str) => parseFloat(str));
      }
    }

    //set the idFvalue to the select dropdown state
    this.idFvalue = event.value;
    console.log('recalc', this.idFvalue);
    //handles condition and inserts correct value in idFvalue array
    if (Array.isArray(this.idFvalue)) {
      this.idFvalue = this.idFvalue.map((key: any) => {
        const value: any = this.getObjectById(key);
        console.log('recalc value', value, key);
        return value[this.keyToMap];
      });
    }

    if (this.element.valueType == REV_VALUETYPE_ENUM['BOOLEAN']) {
      this.idFvalue = JSON.parse(this.idFvalue);
    }

    this.element.fValue = event.value;
    let tempValOp = event.value;
    if (typeof event.value === 'string') {
      const findValOp = this.element.valueOptions?.find(
        (valOp) => valOp[this.keyToMap] === event.value,
      );
      if (findValOp) {
        tempValOp = { [this.keyToMap]: tempValOp };
        if (findValOp.name) {
          tempValOp['name'] = findValOp.name;
        } else if (findValOp.label) {
          tempValOp['label'] = findValOp.label;
        }
      }
    } else if (typeof event.value === 'object' && Array.isArray(event.value)) {
      tempValOp = [...event.value];
      for (let val = 0; val < tempValOp.length; val++) {
        const findValOp = this.element.valueOptions?.find(
          (valOp) => valOp[this.keyToMap] === tempValOp[val],
        );
        console.log('Find val in dropdown is here ', findValOp);
        if (findValOp) {
          tempValOp[val] = { [this.keyToMap]: tempValOp[val] };
          if (findValOp.name) {
            tempValOp[val]['name'] = findValOp.name;
          } else if (findValOp.label) {
            tempValOp[val]['label'] = findValOp.label;
          }
        }
      }
    }
    console.log(
      'Value before emit is here ',
      tempValOp,
      this.idNameMap,
      this.element.fValue,
    );
    this.valueChange.emit({ value: tempValOp, key: this.element.key });
    this.commonService.setTableCardValueChanges({
      type: 'tableChange',
      name: tempValOp.label,
      _id: tempValOp._id,
      key: tempValOp._id,
      label: tempValOp.label,
      elementId: this.element._id,
    });
    //ngModel is binded on this
    this.dropdownValue = this.element.fValue;

    //recalculating the id label map
    if (
      (this.element.fType != 4 &&
        this.element.fType != 16 &&
        (Array.isArray(this.element.fValue) || this.element.fValue == null)) ||
      this.element.fType == 9 ||
      this.element.fType == 7
    ) {
      this.idNameMap = {};
      this.fieldKey = this.findOldKey(
        this.element.valueOptions,
        this.element.fValue,
      );
      this.element.valueOptions?.forEach((item: any) => {
        this.idNameMap[item[this.keyToMap]] = item.label || item.name;
      });
    } else if (this.element.fType == 4 || this.element.fType == 16) {
      this.idNameMap = {};
      this.element.valueOptions?.forEach((item: any) => {
        this.idNameMap[item.key] = item.label;
      });
    }

    //recalculating the fvaluecount
    if (this.element.fValue) this.fValueCount = this.element.fValue.length;
    if (
      (typeof this.element.fValue == 'string' ||
        typeof this.element.fValue == 'object') &&
      this.element.fValue != null
    ) {
      this.fValueCount = 1;
    }
    //recalculating the unselected options

    this.unselectedOptions = this.getUnselectedOptions();

    this.isDropdownValueArray = this.checkDropdownValueisArray();

    if (this.element.key) {
      if (HARDCODE_AFFECTED.hasOwnProperty(this.element.key)) {
        let uniqueCode =
          this.commonService.getGlobalFormValue()['oldValue']?.commonForm1
            ?.uniquecode;

        if (uniqueCode == 'UT_METE4043') {
          this.element.type = 'meterlog';
        } else if (uniqueCode == 'UT_MATR3483') {
          this.element.type = 'matrix';
        }
        switch (uniqueCode) {
          case 'UT_METE4043':
            this.element.type = 'meterlog';
            break;
          case 'UT_MATR3483':
            this.element.type = 'matrix';
            break;
          case 'UT_GAUG3620':
            this.element.type = 'gaugeWidget';
            break;
          case 'UT_METE4043':
            this.element.type = 'meterlog';
            break;
          case 'UT_LINE9007':
            this.element.type = 'lineWidget';
            break;
          case 'UT_PIE 2861':
            this.element.type = 'pieWidget';
            break;
          case 'UT_CARD2392':
            this.element.type = 'cardWidget';
            break;
          case 'UT_PICT3655':
            this.element.type = 'pictorialWidget';
            break;
          default:
            this.element.type = undefined;
            break;
        }
        this.commonService.setHardCodeAffected({
          changed: this.element.key,
          type: this.element.type,
          value: this.element.fValue,
          action: 'change',
          changedKey: this.element.key == 'flds1' ? this.fieldKey : null,
        });
      }
    }
    // console.log(
    //   'This is the dropdown current element',
    //   structuredClone(this.element),
    //   structuredClone(this.idFvalue)
    // );
    this.onChange(this.idFvalue);
  }
  isValidDropdownValue(value: any): boolean {
    return (
      value !== null &&
      value !== '' &&
      !(Array.isArray(value) && value.length === 0) &&
      !(
        typeof value === 'object' &&
        !Array.isArray(value) &&
        Object.keys(value || {}).length === 0
      )
    );
  }
  getObjectById(id: string) {
    console.log('recalcobj', id, this.element.valueOptions);
    let value = this.element.valueOptions?.find(
      (option: IValueOptions) => option['key'] == id,
    );
    if (value == undefined) {
      value = this.element.valueOptions?.find(
        (option: IValueOptions) => option['_id'] == id,
      );
    }
    return value;
  }

  //The writeValue() method updates the value of the custom form control and calls the onChange() callback function.
  writeValue(input: any) {
    console.log(
      'valueoptionsss',
      structuredClone(input),
      structuredClone(this.element.fValue),
      this.element.name,
      this.element,
    );
    this.element.fValue = input;
    this.fvalueCopy = structuredClone(input);

    //mapping id with name
    if (
      input &&
      Array.isArray(input) &&
      (this.element.fType == 8 || this.element.fType == 9)
    ) {
      this.idNameMap = {};
      if (input.length > 0 && typeof input[0] == 'object') {
        input.forEach((item: any) => {
          this.idNameMap[item[this.keyToMap]] = item.name || item.label;
        });
      } else {
        if (this.element.valueOptions) {
          this.element.valueOptions.forEach((item: any) => {
            this.idNameMap[item[this.keyToMap]] = item.name || item.label;
          });
        }
      }
      // this.setIdNameMapForTable(structuredClone(this.idNameMap));
    } else if (
      (input && Array.isArray(input) && this.element.fType == 16) ||
      this.element.fType == 4
    ) {
      this.idNameMap = {};

      if (
        this.element.valueOptions &&
        Array.isArray(this.element.valueOptions)
      ) {
        this.element.valueOptions?.forEach((item: any) => {
          this.idNameMap[item.key] = item.label || item.name;
        });
      }
    } else if (input && typeof input == 'object' && this.element.fType == 7) {
      let tempKeytomap = structuredClone(this.keyToMap);
      if (isNotPresent(input[this.keyToMap])) {
        tempKeytomap = 'key' as any;
      }
      this.idNameMap = {};
      // this.idNameMap[input[this.keyToMap]] = input.name;
      this.idNameMap[input[tempKeytomap]] = input.name
        ? input['name']
        : input['label'];
      // this.setIdNameMapForTable(structuredClone(this.idNameMap));
    }
    // else if(input && this.element.fType == 4){
    //   this.idNameMap = {}
    //   this.element.valueOptions?.forEach((item:any) => {
    //     this.idNameMap[item.key] = item.label
    //   });
    // }

    //if dropdown in multi-select
    if (input != null && typeof input === 'object') {
      console.log('testingValop', structuredClone(input), this.element.name);
      if (!this.isDropdownLoaded) {
        if (this.element.fType != 8 && this.element.fType == 7) {
          // this.element.valueOptions = [{ ...input, _id: input.key }];
          this.element.valueOptions = [
            {
              ...input,
              _id: input._id,
              oldKey: input.key,
              key: input._id,
              label: input.name || input.label,
            },
          ];
        } else {
          //fill valueOptions for type 8
          if (input.length > 0 && typeof input[0] == 'object') {
            this.element.valueOptions = input?.map((valueOption: any) => {
              return {
                _id: valueOption['_id'],
                oldKey: valueOption['key'],
                key: valueOption[this.keyToMap],
                label: valueOption['name'] || valueOption['label'],
              };
            });
          }
        }
      }

      if (this.element.fType != 8 && this.element.fType != 16) {
        // this.dropdownValue = input[this.keyToMap];
        let tempKeytomap = structuredClone(this.keyToMap);
        if (isNotPresent(input[this.keyToMap])) {
          tempKeytomap = 'key' as any;
        }
        this.dropdownValue = input[tempKeytomap];
        // this.dropdownValue = input['key'] ? input['key'] : input['_id'];
      } else if (
        this.element.fType != 8 &&
        this.element.fType != 16 &&
        this.element.fType == 7
      ) {
        console.log('writevaluessssin dropdo');
        let tempKeytomap = structuredClone(this.keyToMap);
        if (isNotPresent(input[this.keyToMap])) {
          tempKeytomap = 'key' as any;
        }
        // this.dropdownValue = input['key'] ? input['key'] : input['_id'];
        this.dropdownValue = input[tempKeytomap];
        // console.log('calculatedVlueaa',structuredClone(this.dropdownValue),structuredClone(input))
      } else if (this.element.fType == 16) {
        this.dropdownValue = input;
      } else {
        if (
          Array.isArray(input) &&
          input.length > 0 &&
          typeof input[0] == 'object'
        )
          this.dropdownValue = input.map((i: any) => i[this.keyToMap]);
        else {
          this.dropdownValue = structuredClone(this.element.fValue);
        }
      }
      this.unselectedOptions = this.getUnselectedOptions();
    } else {
      if (typeof input == 'number' && this.element.valueType != 2) {
        this.dropdownValue = input + '';
      } else {
        this.dropdownValue = input;
      }
      this.unselectedOptions = this.getUnselectedOptions();
    }
    if (this.element.valueType == 2) {
      this.element.fValue = parseFloat(this.element.value);
      input = parseFloat(input);
    }
  }
  setIdNameMapForTable(arg0: { [key: string]: string }) {
    this.valueChange.emit({
      value: arg0,
      key: this.element.key,
      idNameMap: this.idNameMap,
    });
    // this.commonService.setTableCardValueChanges({
    //   name: 'Logout',
    //   _id: '00057625',
    //   key: '00057625',
    //   label: 'Logout',
    // });
  }

  openSeeMoreModal(select: MatSelect) {
    select.close();

    //recalculating idnameMap
    if (
      ((Array.isArray(this.element.fValue) || this.element.fValue == null) &&
        this.element.fType == 8) ||
      this.element.fType == 9 ||
      this.element.fType == 7
    ) {
      this.idNameMap = {};
      this.element.valueOptions?.forEach((item: any) => {
        this.idNameMap[item[this.keyToMap]] = item.name || item.label;
      });
    } else if (this.element.fType == 4 || this.element.fType == 16) {
      this.idNameMap = {};
      this.element.valueOptions?.forEach((item: any) => {
        this.idNameMap[item.key] = item.label;
      });
    }

    const valueMap = new Map<any, any>();

    // this.fvalueCopy.forEach((item:any) => valueMap.set(item.key?item.key:item._id, item.label?item.label:item.name));
    // this.element.fValue.forEach((item:any) => valueMap.set(item.key?item.key:item._id, item.label?item.label:item.name));
    // console.log('mappppp',valueMap,valueMap.values(),this.fvalueCopy,this.element.fValue)

    //commenting for now
    // if (
    //   this.fvalueCopy?.length > 0 &&
    //   this.element?.fValue?.length > 0 &&
    //   arraysAreDifferent(this.fvalueCopy, this.element.fValue)
    // ) {
    //   if (this.fvalueCopy.length > 0 && typeof this.fvalueCopy[0] == 'object') {
    //     this.element.fValue = [
    //       ...this.fvalueCopy
    //         .slice(0, 6)
    //         .filter((item: any) => this.element.fValue.includes(item._id)),
    //       ...this.fvalueCopy.slice(6),
    //     ];
    //   }
    //   if (this.fvalueCopy.length > 0 && typeof this.fvalueCopy[0] == 'string') {
    //     this.element.fValue = [
    //       ...this.fvalueCopy
    //         .slice(0, 6)
    //         .filter((item: any) => this.element.fValue.includes(item)),
    //       ...this.fvalueCopy.slice(6),
    //     ];
    //   }
    // }

    //recalculating fvalueCount
    if (this.element.fValue) this.fValueCount = this.element.fValue.length;
    if (
      (typeof this.element.fValue == 'string' ||
        typeof this.element.fValue == 'number' ||
        typeof this.element.fValue == 'object') &&
      (this.element.fType == 7 || this.element.fType == 4) &&
      this.element.fValue != null
    )
      this.fValueCount = 1;
    let filter = '';
    if (this.element.fValue) {
      if (
        typeof this.element.fValue == 'object' &&
        (this.element.fType == 6 || this.element.fType == 7)
      ) {
        // this.apiInput.fields['listTable']['query'] +=
        //   `and _id ne '${this.element.fValue['key']}'`;
        console.log(
          'This is the fvalue for dropdown to be sent in getParams',
          this.element.fValue['_id'],
        );
        if (this.keyToMap == '_id')
          filter = `_id nin ['${
            this.element.fValue['_id']
              ? this.element.fValue['_id']
              : this.element.fValue['key']
          }'] `;
        else if (this.keyToMap == 'key')
          filter = `key nin ['${
            this.element.fValue['_id']
              ? this.element.fValue['_id']
              : this.element.fValue['key']
          }'] `;
        // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
      } else if (
        typeof this.element.fValue == 'string' &&
        this.element.fType == 7
      ) {
        // this.apiInput.fields['listTable']['query'] +=
        //   `and _id ne '${this.element.fValue['key']}'`;
        console.log(
          'This is the fvalue for dropdown to be sent in getParams',
          this.element.fValue,
        );
        if (this.keyToMap == '_id')
          filter = `_id nin ['${this.element.fValue}'] `;
        else if (this.keyToMap == 'key')
          filter = `key nin ['${this.element.fValue}'] `;
        // this.apiInput.fields.listTable.query += ` and _id nin ['${this.element.fValue['key']}'] `;
      } else if (
        Array.isArray(this.element.fValue) &&
        (this.element.fType == 8 ||
          this.element.fType == 9 ||
          this.element.fType == 16)
      ) {
        // this.element.fValue.forEach((item) => {
        //   this.apiInput.fields['listTable']['query'] +=
        //     ` and _id ne '${item._id}'`;
        // });
        console.log(
          'This is the fvalue for dropdown to be sent in getParams',
          this.element.fValue,
        );
        if (this.keyToMap == '_id') {
          filter = `_id nin [${this.element.fValue.map((item: any) => {
            return `'${item?._id || item?.key || item}'`;
          })}] `;
        } else if (this.keyToMap == 'key') {
          filter = `key nin [${this.element.fValue.map((item: any) => {
            return `'${item._id}'`;
          })}] `;
        }
      }
    }
    let isGetParam =
      this.element.key &&
      GETPARAMS_API[this.element.key] &&
      GETPARAMS_API[this.element.key]['dbConfig.source'] ==
        this.element.dbConfig?.source;
    if (filter != '' && isGetParam) {
      this.apiInput.filter['filter'] = filter;
    }
    let data = {
      fValueCopy: this.fvalueCopy,
      fValueMap: this.idNameMap,
      fValue: this.element.fValue,
      fType: this.element.fType,
      fValueCount: this.fValueCount,
      valueOptions: this.element.valueOptions,
      apiInput: this.apiInput,
      isMultiple: this.isMultiple,
      totalCount: this.totalCount,
      key: this.element.key,
      dbConfig: this.element.dbConfig?.source,
      queryKey: this.element.relation?.queryKey || 'key',
    };
    console.log('This is the data being passed to the seemore component', data);
    if (!this.magicModeEnabled || this.inMagicModal) {
      // element['collection'] = this.collection;
      const openDialog = this.dialog.open(SeeMoreModalComponent, {
        // height: '75vh',
        // width: '60vw',
        height: '75vh',
        width: '75vw',
        data: data,
      });

      openDialog.afterClosed().subscribe((result) => {
        if (result != null) {
          console.log('final data in dropdown', result);

          //change the value type
          if (
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_INTEGER']
          ) {
            if (Array.isArray(result.returnData)) {
              result.returnData = result.returnData.map((str: any) =>
                parseInt(str, 10),
              );
            }
          } else if (
            this.element.valueType == REV_VALUETYPE_ENUM['ARRAY_OF_FLOAT']
          ) {
            if (Array.isArray(result.returnData)) {
              result.returnData = result.returnData.map((str: any) =>
                parseFloat(str),
              );
            }
          }
          console.log('final data in dropdown after', result);

          this.element.fValue = result.returnData;
          if (result.key != null) {
            this.fieldKey = result.key;
          }
          this.fvalueCopy = result.returnData;

          //adding new valueoptions without duplication
          if (this.element.valueOptions)
            this.element.valueOptions = this.mergeArraysWithoutDuplicates(
              this.element?.valueOptions,
              result.valueOptions,
            );
          this.dropdownValue = result.returnData;
          this.isDropdownValueArray = this.checkDropdownValueisArray();
          this.unselectedOptions = this.getUnselectedOptions();

          //recalculating idNameMap
          if (
            (this.element.fType != 4 &&
              this.element.fType != 16 &&
              (Array.isArray(this.element.fValue) ||
                this.element.fValue == null)) ||
            this.element.fType == 9 ||
            this.element.fType == 7
          ) {
            this.idNameMap = {};
            this.element.valueOptions?.forEach((item: any) => {
              this.idNameMap[item[this.keyToMap]] = item.name || item.label;
            });
          } else if (this.element.fType == 4 || this.element.fType == 16) {
            this.idNameMap = {};
            this.element.valueOptions?.forEach((item: any) => {
              this.idNameMap[item.key] = item.label;
            });
          }

          // this.idFvalue={key:result,label:"STS Slave 1"}
          // this.element.valueOptions?.push({key:result,name:"STS Slave 1",_id:result})
          this.element = structuredClone(this.element);
          this.element = { ...this.element };
          if (this.element.key) {
            if (HARDCODE_AFFECTED.hasOwnProperty(this.element.key)) {
              let uniqueCode =
                this.commonService.getGlobalFormValue()['oldValue']?.commonForm1
                  ?.uniquecode;

              if (uniqueCode == 'UT_METE4043') {
                this.element.type = 'meterlog';
              } else if (uniqueCode == 'UT_MATR3483') {
                this.element.type = 'matrix';
              }
              switch (uniqueCode) {
                case 'UT_METE4043':
                  this.element.type = 'meterlog';
                  break;
                case 'UT_MATR3483':
                  this.element.type = 'matrix';
                  break;
                case 'UT_GAUG3620':
                  this.element.type = 'gaugeWidget';
                  break;
                case 'UT_METE4043':
                  this.element.type = 'meterlog';
                  break;
                case 'UT_LINE9007':
                  this.element.type = 'lineWidget';
                  break;
                case 'UT_PIE 2861':
                  this.element.type = 'pieWidget';
                  break;
                case 'UT_CARD2392':
                  this.element.type = 'cardWidget';
                  break;
                case 'UT_PICT3655':
                  this.element.type = 'pictorialWidget';
                  break;
                default:
                  this.element.type = undefined;
                  break;
              }
              this.commonService.setHardCodeAffected({
                changed: this.element.key,
                type: this.element.type,
                value: result.returnData,
                action: 'change',
                // changedKey:
                //   this.element.key == 'flds1'
                //     ? this.element.tempfValue?.key
                //     : '',
                changedKey:
                  this.fieldKey != null && this.element.key == 'flds1'
                    ? this.fieldKey
                    : null,
              });
            }
          }

          this.onChange(result.returnData);
          this.valueChange.emit({
            value: result.returnData,
            key: this.element.key,
          });
          // this.commonService.setTableCardValueChanges({
          //   name: 'Logout',
          //   _id: '00057625',
          //   key: '00057625',
          //   label: 'Logout',
          // });

          console.log(
            'editableseditableseditables ',
            this.tableInput,
            this.element.affectee,
          );
          if (this.tableInput !== undefined) {
            for (let aff of this.element?.affectee || []) {
              if (
                !!aff &&
                !!aff.action &&
                (aff.action as any).includes(AFFECTED_ACTION['onChange'])
              ) {
                this.commonService.setTableCardValueChanges({
                  id: this.rowId,
                  aff: aff,
                  element: {
                    key: this.element.key,
                    valueOptions: this.element.valueOptions,
                  },
                });
                // this.commonService.setApplyAffectee(aff);
              }
            }
          }
        }
        if (result == null || result == undefined) {
        }
      });
    }
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: any) {}

  //used for some mat-icon??
  setValue(value: any) {
    this.element.fValue = value;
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
  filterOptions(event: MouseEvent): any {
    const query = this.searchQuery.toLowerCase();

    // Ensure that valueOptions exists before trying to filter
    if (this.element.valueOptions && this.searchQuery != '') {
      // Filter options based on the search query
      this.filteredOptions = this.element.valueOptions.map((option: any) => {
        const matches = option.label.toLowerCase().includes(query);

        // Set the 'hidden' property to true for non-matching options
        return {
          ...option,
          hidden: !matches,
        };
      });
    } else if (this.searchQuery == '') {
      this.filteredOptions = this.filteredOptions.map((option: any) => {
        return {
          ...option,
          hidden: false,
        };
      });
    }
  }

  inputClicked(event: MouseEvent) {
    event.preventDefault();
    event.stopPropagation();
  }

  //for search in dropdown
  onClose() {
    this.searchQuery = '';
    //clearing filters on options
    if (this.filteredOptions && Array.isArray(this.filteredOptions))
      this.filteredOptions = this.filteredOptions?.map((option: any) => {
        return {
          ...option,
          hidden: false,
        };
      });
    if (this.tableInput !== undefined) {
      for (let aff of this.element?.affectee || []) {
        if (
          !!aff &&
          !!aff.action &&
          (aff.action as any).includes(AFFECTED_ACTION['onChange'])
        ) {
          this.commonService.setTableCardValueChanges({
            id: this.rowId,
            type: 'affected',
            aff: aff,
            element: {
              key: this.element.key,
              valueOptions: this.element.valueOptions,
            },
          });
          // this.commonService.setApplyAffectee(aff);
        }
      }
    }
  }

  getUnselectedOptions(): any[] {
    if (!this.dropdownValue) return this.element.valueOptions || [];

    const selectedKeys = Array.isArray(this.dropdownValue)
      ? this.dropdownValue
      : [this.dropdownValue];
    if (
      (this.element.fType == 4 &&
        this.element.valueType != REV_VALUETYPE_ENUM['BOOLEAN']) ||
      this.element.fType == 16
    ) {
      let options: any = [];
      if (
        this.element.valueOptions &&
        Array.isArray(this.element.valueOptions)
      ) {
        options = this.element.valueOptions;
      }
      if (typeof selectedKeys[0] == 'string') {
        return options.filter(
          (opt: any) => !selectedKeys.includes(String(opt[this.keyToMap])),
        );
      } else {
        return options.filter(
          (opt: any) => !selectedKeys.includes(opt[this.keyToMap]),
        );
      }
    } //for boolean
    else if (
      this.element.fType == 0 ||
      this.element.valueType == REV_VALUETYPE_ENUM['BOOLEAN']
    ) {
      if (typeof selectedKeys[0] == 'boolean') {
        let options: any = [];
        if (
          this.element.valueOptions &&
          Array.isArray(this.element.valueOptions)
        ) {
          options = this.element.valueOptions;
        }
        return options.filter(
          (opt: any) => !selectedKeys.includes(Boolean(opt[this.keyToMap])),
        );
      } else if (typeof selectedKeys[0] == 'string') {
        let options: any = [];
        if (
          this.element.valueOptions &&
          Array.isArray(this.element.valueOptions)
        ) {
          options = this.element.valueOptions;
        }
        return options.filter(
          (opt: any) => !selectedKeys.includes(String(opt[this.keyToMap])),
        );
      } else {
        return [];
      }
    } else {
      // console.log("At this point in dropdown")
      let options: any = [];
      if (
        this.element.valueOptions &&
        Array.isArray(this.element.valueOptions)
      ) {
        options = this.element.valueOptions;
      }

      return options.filter(
        (opt: any) => !selectedKeys.includes(opt['_id'] || opt['key']),
      );
    }
  }

  getOptionLabel(optionKey: string | null): string {
    if (!optionKey) return '';
    const option = this.element.valueOptions?.find(
      (opt) => opt[this.keyToMap] === optionKey,
    );
    return option?.label || option?.name || '';
  }

  checkDropdownValueisArray(): boolean {
    return Array.isArray(this.dropdownValue);
  }
  onTouched: any = () => {};

  isEditable() {
    return (this.element.edit && !this.element.edit.isEditable) as boolean;
  }
  hasAccess() {
    const navbarFieldsData = this.commonService?.getNavbarFieldsData();
    // 🔄 Find related modals for each source
    const roleId = this.commonService?.getUserCredentials().roleId;
    const relatedModal = navbarFieldsData?.find(
      (field: any) => field.key === this.element.relation?.source,
    );
    // console.log("THis is the element in dropdown access check", this.element,relatedModal, navbarFieldsData)

    if (
      relatedModal &&
      relatedModal.accessControl &&
      !relatedModal?.access['updt']?.includes(roleId)
    ) {
      this.element.disabled_tooltip = `Access Forbidden.`;

      return false;
    } else if (
      this.element.accessControl &&
      !this.element.access['updt'].includes(roleId)
    ) {
      this.element.disabled_tooltip = `This field is non-editable`;

      return false;
    }

    if (!this.element.edit?.isEditable) {
      this.element.disabled_tooltip = `This field is non-editable`;
      return false;
    }
    // console.log('This field does not have access', relatedModal);
    return true;
  }
  mergeArraysWithoutDuplicates<T extends { key: any }>(
    arr1: T[],
    arr2: T[],
  ): T[] {
    const map = new Map<any, T>();
    for (const item of arr1) {
      map.set(item.key, item);
    }
    for (const item of arr2) {
      map.set(item.key, item);
    }
    return Array.from(map.values());
  }

  startLoader() {
    if (
      this.element.fType == 6 ||
      this.element.fType == 7 ||
      this.element.fType == 8 ||
      this.element.fType == 9
    ) {
      this.isLoading = true;
      this.isDropdownLoaded = false;
      this.showSeeMore = false;
      console.log('loader true');
    }
  }

  clearSelection(event: Event) {
    event.stopPropagation();
    this.dropdownValue = null;
    this.element.fValue = null;
    this.idFvalue = null;
    this.onChange(null);

    //reset dropdown
    this.fValueCount = 0;
    this.dropDownApiLimit = 6;

    this.fvalueCopy = null;
    this.idNameMap = {};
    // this.element.valueOptions = [];

    //-----------------------
    this.isDropdownValueArray = this.checkDropdownValueisArray();

    this.valueChange.emit({
      value: null,
      key: this.element.key,
    });

    this.elementChanged();
    if (this.element.key) {
      if (HARDCODE_AFFECTED.hasOwnProperty(this.element.key)) {
        let uniqueCode =
          this.commonService.getGlobalFormValue()['oldValue']?.commonForm1
            ?.uniquecode;

        if (uniqueCode == 'UT_METE4043') {
          this.element.type = 'meterlog';
        } else if (uniqueCode == 'UT_MATR3483') {
          this.element.type = 'matrix';
        }
        switch (uniqueCode) {
          case 'UT_METE4043':
            this.element.type = 'meterlog';
            break;
          case 'UT_MATR3483':
            this.element.type = 'matrix';
            break;
          case 'UT_GAUG3620':
            this.element.type = 'gaugeWidget';
            break;
          case 'UT_METE4043':
            this.element.type = 'meterlog';
            break;
          case 'UT_LINE9007':
            this.element.type = 'lineWidget';
            break;
          case 'UT_PIE 2861':
            this.element.type = 'pieWidget';
            break;
          case 'UT_CARD2392':
            this.element.type = 'cardWidget';
            break;
          case 'UT_PICT3655':
            this.element.type = 'pictorialWidget';
            break;
          default:
            this.element.type = undefined;
            break;
        }
        console.log('This is the key which is being cleared', this.element);
        this.commonService.setHardCodeAffected({
          changed: this.element.key,
          type: this.element.type,
          value: null,
          action: 'change',
        });
      }
    }
  }
}
