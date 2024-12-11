import { Component, Inject, SimpleChanges, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ADD_SIDEBAR_PER_VIEW,
  KEYS_WITH_BINDING_ON_KEY,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { FilterComponent } from '../filter/filter.component';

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
  constructor(
    private router: Router,
    private backendService: BackendService,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<SeeMoreModalComponent>,
    private activatedRoute: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  displayedColumns: string[] = ['check'];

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

  //   ffilterElement: FieldInterface & { page_type: string } = {
  //     canEdit: true,
  //     fIcon: 'search',
  //     placeholder: 'Search',
  //     page_type: 'modal',
  //   };

  closeButtonPolicy: { [key: string]: any } = {
    theme: {
      color: '#6C757D',
      '--button-background-color': '#EAF1F8',
      '--button-hover-color': '#DEE2E6',
      '--button-click-color': '#CED4DA',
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
    canEdit: false,
    stroke: false,
    white: true,
    elementType: 11,
  };

  //   sample = {
  //     defaultView: 1,
  //     visible: {
  //       isVisible: true,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     valRepresentation: 24,
  //     visibility: 1,
  //     layout: {
  //       x: 10,
  //       y: 3,
  //       rows: 2,
  //       cols: 2,
  //     },
  //     name: 'Devices',
  //     itemCount: 150,
  //     itemPerPage: 20,
  //     pageNumber: 1,
  //     fValue: 39,
  //     canEdit: false,
  //     key: 'paginator',
  //     _id: '00002106',
  //     fieldviews_id: '00002230',
  //   };

  addBtn = {
    valRepresentation: 2,
    fIcon: 'saveBlue',
    theme: {
      border: '#326EE9 1px solid !important',
      'margin-left': '24px',
      width: '68px !important',
      height: '32px !important',
      'border-radius': '4px !important',
      color: '#326EE9',
      'font-family': 'Poppins',
      stroke: '#326EE9 !important',
    },
    name: 'Save',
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
    canEdit: true,
    key: 'fields.addResource',
    _id: '00000000',
    fieldviews_id: '00000000',
  };
  dataSource: any = [
    // {
    //   name: 'ILM 2',
    //   check: false,
    // },
    // {
    //   name: 'ILM 3',
    //   check: false,
    // },
  ];

  ngOnInit() {
    console.log('This is the data seemore', this.data);

    this.fValueCount = this.data.fValueCount;
    if (this.data.fValue == null) this.fValueCount = 0;
    this.selectedCountAfterSearch = this.fValueCount;
    this.chipElement.fValue = `${this.fValueCount} Selected `;
    this.seeMoreApiLimit =
      this.itemsPerpage - (this.fValueCount % this.itemsPerpage);
    this.shouldCallApi = Math.floor(this.fValueCount / this.itemsPerpage) + 1;
    this.isMultiple = this.data.isMultiple;
    console.log(
      'checkinggg',
      this.fValueCount,
      this.activepage,
      this.itemsPerpage,
      this.seeMoreApiLimit,
      this.shouldCallApi,
      this.shouldCallApi >= this.activepage,
      this.shouldCallApi >= this.activepage
    );

    // if (!this.data['isFieldList']) {
    //   this.displayedColumns.push('name');
    // } else {
    // this.displayedColumns.push('name');
    //   this.displayedColumns.push('key');
    // }

    if (
      this.data.fType == 7 ||
      this.data.fType == 8 ||
      this.data.fType == 4 ||
      this.data.fType == 16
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
        console.log('searchtext', this.searchText);
      });

    this.getTableData();

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((pdata: { page: number; group: any }) => {
        console.log('Pagination data in add resource modal ', pdata);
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
    console.log('AfterViewInit');
    // this.element = structuredClone(this.element);
    // this.filterElement.fValue = this.searchText;
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('$ pag');
  }

  getTableData() {
    console.log(
      'inside getTableData',
      this.shouldCallApi >= this.activepage,
      this.shouldCallApi <= this.activepage,
      this.shouldCallApi,
      this.activepage
    );
    console.log(
      this.shouldCallApi >= this.activepage,
      this.data.fType != 4,
      this.data.fType != 16
    );
    this.collectionTitle = this.data['collection'];

    let dataa: any = [];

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
            check: this.data.fValue?.includes(key),
          };
          if (item.check) {
            trueItems.push(item);
          } else {
            falseItems.push(item);
            dataa.push(item);
          }
        });

        console.log('checingg', trueItems, this.dataSource);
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
        console.log(
          'slicing',
          falseItems,
          skipForSelection,
          falseItems.length,
          this.shouldCallApi,
          this.activepage
        );
        this.dataSource = [...trueItems, ...falseItems];
        if (this.shouldCallApi <= this.activepage) {
          this.dataSource = this.dataSource.slice(
            skipForSelection,
            falseItems.length + this.fValueCount
          );
        }
      } else if (this.data.fType == 4) {
        let trueItems: any = [];
        let falseItems: any = [];

        Object.entries(this.data.fValueMap).forEach(([key, value]) => {
          const item = {
            _id: key,
            name: value,
            check: this.data.fValue == key,
          };
          if (item.check) {
            trueItems.push(item);
          } else {
            falseItems.push(item);
            dataa.push(item);
          }
        });
        console.log(
          this.selectedItems,
          this.dataSource,
          'tesignselected',
          this.apiCallCount
        );

        //setting selected items (think of a better condition)
        if (trueItems && trueItems.length > 0 && this.isInitialized < 1) {
          this.singleSelectedElement = trueItems[0];
          this.singleSelectedID = this.singleSelectedElement._id;
          this.singleSelected = true;
          this.selectedItems.push(this.singleSelectedElement);
          console.log(this.selectedItems, this.dataSource, 'tesignselecteds');
        }

        //slicing to skip items for type 4
        if (this.shouldCallApi >= this.activepage)
          falseItems = falseItems.slice(skipForSelection, falseItems.length);
        console.log('slicing', falseItems, skipForSelection, falseItems.length);
        this.dataSource = [...trueItems, ...falseItems];
        if (this.shouldCallApi <= this.activepage) {
          this.dataSource = this.dataSource.slice(
            skipForSelection,
            falseItems.length + this.fValueCount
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
        console.log(
          'searching Selection before',
          structuredClone(this.dataSource),
          this.data.valueOptions,
          this.selectedItems,
          this.data.fValueMap
        );

        //as datasource contains skipped items, adding all values back from valueoptions
        this.dataSource = Object.keys(this.data.fValueMap).map((key) => {
          const existingCheckData = this.dataSource.find(
            (item: any) => item._id == key
          );
          return {
            _id: key,
            name: this.data.fValueMap[key],
            check: existingCheckData ? existingCheckData.check : false,
          };
        });
        //search results
        this.dataSource = this.dataSource.filter((item: any) =>
          item.name.toLowerCase().includes(this.searchText.toLowerCase())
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
          skipForSelection + this.itemsPerpage
        );
        this.dataSource = this.dataSource.slice(0, this.itemsPerpage);

        console.log(
          'searching Selection',
          this.dataSource,
          this.data.valueOptions,
          this.selectedItems
        );
      } else {
        //if no search then behave as normal
        //setting paginator data for selection types
        this.page_element = {
          fValue: this.data.valueOptions.length,
          itemPerPage: this.itemsPerpage,
          pageNumber: this.activepage,
          page_type: 'modal',
        };
        console.log(
          'after selection data2',
          this.dataSource,
          dataa,
          skipForSelection,
          this.activepage
        );
      }
      // this.searchText = ''
      // this.activepage = 1
      skipForSelection = 0;

      //calcualting checkbox value based on selected items
      this.calculateCheckboxValue();
    }

    //load selected data based on active page for relational types
    if (this.shouldCallApi >= this.activepage) {
      console.log('after exisiting data1', this.dataSource);

      //assigning selected data
      if (this.data.fType == 7) {
        // if(Array.isArray(this.data.fValue))
        // this.dataSource.push({_id:this.data.fValue.key, name:this.data.fValue.label, check:true});
        if (typeof this.data.fValue == 'object' && this.data.fValue != null) {
          this.dataSource = Object.entries(this.data.fValueMap)
            .filter(([key, value]) => key == this.data.fValue.key)
            .map(([key, value]) => ({
              _id: key,
              name: value,
              check: true,
            }));

          //removing older query and setting proper query for changed fvalue
          const index =
            this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
          if (index !== -1) {
            this.data.apiInput.fields.listTable.query =
              this.data.apiInput.fields.listTable.query.slice(0, index).trim(); // Trim to remove extra spaces if needed
          }
          //add new query for changed fvalue
          this.data.apiInput.fields.listTable.query += ` and _id nin ['${this.data.fValue?.key}'] `;
        } else if (
          typeof this.data.fValue == 'string' &&
          this.data.fValue != null
        ) {
          this.dataSource.push({
            _id: this.data.fValue,
            name: this.data.fValueMap[this.data.fValue],
            check: true,
          });

          //removing older query and setting proper query for changed fvalue
          const index =
            this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
          if (index !== -1) {
            this.data.apiInput.fields.listTable.query =
              this.data.apiInput.fields.listTable.query.slice(0, index).trim(); // Trim to remove extra spaces if needed
          }
          //add new query for changed fvalue
          this.data.apiInput.fields.listTable.query += ` and _id nin ['${this.data?.fValue}'] `;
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
        Array.isArray(this.data.fValue)
      ) {
        if (typeof this.data.fValue[0] == 'string') {
          this.dataSource = Object.entries(this.data.fValueMap)
            .filter(([key, value]) => this.data.fValue.includes(key))
            .map(([key, value]) => ({
              _id: key,
              name: value,
              check: true,
            }));

          //removing older query and setting proper query for changed fvalue
          const index =
            this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
          if (index !== -1) {
            this.data.apiInput.fields.listTable.query =
              this.data.apiInput.fields.listTable.query.slice(0, index).trim(); // Trim to remove extra spaces if needed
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
              }
            )}] `;

          console.log(
            'removedchangequerynew',
            this.data.apiInput.fields.listTable,
            this.dataSource
          );
        } else {
          this.dataSource = Object.entries(this.data.fValueMap)
            .filter(([key, value]) =>
              this.data.fValue.some((fValueObj: any) => fValueObj._id == key)
            )
            .map(([key, value]) => ({
              _id: key, // You can keep `key` as a string or convert it if needed
              name: value,
              check: true,
            }));

          //removing older query and setting proper query for changed fvalue
          const index =
            this.data.apiInput.fields.listTable.query.indexOf('and _id nin');
          if (index !== -1) {
            this.data.apiInput.fields.listTable.query =
              this.data.apiInput.fields.listTable.query.slice(0, index).trim(); // Trim to remove extra spaces if needed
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
            this.data.apiInput.fields.listTable.query += ` and _id nin [${this.data?.fValue.map(
              (item: any) => {
                return `'${item._id}'`;
              }
            )}] `;
        }
        console.log(
          'final Datasource after addind selected elements:',
          this.dataSource
        );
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
          skipForSelectedItems + this.itemsPerpage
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

      //filtering datasource for selected items based on search text
      if (this.searchText && this.searchText.length > 0) {
        this.dataSource = this.dataSource.filter((item: any) =>
          item.name.toLowerCase().includes(this.searchText.toLowerCase())
        );
        this.selectedCountAfterSearch = this.dataSource.filter(
          (item: any) => item.check == true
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
      console.log('after api data1', this.dataSource);

      // this.data.apiInput.fields.listTable.query += ' and state eq 0 '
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

      console.log(
        'aaaaaa',
        this.searchText,
        this.filterElement,
        this?.searchText && this?.searchText.length > 0
      );
      if (this.searchText && this.searchText.length > 0) {
        // this.dataSource = []
        this.data.apiInput.fields.listTable[
          'search'
        ] = `name regex '${this.searchText}'`;

        //resetting active page to 1 and removing skip from api input
        // this.activepage = 1
        // delete this.data.apiInput.fields.listTable.skip
        console.log('deleted skip', this.data.apiInput.fields.listTable);

        this.data.apiInput.fields.paginator.search =
          this.data.apiInput.fields.listTable.search;
      }
      this.isLoading = true;
      this.backendService.readv4(this.data.apiInput).subscribe(
        (result: any) => {
          console.log('!! response from read', result);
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

            let keyToMap = '_id';
            const keyArray: any = KEYS_WITH_BINDING_ON_KEY;

            //for keys like dbConfig.source map with key
            if (keyArray['fields'].includes(this.data.key)) {
              keyToMap = 'key';
            }
            //accumulating valueoptions from read data
            tableData.forEach((element: any) => {
              element['check'] = false;
              this.valueopt.push({
                key: element[keyToMap],
                _id: element[keyToMap],
                label: element.name,
              });
            });
            if (
              this.apiCallCount == 0 ||
              this.shouldCallApi >= this.activepage
            ) {
              //&& !this.searchText  //&& this.searchText == ''
              console.log(
                'concatination',
                this.apiCallCount,
                this.shouldCallApi >= this.activepage
              );
              this.dataSource = this.dataSource.concat(tableData);
            } else {
              this.dataSource = tableData;
              console.log('nonconcatination', this.apiCallCount);
            }
          }
          // this.filterElement.fValue = 'sad';

          this.page_element = {
            fValue: result.result.data.paginator,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
          // this.element.fValue = result.result.data.listTable.length;
          console.log(
            'response from readd:',
            this.page_element,
            this.filterElement
          );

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
        (error: any) => {
          console.log('!! error from read', error);
        }
      );
      console.log('after api data2', this.dataSource);
    } else {
    }
    this.isInitialized++;
    //store page after everthing is loaded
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
          (option) => option._id == element._id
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
    console.log(
      'This is clicked',
      element,
      this.chipElement,
      this.selectedItems.length
    );
  }

  addBtnClicked(addBtn: any) {
    console.log('Add button clicked', this.selectedItems);
    let returnData: any;
    let valueoptions: any[];
    let keyToMap = '_id';
    const keyArray: any = KEYS_WITH_BINDING_ON_KEY;

    //for keys like dbConfig.source map with key
    if (keyArray['fields'].includes(this.data.key)) {
      keyToMap = 'key';
    }
    // if(this.selectedItems && this.selectedItems.length>0)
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
    console.log('Finaldata', returnData, this.valueopt);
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
  }

  calculateCheckboxValue() {
    const selectedIds = new Set(
      this.selectedItems.map((itemB: any) => itemB._id)
    );
    this.dataSource = this.dataSource.map((itemA: any) => ({
      ...itemA,
      check: selectedIds.has(itemA._id),
    }));
    console.log(
      'calculated check based on selectedItems',
      this.dataSource,
      this.selectedItems
    );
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
