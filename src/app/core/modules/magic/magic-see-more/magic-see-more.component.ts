import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { REV_TYPE_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-see-more',
  templateUrl: './magic-see-more.component.html',
  styleUrls: ['./magic-see-more.component.scss'],
})
export class MagicSeeMoreComponent {
  displayedColumns = ['check'];
  activepage: number = 1;
  searchText: string = '';
  itemsPerpage: number = 20;
  collectionTitle!: string;
  isLoading: boolean = false;
  singleSelected: boolean = false;
  singleSelectedElement: any;
  singleSelectedID: string = '';
  globalCheckboxValue: boolean = false;
  isMultiple = false;
  selectedItems: any[] = [];
  closeButtonPolicy: { [key: string]: any } = {
    edit: {
      isEditable: true,
    },
    '1240': {
      theme: {
        width: '10px !important',
        height: '10px !important',
        color: '#6C757D',
        '--button-background-color': '#fff',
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
      edit: {
        isEditable: false,
      },
      stroke: false,
      white: true,
      isVisible: true,
      elementType: 11,
    },
  };
  filterElement: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    placeHolder: 'Fields',
    page_type: 'modal',
    fValue: '',
  };
  dataSource: any = [];
  tempDataSource: any = [];

  hoveredRow: any;

  groupByPaginationSubscription!: Subscription;
  getSearchTextSubscription!: Subscription;
  queryParamsSubscription!: Subscription;
  collection!: string;

  chipElement: FieldInterface = {
    fValue: '0 Selected',
    valRepresentation: 8,
    1240: {
      visibility: 2,
    },
  };

  page_element: FieldInterface & { page_type: string } = {
    // fValue: 1,
    // itemPerPage: this.itemsPerpage,
    // pageNumber: this.activepage,
    page_type: 'modal',
  };

