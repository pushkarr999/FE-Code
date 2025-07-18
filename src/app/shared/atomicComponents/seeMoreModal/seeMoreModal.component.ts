import { Component, Inject, SimpleChanges, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ADD_SIDEBAR_PER_VIEW,
  GETPARAMS_API,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { FilterComponent } from '../filter/filter.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';

@Component({
  selector: 'app-see-more-modal',
  templateUrl: './seeMoreModal.component.html',
  styleUrls: ['./seeMoreModal.component.scss'],
})
export class SeeMoreModalComponent {
  @ViewChild('searchBar') searchBar!: FilterComponent; //Child reference for filter component
  groupByPaginationSubscription!: Subscription;
  getSearchTextSubscription!: Subscription;
  collectionTitle!: string;
  selectedCountAfterSearch: number = 0;
  globalCheckboxValue: boolean = false;
  constructor(
    private router: Router,
    private backendService: BackendService,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<SeeMoreModalComponent>,
    private activatedRoute: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private snackBar: MatSnackBar,
  ) {}

  displayedColumns: string[] = ['check'];
  hoveredRow: any;

  activepage: number = 1;
  searchText: string = '';
  itemsPerpage: number = 20;

  // pageConcatLimit: number = 1
  isInitialized: number = 0; //used to check for pushing items only once after getData()
  isMultiple: boolean = false;
  apiCallCount: number = 0;
  concatFlag: boolean = false; // to determine wether to concat the data with selected items or overwrite data from api
  fValueCount: number = 0;
  seeMoreApiLimit: number = 0; //to limit api data due to already selected items
  shouldCallApi: number = 0; //to determine wether to call api or not based on fvalueCount
  pageStore: any = {}; //to store each new page

  isLoading: boolean = false;
  singleSelected: boolean = false;
  singleSelectedElement: any;
  singleSelectedID: string = '';
  typeCollection = '';
  selectedItems: any[] = [];
  valueopt: any[] = [];

  page_element: FieldInterface & { page_type: string } = {
    // fValue: 1,
    // itemPerPage: this.itemsPerpage,
    // pageNumber: this.activepage,
    page_type: 'modal',
  };

  filterElement: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    placeHolder: 'Fields',
    page_type: 'modal',
    fValue: '',
  };

  chipElement: FieldInterface = {
    fValue: '0 Selected',
    valRepresentation: 8,
    1240: {
      visibility: 2,
    },
  };

  closeButtonPolicy: { [key: string]: any } = {
    '1240': {
      theme: {
        width: '22px !important',
        height: '22px !important',
        color: '#6C757D',
        '--button-background-color': 'var(--modal-header-color)',
        // '--button-hover-color': '#DEE2E6',
        // '--button-click-color': '#CED4DA',
      },
      // theme: {
      //   'background-color': '#282B2E',
      //   color: 'red',
      //   'margin-right': '1rem',
      // },
      valRepresentation: 2,
      fIcon: 'modalcross',
      name: '',
      visibility: 1,
      isVisible: true,
      edit: { isEditable: true },
      stroke: false,
      white: true,
      elementType: 11,
    },
    edit: { isEditable: true },
    // name: '',
  };

  addBtn = {
    1240: {
      name: 'Select',
      isVisible: true,
      valRepresentation: 2,
      fIcon: 'selectSvg',
      edit: { isEditable: true },
      key: 'fields.addResource',
      _id: '00000000',
      fieldviews_id: '00000000',
      theme: {
        // border: '#326EE9 1px solid !important',
        // 'margin-left': '24px',
        width: '76px !important',
        height: '32px !important',
        'border-radius': '4px !important',
        'font-family': 'Poppins',
        stroke: '#fff !important',
        color: '#fff !important',
        background: 'var(--primary-color) !important',
      },
      // name: 'Select',
    },
    name: 'Select',
    // cta: {
    //   click: {
    //     type: 1,
    //     detail: {
    //       url: 'addResource',
    //       view: 'detail',
    //       data: {
    //         params: {
    //           resourceId: 'addResource',
    //           collection: 'devices',
    //         },
    //       },
    //     },
    //   },
    // },
    edit: { isEditable: true },
    key: 'fields.addResource',
    _id: '00000000',
    fieldviews_id: '00000000',
  };
  dataSource: any = [];

  ngOnInit() {
    this.fValueCount = this.data.fValueCount;
    if (this.data?.fType == 7 && this.data.fValue != null) {
      if (typeof this.data?.fValue == 'object') {
        this.data.fValue = this.data.fValue['_id'];
      }
    }
    if (this.data.fValue == null) this.fValueCount = 0;
    this.selectedCountAfterSearch = this.fValueCount;
    this.chipElement.fValue = `${this.fValueCount} Selected `;
    this.seeMoreApiLimit =
      this.itemsPerpage - (this.fValueCount % this.itemsPerpage);
    this.shouldCallApi = Math.floor(this.fValueCount / this.itemsPerpage) + 1;
    this.isMultiple = this.data.isMultiple;

    // if (!this.data['isFieldList']) {
    //   this.displayedColumns.push('name');
    // } else {
    // this.displayedColumns.push('name');
    //   this.displayedColumns.push('key');
    // }

    if (
      (this.data.fType == 7 || this.data.fType == 8) &&
      this.data.queryKey == 'key'
    ) {
      this.displayedColumns.push('name');
      this.displayedColumns.push('key');
    } else if (
      this.data.fType == 4 ||
      this.data.fType == 16 ||
      ((this.data.fType == 7 || this.data.fType == 8) &&
        this.data.queryKey == '_id')
    ) {
      this.displayedColumns.push('name');
      this.displayedColumns.push('_id');
    }
    // if(this.data.ftype == 4 || this.data.ftype == 16){
    //   this.displayedColumns.push('label');
    //   this.displayedColumns.push('key');
    // }
    this.getSearchTextSubscription = this.commonService
      .getResourceModalSearchListener()
      .subscribe((result) => {
        this.searchText = result;
        this.filterElement['fValue'] = this.searchText;
        //resetting active page
        this.dataSource = [];
        this.activepage = 1;
        this.getTableData();
      });

    this.getTableData();

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((pdata: { page: number; group: any }) => {
        this.dataSource = [];
        this.activepage = pdata.page;
        this.getTableData();
      });

    // //assigning selected data
    // if(this.data.fType == 7){
    //     // if(Array.isArray(this.data.fValue))
    //     // this.dataSource.push({_id:this.data.fValue.key, name:this.data.fValue.label, check:true});
    //     if(typeof(this.data.fValue)=='object'){
    //         this.dataSource = Object.entries(this.data.fValueMap).map(([key, value]) =>({ _id:key, name:value, check: true}))
    //     }
    // }
    // else if((this.data.fType == 8 || this.data.fType == 9) && Array.isArray(this.data.fValue)){
    // this.dataSource = Object.entries(this.data.fValueMap)
    // .filter(([id])=> this.data.fValue.includes(id))
    // .map(([key, value]) => ({
    //     _id: key,  // You can keep `key` as a string or convert it if needed
    //     name: value,
    //     check: true
    //   }));
    // }
  }

  ngAfterViewInit() {
    // this.element = structuredClone(this.element);
    // this.filterElement.fValue = this.searchText;
  }
  ngOnChanges(changes: SimpleChanges) {}

  getTableData() {
    console.log('logging data for getTableData', this.data);

    this.collectionTitle = this.data?.apiInput?.['collection']
      ? this.data?.apiInput?.['collection']
      : this.data?.['collection']
        ? this.data?.apiInput?.['collection']
        : 'Options';

    if (this.collectionTitle)
      this.collectionTitle =
        this.collectionTitle.charAt(0).toUpperCase() +
        this.collectionTitle.slice(1, this.collectionTitle.length);

    let dataa: any = [];

    let isGetParam =
      GETPARAMS_API[this.data.key] &&
      GETPARAMS_API[this.data.key]['dbConfig.source'] == this.data.dbConfig;
    //FOR SELECTION AND MULTIPLE SELECT
    if (this.data.fType == 4 || this.data.fType == 16) {
      let skipForSelection =
        (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
        this.itemsPerpage;

      if (this.data.fType == 16) {
        let trueItems: any = [];
        let falseItems: any = [];

        Object.entries(this.data.fValueMap).forEach(([key, value]) => {
          const item = {
            _id: key,
            name: value,
            key: key,
            check: this.data?.fValue?.map(String)?.includes(key.toString()),
          };
          if (item.check) {
            trueItems.push(item);
          } else {
            falseItems.push(item);
            dataa.push(item);
          }
        });

        //setting selected items
        if (trueItems && trueItems.length > 0 && this.isInitialized < 1) {
          // this.singleSelectedElement = this.dataSource[0]
          // this.singleSelectedID = this.singleSelectedElement._id
          // this.singleSelected = true
          this.selectedItems = trueItems;
        }

        //slicing to skip items for type 16
        if (this.shouldCallApi > this.activepage)
          falseItems = falseItems.slice(skipForSelection, falseItems.length);

        this.dataSource = [...trueItems, ...falseItems];
        if (this.shouldCallApi <= this.activepage) {
          this.dataSource = this.dataSource.slice(
            skipForSelection,
            falseItems.length + this.fValueCount,
          );
        }
      } else if (this.data.fType == 4) {
        let trueItems: any = [];
        let falseItems: any = [];

        Object.entries(this.data.fValueMap).forEach(([key, value]) => {
          const item = {
            _id: key,
            key: key,
            name: value,
            check: this.data?.fValue == key,
          };
          if (item.check) {
            trueItems.push(item);
          } else {
            falseItems.push(item);
            dataa.push(item);
          }
        });

        //setting selected items (think of a better condition)
        if (trueItems && trueItems.length > 0 && this.isInitialized < 1) {
          this.singleSelectedElement = trueItems[0];
          this.singleSelectedID = this.singleSelectedElement._id;
          this.singleSelected = true;
          this.selectedItems.push(this.singleSelectedElement);
        }

        //slicing to skip items for type 4
        if (this.shouldCallApi >= this.activepage)
          falseItems = falseItems.slice(skipForSelection, falseItems.length);
        this.dataSource = [...trueItems, ...falseItems];
        if (this.shouldCallApi <= this.activepage) {
          this.dataSource = this.dataSource.slice(
            skipForSelection,
            falseItems.length + this.fValueCount,
          );
        }
      }

      //limiting selection types data source to itemPerPage
      if (this.data.fType == 4 || this.data.fType == 16) {
        // this.dataSource = data.slice(skipForSelection,data.length)selectedItems
        this.dataSource = this.dataSource.slice(0, this.itemsPerpage);
      }

      //attempting to filter using searchtext
      if (this.searchText) {
        //as datasource contains skipped items, adding all values back from valueoptions
        this.dataSource = Object.keys(this.data.fValueMap).map((key) => {
          const existingCheckData = this.dataSource.find(
            (item: any) => item._id == key,
          );
          return {
            _id: key,
            name: this.data.fValueMap[key],
            check: existingCheckData ? existingCheckData.check : false,
          };
        });
        //search results
        this.dataSource = this.dataSource.filter((item: any) =>
          item.name.toLowerCase().includes(this.searchText.toLowerCase()),
        );

        this.page_element = {
          fValue: this.dataSource.length,
          pageNumber: this.activepage,
          itemPerPage: this.itemsPerpage,
          page_type: 'modal',
        };
        //adding limit and skip for search results
        this.dataSource = this.dataSource.slice(
          skipForSelection,
          skipForSelection + this.itemsPerpage,
        );
        this.dataSource = this.dataSource.slice(0, this.itemsPerpage);
      } else {
        //if no search then behave as normal
        //setting paginator data for selection types
        this.page_element = {
          fValue: this.data.valueOptions.length,
          itemPerPage: this.itemsPerpage,
          pageNumber: this.activepage,
          page_type: 'modal',
        };
      }
      // this.searchText = ''
      // this.activepage = 1
      skipForSelection = 0;

      //calcualting checkbox value based on selected items
      this.calculateCheckboxValue();
    }

    //load selected data based on active page for relational types
    if (this.shouldCallApi >= this.activepage) {
      //assigning selected data
      if (this.data.fType == 7) {
        // if(Array.isArray(this.data.fValue))
        // this.dataSource.push({_id:this.data.fValue.key, name:this.data.fValue.label, check:true});
        if (typeof this.data?.fValue == 'object' && this.data?.fValue != null) {
          this.dataSource = Object.entries(this.data.fValueMap)
            .filter(([key, value]) =>
              this.data.fValue.key
                ? key == this.data.fValue.key
                : key == this.data.fValue._id,
            ) // checking for both key or _id
            .map(([key, value]) => ({
              [this.data?.queryKey == 'key' ? 'key' : '_id']: key,
              name: value,
              check: true,
            }));

          //removing older query and setting proper query for changed fvalue

          if (!isGetParam) {
            const index =
              this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
            if (index !== -1) {
              this.data.apiInput.fields.listTable.query =
                this.data.apiInput.fields.listTable.query
                  .slice(0, index)
                  .trim(); // Trim to remove extra spaces if needed
            }
            //add new query for changed fvalue
            this.data.apiInput.fields.listTable.query += ` and ${
              this.data?.queryKey == 'key' ? 'key' : '_id'
            } nin ['${this.data.fValue?.key}'] `;
          }
        } else if (
          typeof this.data?.fValue == 'string' &&
          this.data?.fValue != null &&
          this.data.fValue != ''
        ) {
          let key = this.dataSource.push({
            [this.data?.queryKey == 'key' ? 'key' : '_id']: this.data.fValue,
            name: this.data.fValueMap[this.data.fValue],
            check: true,
          });

          //removing older query and setting proper query for changed fvalue

          if (!isGetParam) {
            const index =
              this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
            if (index !== -1) {
              this.data.apiInput.fields.listTable.query =
                this.data.apiInput.fields.listTable.query
                  .slice(0, index)
                  .trim(); // Trim to remove extra spaces if needed
            }
            //add new query for changed fvalue
            this.data.apiInput.fields.listTable.query += ` and ${
              this.data?.queryKey == 'key' ? 'key' : '_id'
            } nin ['${this.data?.fValue}'] `;
          }
        }
        //setting selected data & pushing to selected items
        if (
          this.dataSource &&
          this.dataSource.length > 0 &&
          this.apiCallCount == 0
        ) {
          this.singleSelectedElement = this.dataSource[0];
          this.singleSelectedID = this.singleSelectedElement._id;
          this.singleSelected = true;
          this.selectedItems.push(this.singleSelectedElement);
        }
      } else if (
        (this.data.fType == 8 || this.data.fType == 9) &&
        Array.isArray(this.data?.fValue)
      ) {
        if (typeof this.data.fValue[0] == 'string') {
          this.dataSource = Object.entries(this.data.fValueMap)
            .filter(([key, value]) => this.data.fValue.includes(key))
            .map(([key, value]) => ({
              _id: key,
              name: value,
              check: true,
            }));
          console.log(
            'This is the data in seemoremodal',
            structuredClone(this.data),
          );
          //removing older query and setting proper query for changed fvalue
          if (!isGetParam) {
            const index =
              this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
            if (index !== -1) {
              this.data.apiInput.fields.listTable.query =
                this.data.apiInput.fields.listTable.query
                  .slice(0, index)
                  .trim(); // Trim to remove extra spaces if needed
            }
            // loop through using for each fvalue and add new query
            if (
              this.data?.fValue.map((id: any) => {
                return `'${id}'`;
              }).length > 0
            )
              this.data.apiInput.fields.listTable.query += ` and _id nin [${this.data?.fValue.map(
                (id: any) => {
                  return `'${id}'`;
                },
              )}] `;
          }
        } else {
          this.dataSource = Object.entries(this.data.fValueMap)
            .filter(([key, value]) =>
              this.data?.fValue.some((fValueObj: any) => fValueObj._id == key),
            )
            .map(([key, value]) => ({
              _id: key, // You can keep `key` as a string or convert it if needed
              name: value,
              check: true,
            }));
          console.log(
            'This is the data in seemoremodal',
            structuredClone(this.data),
          );
          //removing older query and setting proper query for changed fvalue
          if (!isGetParam) {
            const index =
              this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
            if (index !== -1) {
              this.data.apiInput.fields.listTable.query =
                this.data.apiInput.fields.listTable.query
                  .slice(0, index)
                  .trim(); // Trim to remove extra spaces if needed
            }
            // // loop through using for each fvalue and add new query
            // this.data.fValue.forEach((item:any) => {
            //   this.data.apiInput.fields.listTable.query += ` and _id ne '${item._id}' `
            // });
            if (
              this.data?.fValue.map((item: any) => {
                return `'${item._id}'`;
              }).length > 0
            )
            console.log("We are hereeeeeeeee", structuredClone(this.data))
              this.data.apiInput.fields.listTable.query += ` and _id nin [${this.data?.fValue.map(
                (item: any) => {
                  return `'${item._id}'`;
                },
              )}] `;
          }
        }

        // pushing to selected items (needs more thinking)
        if (
          this.dataSource &&
          this.dataSource.length > 0 &&
          this.apiCallCount == 0 &&
          this.selectedItems.length == 0
        ) {
          this.selectedItems = this.dataSource;
        }
      }

      if (
        this.data.fType == 7 ||
        this.data.fType == 8 ||
        this.data.fType == 9
      ) {
        //skipping items based on activepage
        let skipForSelectedItems =
          (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
          this.itemsPerpage;
        this.dataSource = this.dataSource.slice(
          skipForSelectedItems,
          skipForSelectedItems + this.itemsPerpage,
        );

        //limiting selected items to itemsPerPage
        if (this.dataSource && this.dataSource.length > this.itemsPerpage) {
          this.dataSource = this.dataSource.slice(0, this.itemsPerpage);
        }
      }

      //setting paginator element in case of showing only selected values, no api call
      this.page_element = {
        fValue: this.data.totalCount,
        itemPerPage: this.itemsPerpage,
        pageNumber: this.activepage,
        page_type: 'modal',
      };

      console.log('checking fvaluecount', this.data);
      // case if api is not called, passing data including count of selected elements to paginator
      if (this.data?.fValueCount >= this.itemsPerpage && this.data.fType == 8) {
        this.page_element.fValue = this.data.totalCount + this.data.fValueCount;
      }

      //filtering datasource for selected items based on search text
      if (this.searchText && this.searchText.length > 0) {
        this.dataSource = this.dataSource.filter((item: any) =>
          item.name?.toLowerCase().includes(this.searchText.toLowerCase()),
        );
        this.selectedCountAfterSearch = this.dataSource.filter(
          (item: any) => item.check == true,
        ).length;
      }

      this.calculateCheckboxValue();
    }

    //for calling api only after selected data is loaded
    if (
      this.shouldCallApi <= this.activepage &&
      this.data.fType != 4 &&
      this.data.fType != 16
    ) {
      // this.data.apiInput.fields.listTable.query += ' and state eq 0 '
      if (!isGetParam) {
        if (this.shouldCallApi == this.activepage) {
          this.data.apiInput.fields.listTable.limit = `listTable limit ${
            this.seeMoreApiLimit +
            (this.fValueCount - +this.selectedCountAfterSearch)
          }`;
        } else {
          this.data.apiInput.fields.listTable.limit = `listTable limit ${this.itemsPerpage}`;
        }
        let skip =
          (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
          this.itemsPerpage;
        // this.data.apiInput.fields.listTable.skip = `listTable skip ${ skip > 0 ? skip - this.selectedCountAfterSearch : skip }` //- this.fValueCount
        this.data.apiInput.fields.listTable.skip = `listTable skip ${
          this.shouldCallApi < this.activepage
            ? skip - this.selectedCountAfterSearch
            : 0
        }`;

        if (this.searchText && this.searchText.length > 0) {
          // this.dataSource = []
          this.data.apiInput.fields.listTable['search'] =
            `name regex '${this.searchText}'`;

          //resetting active page to 1 and removing skip from api input
          // this.activepage = 1
          // delete this.data.apiInput.fields.listTable.skip

          this.data.apiInput.fields.paginator.search =
            this.data.apiInput.fields.listTable.search;
        }
        this.isLoading = true;
        this.backendService.readv4(this.data.apiInput).subscribe(
          (result: any) => {
            console.log('!! response from read');
            if (
              result.result.data.listTable == null ||
              result.result.data.listTable == undefined
            ) {
              console.log('null response from read', this.dataSource);
              // this.dataSource = [];
              if (
                this.dataSource &&
                this.dataSource.length > 0 &&
                this.selectedCountAfterSearch > 0
              ) {
                // this.dataSource = []
              } else {
                this.dataSource = [];
              }
            } else {
              let tableData = result.result.data.listTable;
              //accumulating valueoptions from read data
              let keyToMap = this.data.queryKey || '_id';

              tableData.forEach((element: any) => {
                element['check'] = false;
                this.valueopt.push({
                  key: element[keyToMap],
                  _id: element[keyToMap],
                  oldKey: element['key'],
                  label: element.name,
                });
              });
              if (
                this.apiCallCount == 0 ||
                this.shouldCallApi >= this.activepage
              ) {
                //&& !this.searchText  //&& this.searchText == ''

                this.dataSource = this.dataSource.concat(tableData);
              } else {
                this.dataSource = tableData;
              }
            }
            // this.filterElement.fValue = 'sad';

            console.log('datainapi', result.result.data, this.data);

            this.page_element = {
              fValue:
                result.result.data.paginator + (this.data?.fValueCount ?? 0),
              itemPerPage: this.itemsPerpage,
              pageNumber: this.activepage,
              page_type: 'modal',
            };
            // this.element.fValue = result.result.data.listTable.length;

            this.isLoading = false;
            this.apiCallCount++;
            // this.searchText = ''

            // this.data.apiInput.fields.listTable['search'] = ''
            // this.data.apiInput.fields.paginator.search = this.data.apiInput.fields.listTable.search;
            delete this.data.apiInput.fields.listTable['search'];
            delete this.data.apiInput.fields.paginator['search'];

            //check for selected items and set check true if present
            this.calculateCheckboxValue();
          },
          (error: any) => {},
        );
      } else {
        this.getParams();
      }
    } else {
    }
    this.isInitialized++;

    //store page after everthing is loaded
  }

  getParams() {
    if (this.shouldCallApi == this.activepage) {
      this.data.apiInput.filter.limit =
        this.seeMoreApiLimit +
        (this.fValueCount - +this.selectedCountAfterSearch);
    } else {
      this.data.apiInput.filter.limit = this.itemsPerpage;
    }
    let skip =
      (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
      this.itemsPerpage;
    // this.data.apiInput.fields.listTable.skip = `listTable skip ${ skip > 0 ? skip - this.selectedCountAfterSearch : skip }` //- this.fValueCount
    this.data.apiInput.filter.skip =
      this.shouldCallApi < this.activepage
        ? skip - this.selectedCountAfterSearch
        : 0;

    if (this.searchText && this.searchText.length > 0) {
      // this.dataSource = []
      this.data.apiInput.filter['search'] = `name regex '${this.searchText}'`;

      //resetting active page to 1 and removing skip from api input
      // this.activepage = 1
      // delete this.data.apiInput.fields.listTable.skip
    }
    this.isLoading = true;
    this.backendService.readParams(this.data.apiInput).subscribe(
      (result: any) => {
        console.log('!! response from read');
        if (
          result.body.data[0].listTable == null ||
          result.body.data[0].listTable == undefined
        ) {
          console.log('null response from read', this.dataSource);
          // this.dataSource = [];
          if (
            this.dataSource &&
            this.dataSource.length > 0 &&
            this.selectedCountAfterSearch > 0
          ) {
            // this.dataSource = []
          } else {
            this.dataSource = [];
          }
        } else {
          let tableData = result.body.data[0].listTable;
          //accumulating valueoptions from read data
          let keyToMap = this.data.queryKey || '_id';

          tableData.forEach((element: any) => {
            element['check'] = false;
            this.valueopt.push({
              key: element[keyToMap],
              _id: element[keyToMap],
              oldKey: element['key'],
              label: element.name,
            });
          });
          if (this.apiCallCount == 0 || this.shouldCallApi >= this.activepage) {
            //&& !this.searchText  //&& this.searchText == ''

            this.dataSource = this.dataSource.concat(tableData);
          } else {
            this.dataSource = tableData;
          }
        }
        // this.filterElement.fValue = 'sad';

        console.log('datainapis', result.body.data[0], this.data);

        this.page_element = {
          fValue: result.body.data[0].paginator + (this.data?.fValueCount ?? 0),
          itemPerPage: this.itemsPerpage,
          pageNumber: this.activepage,
          page_type: 'modal',
        };
        // this.element.fValue = result.result.data.listTable.length;

        this.isLoading = false;
        this.apiCallCount++;
        // this.searchText = ''

        // this.data.apiInput.fields.listTable['search'] = ''
        // this.data.apiInput.fields.paginator.search = this.data.apiInput.fields.listTable.search;
        delete this.data.apiInput.filter['search'];

        //check for selected items and set check true if present
        this.calculateCheckboxValue();
      },
      (error: any) => {},
    );
  }
  globalCheckboxClicked() {
    // Get the NEW desired state (opposite of current globalCheckboxValue)
    const newCheckState = !this.globalCheckboxValue;

    console.log(
      'This is the data source now',
      structuredClone(this.dataSource),
      'New state:',
      newCheckState,
    );

    // Update all checkboxes in dataSource with the NEW state
    this.dataSource.forEach((obj: any) => {
      obj['check'] = newCheckState;
    });

    // Update selectedItems based on the NEW state
    if (newCheckState) {
      // Add current page items (avoid duplicates)
      const currentPageIds = new Set(
        this.dataSource.map((item: { _id: any }) => item._id),
      );
      this.selectedItems = [
        ...this.selectedItems.filter((item) => !currentPageIds.has(item._id)),
        ...this.dataSource,
      ];
    } else {
      // Remove only current page items
      const currentPageIds = new Set(
        this.dataSource.map((item: { _id: any }) => item._id),
      );
      this.selectedItems = this.selectedItems.filter(
        (item) => !currentPageIds.has(item._id),
      );
    }

    // Update the chip display
    this.chipElement.fValue = `${this.selectedItems.length} Selected `;
    this.chipElement = { ...this.chipElement };

    // Finally, update the global checkbox to match the NEW state
    this.globalCheckboxValue = newCheckState;
  }

  onChecked(element: any) {
    //for multi selection ftype 7 and 4
    if (!this.isMultiple) {
      if (element['check'] && this.singleSelectedID == element._id) {
        this.singleSelected = false;
        this.singleSelectedID = '';
        // element['check'] = false;
        this.selectedItems = [];
        this.singleSelectedElement = null;
      } else {
        if (this.singleSelected) {
          // const index = this.selectedItems.findIndex(option => option._id === this.singleSelectedID);
          //   if (index !== -1) {
          //     // Remove the element at that index and set check false
          //     this.selectedItems = this.selectedItems.splice(index, 1);
          //     console.log('Removed element:',index, structuredClone(this.selectedItems));
          //   }
        }
        this.selectedItems = [];
        this.singleSelected = true;
        this.singleSelectedID = element._id;
        // element['check'] = true;
        this.selectedItems.push(element);
        this.singleSelectedElement = element;
        console.log('Removed element2:', structuredClone(this.selectedItems));
      }
    }
    //for multi selection ftype 8 and 16
    else if (this.isMultiple) {
      if (element['check']) {
        const index = this.selectedItems.findIndex(
          (option) => option._id == element._id,
        );
        if (index !== -1) {
          // Remove the element at that index
          this.selectedItems.splice(index, 1);
        }
      } else {
        this.selectedItems.push(element);
        console.log('Added element:', structuredClone(this.selectedItems));
      }
    }

    this.chipElement.fValue = `${this.selectedItems.length} Selected `;
    this.chipElement = { ...this.chipElement };

    this.calculateCheckboxValue();
  }

  calculateCheckboxValue() {
    console.log(
      'These are the selectedItems',
      structuredClone(this.selectedItems),
    );
    const selectedIds = new Set(
      this.selectedItems.map((itemB: any) => itemB._id),
    );
    this.dataSource = this.dataSource.map((itemA: any) => ({
      ...itemA,
      check: selectedIds.has(itemA._id),
    }));
    if (this.isMultiple) {
      // this.globalCheckboxValue=true
      console.log(
        'These are the selected elements array on init',
        structuredClone(this.selectedItems),
        structuredClone(this.dataSource),
      );
      if (
        structuredClone(this.selectedItems).length > 0 &&
        this.dataSource.length > 0
      ) {
        const parentIds = new Set(
          this.selectedItems.map((item: any) => item._id),
        );

        // Step 2: Check if every child _id exists in parentIds
        const allChildIdsExist = structuredClone(this.dataSource).every(
          (child: any) => parentIds.has(child._id),
        );

        console.log(
          'We are now checking selected items and datasource',
          allChildIdsExist,
          structuredClone(this.dataSource),
          structuredClone(this.selectedItems),
          parentIds,
        );
        // Step 3: Log result
        if (allChildIdsExist) {
          this.globalCheckboxValue = true;
        } else {
          this.globalCheckboxValue = false;
        }
      } else if (
        structuredClone(this.selectedItems).length == 0 ||
        this.dataSource.length == 0
      ) {
        this.globalCheckboxValue = false;
      }
    }
  }
  addBtnClicked(addBtn: any) {
    console.log('Add button clicked', this.selectedItems, this.data);
    let returnData: any;
    let valueoptions: any[];
    let keyToMap = this.data.queryKey || '_id';
    // if (this.selectedItems && this.selectedItems.length > 0) {
    if (this.data.fType == 7) {
      returnData = this.selectedItems[0][keyToMap];
    } else if (this.data.fType == 8) {
      returnData = this.selectedItems.map((item) => item[keyToMap]);
    } else if (this.data.fType == 4) {
      returnData = this.selectedItems[0][keyToMap];
    } else if (this.data.fType == 16) {
      returnData = this.selectedItems.map((item) => {
        return item[keyToMap];
      });
    }
    let finalData: any = {
      returnData: returnData,
      valueOptions: this.valueopt,
    };
    if (this.data.fType == 7) {
      finalData = { ...finalData, key: this.selectedItems[0]['key'] };
    }
    // console.log('This is the finaldata for seemoremodal', finalData);
    this.dialogRef.close(finalData);

    // console.log('This is the button ', this.data, addBtn);
    // const qParams = this.activatedRoute.snapshot.queryParams;

    // if (this.singleSelectedID.length > 0) {
    //   if (!this.data['isFieldList']) {
    //     addBtn['cta'] = {
    //       click: {
    //         type: 1,
    //         detail: {
    //           url: 'addResource',
    //           view: 'detail',
    //           data: {
    //             params: {
    //               resourceType: this.singleSelectedID,
    //               resourceId: 'addResource',
    //               collection: qParams['collection'],
    //               collectionId: qParams['collectionId'],
    //               tabId: qParams['tabId'],
    //             },
    //           },
    //         },
    //       },
    //     };
    //   } else {
    //     console.log('Enetered in Else');

    //     addBtn['cta'] = {
    //       click: {
    //         type: 0,
    //         detail: {
    //           url: 'addExistingField',
    //           data: this.singleSelectedElement,
    //           gridKey: this.data['gridKey'],
    //           layout: this.data['layout'],
    //         },
    //       },
    //     };
    //   }
    if (this.searchBar && this.searchBar.cleanUpSubscription)
      this.searchBar.cleanUpSubscription(); // Unsubscribing all events in searchbar before calling
    //   this.commonService.callCta(addBtn);
    // }
    // } else {
    //   this.snackBar.openFromComponent(ToasterComponent, {
    //     duration: 5000,
    //     horizontalPosition: 'start',
    //     verticalPosition: 'bottom',
    //     data: {
    //       isError: true,
    //       title: 'Error',
    //       message: 'Please select one option',
    //     },
    //   });
    // }
  }

  close() {
    if (this.searchBar && this.searchBar.cleanUpSubscription)
      this.searchBar.cleanUpSubscription(); // Unsubscribing all events in searchbar before calling
    this.dialogRef.close(null);
  }

  ngOnDestroy() {
    this.groupByPaginationSubscription &&
      this.groupByPaginationSubscription.unsubscribe();

    this.getSearchTextSubscription &&
      this.getSearchTextSubscription.unsubscribe();
  }
}