  addBtn = {
    valRepresentation: 2,
    fIcon: 'selectSvg',
    theme: {
      // border: '#326EE9 1px solid !important',
      'margin-left': '24px',
      width: '76px !important',
      height: '32px !important',
      'border-radius': '4px !important',
      'font-family': 'Poppins',
      stroke: '#fff !important',
      color: '#fff !important',
      background: 'var(--primary-color) !important',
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
    edit: {
      isEditable: true,
    },
    key: 'fields.addResource',
    _id: '00000000',
    fieldviews_id: '00000000',
  };
  constructor(
    private activatedRoute: ActivatedRoute,
    private dialogRef: MatDialogRef<MagicSeeMoreComponent>,
    private commonService: CommonService,
    private backendService: BackendService,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private snackBar: MatSnackBar,
  ) {}

  checkElement(valOp: any) {
    if (this.data) {
      if (this.data.fValue != undefined) {
        if (
          !Array.isArray(this.data.fValue) &&
          typeof this.data.fValue !== 'object'
        ) {
          if (this.data.fValue) {
            console.log('ValOp in checkElement ', valOp);
            if (valOp.key === this.data.fValue) {
              valOp = { ...valOp, check: true };
              this.singleSelected = true;
              this.singleSelectedID = valOp._id;
              this.singleSelectedElement = valOp;
              const isExist = this.selectedItems.findIndex(
                (sI) => sI.key === valOp.key,
              );
              if (isExist === -1) {
                this.selectedItems.push(valOp);
              }
            } else valOp = { ...valOp, check: false };
          } else {
            const getSelectedItem = this.selectedItems.find(
              (sI) => sI.key === valOp.key,
            );
            if (getSelectedItem) {
              valOp = { ...valOp, check: true };
            } else {
              valOp = { ...valOp, check: false };
            }
          }
        } else if (Array.isArray(this.data.fValue)) {
          if (this.data.fValue.includes(valOp.key)) {
            valOp = { ...valOp, check: true };
            const isExist = this.selectedItems.findIndex(
              (sI) => sI.key === valOp.key,
            );
            if (isExist === -1) {
              this.selectedItems.push(valOp);
            }
          } else {
            valOp = { ...valOp, check: false };
          }
        }
      }
    }
    this.chipElement.fValue = `${this.selectedItems.length} Selected `;
    this.chipElement = { ...this.chipElement };
    if (valOp.label != undefined) return { ...valOp, name: valOp.label };
    return { ...valOp };
  }

  ngOnInit() {
    this.collectionTitle = this.data.name;

    this.displayedColumns.push('name');

    if (this.data.element.key == '1240.unixFormat') {
      this.displayedColumns.push('key');
    }
    this.dataSource = this.data.valueOptions.map(this.checkElement.bind(this));

    this.chipElement.fValue = `${this.selectedItems.length} Selected `;
    this.chipElement = { ...this.chipElement };

    this.tempDataSource = this.dataSource;

    this.dataSource = this.tempDataSource.slice(
      0,
      this.itemsPerpage * this.activepage,
    );

    if (this.data.element != undefined)
      this.isMultiple = this.data.element.isMultiSelect;

    this.queryParamsSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );

    this.getSearchTextSubscription = this.commonService
      .getResourceModalSearchListener()
      .subscribe((result) => {
        this.searchText = result;
        this.filterElement['fValue'] = this.searchText;
        //resetting active page
        if (
          [
            'exproperator',
            'sortBy',
            'fType',
            'vType',
            '1240.valRepresentation',
            '1240.readRepresentation',
            '1240.editRepresentation',
            'flow',
            '1240.unixFormat',
          ].includes(this.data.element.key)
        ) {
          console.log('Getting search on frontend');
          // this.dataSource = this.tempDataSource.slice(
          //   this.itemsPerpage * (this.activepage - 1),
          //   this.itemsPerpage * this.activepage,
          // );
          this.dataSource = this.tempDataSource.filter((tempDS: any) =>
            new RegExp(this.searchText, 'i').test(tempDS.label),
          );
          this.page_element = {
            ...this.page_element,
            pageNumber: this.activepage,
            fValue: this.dataSource.length,
          };
          this.activepage = 1;

          if (this.dataSource.length > this.itemsPerpage) {
            this.dataSource = this.dataSource.slice(
              this.itemsPerpage * (this.activepage - 1),
              this.itemsPerpage * this.activepage,
            );
          }
        } else {
          this.activepage = 1;
          this.callFunctions();
        }
        // console.log("Data source on search ", this.dataSource)
        // this.dataSource = [];
        // this.getTableData();
      });

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((pdata: { page: number; group: any }) => {
        // this.dataSource = [];
        this.activepage = pdata.page;
        if (
          [
            'exproperator',
            'sortBy',
            'fType',
            'vType',
            '1240.valRepresentation',
            '1240.readRepresentation',
            '1240.editRepresentation',
            'flow',
            '1240.unixFormat',
          ].includes(this.data.element.key)
        ) {
          if (this.searchText) {
            this.dataSource = this.tempDataSource
              .filter((tDs: any) =>
                this.dataSource.find((ds: any) => ds.key !== tDs.key),
              )
              .filter((tempDS: any) =>
                new RegExp(this.searchText, 'i').test(tempDS.label),
              )
              .slice(
                this.itemsPerpage * (this.activepage - 1),
                this.itemsPerpage * this.activepage,
              );
          } else {
            this.dataSource = this.tempDataSource.slice(
              this.itemsPerpage * (this.activepage - 1),
              this.itemsPerpage * this.activepage,
            );
          }
          this.page_element = {
            ...this.page_element,
            pageNumber: this.activepage,
          };
        } else {
          this.callFunctions();
        }
        // this.getTableData();
        this.calculateCheckboxValue();
      });
    this.callFunctions();
  }

  ngOnDestroy() {
    if (this.getSearchTextSubscription)
      this.getSearchTextSubscription.unsubscribe();
    if (this.groupByPaginationSubscription)
      this.groupByPaginationSubscription.unsubscribe();
  }

  callFunctions() {
    if (['access.view', 'access.control'].includes(this.data.element.key)) {
      this.getRoles(true);
    } else if (
      this.data.element.fType === REV_TYPE_ENUM['MANY2ONE'] &&
      this.data.element.key === 'saveSearch'
    ) {
      this.getDefaultSearch();
    } else if (
      this.data.element.fType === REV_TYPE_ENUM['MANY2ONE'] &&
      this.data.element.key === 'viewMaps'
    ) {
      this.getViewMapList();
    } else if (this.data.element.key === 'exprfields') {
      this.getFields();
    } else if (
      this.data.element.key === 'exprvalue' &&
      [
        REV_TYPE_ENUM['ONE2MANY'],
        REV_TYPE_ENUM['MANY2ONE'],
        REV_TYPE_ENUM['MANY2MANY'],
      ].includes(this.data.element.fType)
    ) {
      this.getExpressionValue();
    } else {
      this.page_element = {
        fValue: this.tempDataSource.length,
        itemPerPage: this.itemsPerpage,
        pageNumber: this.activepage,
        page_type: 'modal',
      };
    }
    this.calculateCheckboxValue();
  }

  getRoles(init = false) {
    this.isLoading = true;
    const userCredentials = this.commonService.getUserCredentials();
    const existingValOp = this.data.valueOptions;
    const skip = (this.activepage - 1) * this.itemsPerpage;
    const data: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        // projection: {
        listTable: {
          // label: 1,
          _id: 1,
          name: 1,
          query: 'state eq 0',
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${skip}`,
          // type: 1,
          // valueOptions: 1,
          // 'dbConfig.source': 1,
        },
        paginator: { _id: 1 },
        // },
      },
      // query: '',
      // [
      //   ['roleListTable', 'skip', 0], // 338 for valOption Field
      //   // ['fieldListTable', 'limit', 5], // 5 for valOption Field
      //   // ["name","groupList",""]
      //   // ['dbConfig.source', 'eq', 'roles'], //!CHECK
      // ],
      fieldViews: [
        // '00002105',
        // '00002106',
        // '00002107',
        // '00000125',
        // '00000124',
        // '00000123',
        // '00000130',
        // '00000211',
        // '00001726',
        // '00001730',
      ],
      // },
      collection: 'roles',
    };
    if (this.searchText) {
      data.fields.listTable['search'] = `name regex '${this.searchText}'`;
      data.fields['paginator']['search'] = `name regex '${this.searchText}'`;
    }
    // this.existingFieldList = [];
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        // this.roleList = result.result.data.listTable;
        // console.log("Element in getRoles api ", this.element)
        // let mergeValOptions = result.result.data.listTable.map((lT: any) => ({...lT, key: lT._id, label: lT.name}))
        // // let valOptionsSet = new Set(mergeValOptions.map((s) => s.key))
        // this.dataSource = mergeValOptions.filter((mergeValOp: any, index: any, self: any) => index === self.findIndex((s: any) => s.key === mergeValOp.key))
        if (result.result.data.listTable) {
          let mergeValOptions = [
            ...this.data.valueOptions,
            ...result.result.data.listTable.map((lT: any) => ({
              ...lT,
              key: lT._id,
              label: lT.name,
            })),
          ];

          for (let valOp of this.data.valueOptions) {
            const getIndex = mergeValOptions.findIndex(
              (mvalOp) => mvalOp.key === valOp.key,
            );
            if (getIndex != -1) {
              mergeValOptions.splice(getIndex, 1);
            }
          }

          // for(let sI of this.selectedItems){
          //   const getSelectedItem = mergeValOptions.findIndex((mergeValOp) => mergeValOp.key === sI.key)
          //   if(getSelectedItem === -1){
          //     mergeValOptions.push(sI)
          //   }

          // }

          this.dataSource = mergeValOptions.map(this.checkElement.bind(this));
          this.page_element = {
            fValue: result.result.data.paginator,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        } else {
          this.dataSource = [];
          this.page_element = {
            fValue: 0,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        }
        // this.element.valueOptions = result.result.data.listTable.map((lT: any) => ({...lT, key: lT._id, label: lT.name}))
        // for(let i = 0; i < 30; i++){
        //   if(i % 2 == 0){
        //     this.element.valueOptions?.push({...this.element.valueOptions[0], key: i, label: `${this.element.valueOptions[0].label}${i}`})
        //   }else{
        //     this.element.valueOptions?.push({...this.element.valueOptions[1], key: i, label: `${this.element.valueOptions[1].label}${i}`})
        //   }
        // }
        this.isLoading = false;
        this.calculateCheckboxValue();
      },
      (err: any) => {
        this.isLoading = false;
      },
    );
  }

  getDefaultSearch() {
    this.isLoading = true;
    const userCredentials = this.commonService.getUserCredentials();
    const apiInput: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        listTable: {
          _id: 1,
          name: 1,
          sort: '_id sort 1',
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${(this.activepage - 1) * this.itemsPerpage}`,
          // query: "state eq 0 and _id ne '00000000'",
          query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType eq 13`,
          // query: ``,
        },
        paginator: {
          _id: 1,
          query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType eq 13`,
        },
        query: '',
      },
      collection: 'fields',
    };
    if (this.searchText) {
      apiInput.fields.listTable['search'] = `name regex '${this.searchText}'`;
      apiInput.fields['paginator']['search'] =
        `name regex '${this.searchText}'`;
    }
    this.backendService.readv4(apiInput).subscribe(
      (result: any) => {
        console.log('result of GetSavedSearch ');
        const options: any[] = [
          //   { key: '00000000', label: 'Generic View Map' },
        ];
        if (result?.result?.data?.listTable) {
          result.result.data.listTable.forEach((value: any) => {
            options.push({
              key: value._id,
              label: value.name,
            });
          });
        }
        this.dataSource = options.map(this.checkElement.bind(this));
        this.page_element = {
          fValue: result.result.data.paginator
            ? result.result.data.paginator
            : 0,
          itemPerPage: this.itemsPerpage,
          pageNumber: this.activepage,
          page_type: 'modal',
        };
        this.isLoading = false;
        this.calculateCheckboxValue();
      },
      (err: any) => {
        this.isLoading = false;
        console.error('Error in GetSavedSearch ', err);
      },
    );
  }

  getViewMapList() {
    this.isLoading = true;
    const userCredentials = this.commonService.getUserCredentials();
    let query = 'viewType ne 4';
    const data: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        _id: 1,
        key: 1,
        name: 1,
        listTable: {
          // check: 1,
          _id: 1,
          name: 1,
          // state: 1,
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${(this.activepage - 1) * this.itemsPerpage}`,
          query: query, // and _id eq '00000058'
          vType: 1,
          source: 1,
          viewType: 1,
          tabId: 1,
        },
        paginator: { _id: 1 },
      },
      // fieldViews: fieldviews_id,
      collection: 'viewmaps',
      // showHidden: this.showHiddenElement,
    };
    if (this.searchText) {
      data.fields.listTable['search'] = `name regex '${this.searchText}'`;
      data.fields['paginator']['search'] = `name regex '${this.searchText}'`;
    }

    console.log('input in read...', structuredClone(data));
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        if (result.result.data.listTable) {
          let mergeValOptions = [
            ...this.data.valueOptions,
            ...result.result.data.listTable.map((lT: any) => ({
              ...lT,
              key: lT._id,
              label: lT.name,
            })),
          ];

          for (let valOp of this.data.valueOptions) {
            const getIndex = mergeValOptions.findIndex(
              (mvalOp) => mvalOp.key === valOp.key,
            );
            if (getIndex != -1) {
              mergeValOptions.splice(getIndex, 1);
            }
          }

          this.dataSource = mergeValOptions.map(this.checkElement.bind(this));

          this.page_element = {
            fValue: result.result.data.paginator,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        } else {
          this.dataSource = [];
          this.page_element = {
            fValue: 0,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        }
        this.calculateCheckboxValue();
        this.isLoading = false;
        // const viewMapId=this.commonService.getViewDetails().viewMapId
        // this.viewMapList.fValue=structuredClone(viewMapId)
      },
      (error: any) => {
        this.isLoading = false;
        console.log('!! error from read', error);
      },
    );
  }

  close() {
    // if (this.searchBar && this.searchBar.cleanUpSubscription)
    //   this.searchBar.cleanUpSubscription(); // Unsubscribing all events in searchbar before calling
    this.dialogRef.close(null);
  }

  onChecked(element: any) {
    //for multi selection ftype 7 and 4
    console.log('Added element: on checked trigger ', element);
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
          (option) => option._id === element._id,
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

  addBtnClicked(addBtn: any) {
    console.log('Add button clicked', this.selectedItems);
    let returnData: any;
    let valueoptions: any[];
    let keyToMap = '_id';
    if (this.selectedItems && this.selectedItems.length > 0) {
      if (this.isMultiple) {
        returnData = this.selectedItems.map((sI) => sI.key);
      } else {
        if (
          this.data.element.fType === REV_TYPE_ENUM['MANY2ONE'] &&
          this.data.element.key === 'viewMaps'
        ) {
          returnData = this.selectedItems[0];
        } else {
          returnData = this.selectedItems[0]['key'];
        }
      }

      valueoptions = [...this.selectedItems];
      // this.data.valueOptions.filter((valOp: any) =>
      //   this.selectedItems.find((selectedI) => selectedI.key == valOp.key),
      // );
      if (
        valueoptions == undefined ||
        valueoptions.length === 0 ||
        valueoptions.length !== this.selectedItems.length
      ) {
        valueoptions = [...this.selectedItems];
        // this.dataSource.filter((valOp: any) =>
        //   this.selectedItems.find((selectedI) => selectedI.key === valOp.key),
        // );
      }
      //for keys like dbConfig.source map with key
      // if (keyArray['fields'].includes(this.data.key)) {
      //   keyToMap = 'key';
      // }
      // // if(this.selectedItems && this.selectedItems.length>0)
      // if (this.data.fType == 7) {
      //   returnData = this.selectedItems[0][keyToMap];
      // } else if (this.data.fType == 8) {
      //   returnData = this.selectedItems.map((item) => item[keyToMap]);
      // } else if (this.data.fType == 4) {
      //   returnData = this.selectedItems[0][keyToMap];
      // } else if (this.data.fType == 16) {
      //   returnData = this.selectedItems.map((item) => {
      //     return item[keyToMap];
      //   });
      // }
      let finalData: any = {
        returnData: returnData,
        valueoptions: valueoptions,
      };
      this.dialogRef.close(finalData);
    } else {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Error',
          message: 'Please select one option',
        },
      });
    }

    // // console.log('This is the button ', this.data, addBtn);
    // // const qParams = this.activatedRoute.snapshot.queryParams;

    // // if (this.singleSelectedID.length > 0) {
    // //   if (!this.data['isFieldList']) {
    // //     addBtn['cta'] = {
    // //       click: {
    // //         type: 1,
    // //         detail: {
    // //           url: 'addResource',
    // //           view: 'detail',
    // //           data: {
    // //             params: {
    // //               resourceType: this.singleSelectedID,
    // //               resourceId: 'addResource',
    // //               collection: qParams['collection'],
    // //               collectionId: qParams['collectionId'],
    // //               tabId: qParams['tabId'],
    // //             },
    // //           },
    // //         },
    // //       },
    // //     };
    // //   } else {
    // //     console.log('Enetered in Else');

    // //     addBtn['cta'] = {
    // //       click: {
    // //         type: 0,
    // //         detail: {
    // //           url: 'addExistingField',
    // //           data: this.singleSelectedElement,
    // //           gridKey: this.data['gridKey'],
    // //           layout: this.data['layout'],
    // //         },
    // //       },
    // //     };
    // //   }
    // if (this.searchBar && this.searchBar.cleanUpSubscription)
    //   this.searchBar.cleanUpSubscription(); // Unsubscribing all events in searchbar before calling
    // //   this.commonService.callCta(addBtn);
    // // }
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

  calculateCheckboxValue() {
    console.log(
      'These are the selectedItems',
      structuredClone(this.selectedItems),
    );
    // itemB._id ? itemB._id :
    const selectedIds = new Set(
      this.selectedItems.map((itemB: any) => itemB.key),
    );
    console.log(
      'Element in magic see more selectedIds ',
      selectedIds,
      this.isMultiple,
    );
    this.dataSource = this.dataSource.map((itemA: any) => {
      // console.log('Element in magic see more map ', itemA);
      // itemA._id ? itemA._id :
      return {
        ...itemA,
        check: selectedIds.has(itemA.key),
      };
    });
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
          this.selectedItems.map((item: any) => item.key),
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

  getFields() {
    this.isLoading = true;
    const userCredentials = this.commonService.getUserCredentials();
    console.log('getExistingFields ', this.data.element);
    const dbConfigExpr =
      this.data &&
      this.data.element &&
      (this.data.element.relation.expr || this.data.element['relation.expr'])
        ? (this.data.element.relation.expr ??
          this.data.element['relation.expr'])
        : `dbConfig.source eq '${
            this.data?.element?.relation?.source || this.collection
          }'`;
    let fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 17, 18,24]';
    if (this.collection == 'rules') {
      console.log('fieldkEKys ', this.data);
      if (this.data?.fieldKey?.includes('resExpr'))
        fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 17, 18,]';
      if (this.data?.fieldKey?.includes('condExpr'))
        fTypeQuery = 'fType in [0, 1, 2, 3, 4, 5, 17, 18,24]';
    }
    const data: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        listTable: {
          name: 1,
          key: 1,
          fType: 1,
          valueType: 1,
          valueOptions: 1,
          'dbConfig.dbType': 1,
          'dbConfig.source': 1,
          'relation.source': 1,
          'relation.queryKey': 1,
          query:
            `${dbConfigExpr}  and create.canStore eq true  and state eq 0 and ` +
            fTypeQuery,
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${(this.activepage - 1) * this.itemsPerpage}`,

          // query: `dbConfig.source eq ${this.collection}`,
        },
        paginator: { _id: 1 },
      },
      fieldViews: [
        // '00000125',
        // '00000124',
        // '00000123',
        // '00000130',
        // '00000211',
        // '00000212',
      ],
      // },
      collection: 'fields',
    };
    if (this.searchText) {
      data.fields.listTable['search'] = `name regex '${this.searchText}'`;
      data.fields['paginator']['search'] = `name regex '${this.searchText}'`;
    }
    this.isLoading = true;
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        if (result.result.data.listTable) {
          let mergeValOptions = [
            ...this.data.valueOptions,
            ...result.result.data.listTable.map((lT: any) => ({
              ...lT,
              label: lT.name,
            })),
          ];

          for (let valOp of this.data.valueOptions) {
            const getIndex = mergeValOptions.findIndex(
              (mvalOp) => mvalOp.key === valOp.key,
            );
            if (getIndex != -1) {
              mergeValOptions.splice(getIndex, 1);
            }
          }

          this.dataSource = mergeValOptions.map(this.checkElement.bind(this));
          this.page_element = {
            fValue: result.result.data.paginator,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        } else {
          this.dataSource = [];
          this.page_element = {
            fValue: 0,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        }
        this.isLoading = false;
        this.calculateCheckboxValue();
        // this.expression = this.expression.replaceAll(/\s/g, '');
        // this.expression = this.isMagicMode
        //   ? this.elementData.element['expr.user']
        //   : this.elementData.element.fValue;
        // if (this.expression != null) {
        //   this.expressionBuilderArray = parseInfixToJSON(this.expression);
        // } else {
        //   this.addNewRule();
        // }
        // console.log("Expression magic expression expressionBuilderArray ", this.expressionBuilderArray)
      },
      (err: any) => {
        this.isLoading = false;
        console.log('getExistingFields error: ', err);
      },
    );
  }

  getExpressionValue() {
    this.isLoading = true;
    const userInfo = this.commonService.userCredentials;
    const apiInput: any = {
      orgs_id: userInfo.orgId,
      users_id: userInfo.userId,
      roles_id: userInfo.roleId,
      fields: {
        listTable: {
          name: 1,
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${(this.activepage - 1) * this.itemsPerpage}`,
          [(this.data.element as any)['relation.queryKey'].key]: 1,
        },
        paginator: { _id: 1 },
      },
      collection: (this.data.element as any)['relation.source'].key,
    };
    let query = `state eq 0`;

    if (
      this.data.element.key == 'exprvalue' &&
      (this.data.element as any)['relation.source'].key == 'devices' &&
      (this.data.element as any)['relation.queryKey'].key == '_id' &&
      this.collection == 'reports'
    ) {
      console.log('MATCHING FIELD FOUND');

      //---------------get dtType
      let dtTypeValue = [];
      let formValue = this.commonService.getGlobalFormValue();
      let newFormValue = [];
      let oldFormValue = [];
      if (formValue['newValue'].commonfilters) {
        newFormValue = formValue['newValue'].commonfilters.dtType;
        oldFormValue = formValue['oldValue'].commonfilters.dtType;
      } else if (formValue['newValue'].commonfilters) {
        newFormValue = formValue['newValue'].commonfilters.dtType;
        oldFormValue = formValue['oldValue'].commonfilters.dtType;
      }

      if (newFormValue && newFormValue.length > 0) {
        dtTypeValue = newFormValue;
        // dtTypeValue.push('00000000');
      } else if (oldFormValue) {
        // dtTypeValue = ['00000000'];
        for (let val of oldFormValue) {
          if (val['_id']) {
            dtTypeValue.push(val['_id']);
          } else if (typeof val != 'object') {
            dtTypeValue.push(val);
          }
        }
      }
      console.log(
        'MATCHING FIELD FOUND',
        newFormValue,
        oldFormValue,
        dtTypeValue,
      );

      //------------------------------------------------
      if (dtTypeValue.length > 0) {
        query = `devicetypes_id in [${dtTypeValue.map((item: any) => {
          return `'${item?._id || item?.key || item}'`;
        })}] and state eq 0`;
      }
    }

    apiInput.fields.listTable['query'] = query;
    apiInput.fields.paginator['query'] = query;
    if (this.searchText) {
      apiInput.fields.listTable['search'] = `name regex '${this.searchText}'`;
      apiInput.fields['paginator']['search'] =
        `name regex '${this.searchText}'`;
    }

    this.backendService.readv4(apiInput).subscribe(
      (result) => {
        if (result.result.data.listTable != null) {
          const listTableUpdated = result.result.data.listTable.map(
            (lT: any) => {
              if (
                (this.data.element as any)['relation.queryKey'].key == '_id'
              ) {
                lT = { ...lT, key: lT._id };
              }
              return { ...lT, label: lT.name };
            },
          );
          let mergeValOptions = [
            ...this.data.valueOptions,
            ...listTableUpdated,
          ];

          for (let valOp of this.data.valueOptions) {
            const getIndex = mergeValOptions.findIndex(
              (mvalOp) => mvalOp.key === valOp.key,
            );
            if (getIndex != -1) {
              mergeValOptions.splice(getIndex, 1);
            }
          }

          this.dataSource = mergeValOptions.map(this.checkElement.bind(this));
          this.page_element = {
            fValue: result.result.data.paginator,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        } else {
          this.dataSource = [];
          this.page_element = {
            fValue: 0,
            itemPerPage: this.itemsPerpage,
            pageNumber: this.activepage,
            page_type: 'modal',
          };
        }
        this.isLoading = false;
        this.calculateCheckboxValue();
      },
      (error) => {
        this.isLoading = false;
        console.log('Get expression value failed ', error);
      },
    );
  }
}
