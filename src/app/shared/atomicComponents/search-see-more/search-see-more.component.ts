import { Component, Inject, SimpleChanges, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ADD_SIDEBAR_PER_VIEW } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { FilterComponent } from '../filter/filter.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';

@Component({
  selector: 'app-search-see-more',
  templateUrl: './search-see-more.component.html',
  styleUrls: ['./search-see-more.component.scss'],
})
export class SearchSeeMoreComponent {
  @ViewChild('searchBar') searchBar!: FilterComponent; //Child reference for filter component
  groupByPaginationSubscription!: Subscription;
  getSearchTextSubscription!: Subscription;
  collectionTitle!: string;
  constructor(
    private router: Router,
    private backendService: BackendService,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<SearchSeeMoreComponent>,
    private activatedRoute: ActivatedRoute,
    private snackBar: MatSnackBar,
    private route: Router,

    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  displayedColumns: string[] = ['check'];

  activepage: number = 1;
  searchText: string = '';
  itemsPerpage: number = 20;
  activatedRouteSubscription!: Subscription;
  isLoading: boolean = true;
  singleSelected: boolean = false;
  singleSelectedElement: any;
  singleSelectedID: any = '';
  isRelationalModal: boolean = false;
  typeCollection = '';
  collectionId!: string;
  tabId: any;
  collection: any;

  hoveredRow: any;

  page_element!: FieldInterface & { page_type: string };

  chipElement: FieldInterface = {
    fValue: 0,
    valRepresentation: 8,
    1240: {
      visibility: 2,
    },
  };

  filterElement: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    placeHolder: 'Fields',
    page_type: 'modal',
    fValue: '',
  };
  ffilterElement: FieldInterface & { page_type: string } = {
    edit: { isEditable: true },
    fIcon: 'search',
    placeholder: 'Search',
    page_type: 'modal',
  };

  closeButtonPolicy: { [key: string]: any } = {
    '1240': {
      theme: {
        width: '22px !important',
        height: '22px !important',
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
      edit: { isEditable: true },
      stroke: false,
      white: true,
      elementType: 11,
      isVisible: true,
    },
    edit: { isEditable: true },
    // name: '',
  };

  sample = {
    defaultView: 1,
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
    valRepresentation: 24,
    visibility: 1,
    layout: {
      x: 10,
      y: 3,
      rows: 2,
      cols: 2,
    },
    name: 'Devices',
    itemCount: 150,
    itemPerPage: 20,
    pageNumber: 1,
    fValue: 39,
    edit: { isEditable: false },
    key: 'paginator',
    _id: '00002106',
    fieldviews_id: '00002230',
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
    cta: {
      click: {
        type: 1,
        detail: {
          url: 'addResource',
          view: 'detail',
          data: {
            params: {
              resourceId: 'addResource',
              collection: 'devices',
            },
          },
        },
      },
    },
    edit: { isEditable: true },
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
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collectionId'] != undefined) {
          this.collectionId = params['collectionId'];
        }
        if (params['tabId'] != undefined) {
          this.tabId = params['tabId'];
        }
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          this.tabId = params['tabId'];

          this.commonService.setNavigationKey(this.tabId);
          // if (this.isMagicModeEnabled && this.route.url.includes('search'))
          //   this.getViewMap('');
        }

        if (params['tabId'] == undefined) {
          this.route.navigateByUrl('noPageFound');
        }
      }
    );
    if (
      (this.data && !this.data['isFieldList']) ||
      (this.data && this.data['type'] && this.data['type'] == 'addRelation')
    ) {
      this.displayedColumns.push('name');
    } else {
      this.displayedColumns.push('name');
      this.displayedColumns.push('key');
    }

    if (this.data && this.data['type'] && this.data['type'] == 'addRelation') {
      this.isRelationalModal = true;
    }

    this.getSearchTextSubscription = this.commonService
      .getResourceModalSearchListener()
      .subscribe((result) => {
        this.searchText = result;
        this.activepage = 1;
        this.filterElement['fValue'] = this.searchText;
        this.getTableData();
      });
    if (this.data && this.data.data && this.data.data.selectedOption) {
      this.data.data.selectedOption.check = true;
    }
    this.getTableData();

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((data: { page: number; group: any }) => {
        this.activepage = data.page;
        this.getTableData();
      });
  }

  ngAfterViewInit() {
    // this.element = structuredClone(this.element);
    // this.filterElement.fValue = this.searchText;
  }
  ngOnChanges(changes: SimpleChanges) {}

  getTableData() {
    this.isLoading = true;
    this.collectionTitle = this.collection;
    this.collectionTitle =
      this.collectionTitle.charAt(0).toUpperCase() +
      this.collectionTitle.slice(1);
    if (this.collectionTitle.endsWith('s')) {
      this.collectionTitle = this.collectionTitle.slice(
        0,
        this.collectionTitle.length - 1
      );
    }
    // this.filterElement.placeHolder = this.collectionTitle;
    this.filterElement.placeHolder = 'Search Field';
    this.filterElement.name = this.collectionTitle;

    // if(this.activepage!=1){

    const userCredentials = this.commonService.getUserCredentials();
    const data: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: 'fields',

      fieldViews: [],
      fields: {
        listTable: {
          name: 1,
          key: 1,
          _id: 1,
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${
            (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
            this.itemsPerpage
          }`,
          query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType in [0,1,2,3,4,5,6,7,8,9]`,
        },
        paginator: {
          _id: 1,
          query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType in [0,1,2,3,4,5,6,7,8,9]`,
        },
      },
    };
    if (this.data && this.data.data && this.data.data['expr_user']) {
      data['fields']['listTable'][
        'query'
      ] += ` and ${this.data.data['expr_user']}`;
      data['fields']['paginator'][
        'query'
      ] += ` and ${this.data.data['expr_user']}`;
    }
    if (this.searchText && this.searchText.length > 0) {
      if (!this.data['isFieldList']) {
        data.fields.listTable['search'] = `name regex '${this.searchText}'`;
      } else {
        data.fields.listTable['search'] = `name regex '${this.searchText}'`;
      }
      data.fields.paginator.search = data.fields.listTable.search;
    }
    this.backendService.readv4(data).subscribe((result) => {
      console.log('data in if', result);
      this.isLoading = false;
      this.page_element = {
        fValue: result.result.data.paginator,
        itemPerPage: this.itemsPerpage,
        pageNumber: this.activepage,
        page_type: 'modal',
      };
      if (
        result.result.data.listTable == null ||
        result.result.data.listTable == undefined
      ) {
        this.dataSource = [];
      } else {
        let tableData = result.result.data.listTable;
        const selectedOption = this.data.data.selectedOption;
        tableData.forEach((element: any) => {
          if (selectedOption != undefined) {
            if (selectedOption.check) {
              this.singleSelected = true;
              if (selectedOption.key === element.key) {
                this.singleSelectedID = element._id;
                element['check'] = true;
                this.singleSelectedElement = element;
              }
            }
          } else {
            element['check'] = false;
          }
        });
        // this.dataSource = [];
        this.dataSource = tableData;
      }
    });
    // }
    //  else if(this.data && this.activepage==1){
    //   console.log("data in else if",this.data,this.activepage)
    //   this.isLoading=false
    //   this.page_element = {
    //     fValue: this.data?.data?.result?.data?.paginator,
    //     itemPerPage: this.itemsPerpage,
    //     pageNumber: this.activepage,
    //     page_type: 'modal',
    //   };
    //   if (
    //     this.data?.data?.result?.data?.listTable == null ||
    //     this.data?.data?.result?.data?.listTable == undefined
    //   ) {
    //     this.dataSource = [];
    //   } else {
    //     let tableData = this.data?.data?.result?.data?.listTable;
    //     tableData.forEach((element: any) => {
    //       element['check'] = false;
    //     });
    //     // this.dataSource = [];
    //     this.dataSource = tableData;
    //   }
    // }
  }

  onChecked(element: any) {
    if (element['check']) {
      this.singleSelected = false;
      this.singleSelectedID = '';
      element['check'] = false;
      this.singleSelectedElement = null;
      if (this.data && this.data.data && this.data.data.selectedOption)
        this.data.data.selectedOption.check = false;

      this.chipElement.fValue = 0;
    } else {
      this.singleSelected = true;
      console.log('Not relational modal');
      this.singleSelectedID = element._id;
      element['check'] = true;
      this.singleSelectedElement = element;
      this.data.data.selectedOption = element;
      if (this.data && this.data.data && this.data.data.selectedOption)
        this.data.data.selectedOption.check = true;

      //setting checkboxes false once something else is selected
        this.dataSource.forEach((element:any) => {
          if (element._id != this.singleSelectedElement._id) {
            element['check'] = false;
          }
        });

      this.chipElement.fValue = 1;
    }

    // this.chipElement.fValue = this.singleSelectedElement.length;
    this.chipElement = { ...this.chipElement };
    // this.commonService.setselectElementForAddResource(
    //   this.singleSelectedElement != null
    //     ? {
    //         key: this.singleSelectedElement._id,
    //         name: this.singleSelectedElement.name,
    //       }
    //     : null,
    // );
    // }else{
    //   console.log("This is single selected",this.singleSelectedID);

    //   if(this.singleSelectedID == ''){
    //     this.singleSelectedID = []
    //   }
    //   if (element['check']) {
    //     const index = this.singleSelectedID.indexOf(element._id);
    //     if (index > -1) { // only splice array when item is found
    //       this.singleSelectedID.splice(index, 1); // 2nd parameter means remove one item only
    //     }
    //     element['check'] = false;
    //   } else {
    //     this.singleSelectedID.push(element._id);
    //     element['check'] = true;
    //   }
    // }
  }

  addBtnClicked(addBtn: any) {
    console.log('This is the button ', this.singleSelectedElement);
    const qParams = this.activatedRoute.snapshot.queryParams;

    if (this.singleSelectedID.length > 0) {
      if (this.data.data.eventType != '$pointer$') {
        this.commonService.setDataForChip(this.singleSelectedElement, []);
        this.close();
      } else if (this.data.data.eventType == '$pointer$') {
        this.commonService.setDataForChip([], this.singleSelectedElement);
        this.close();
      }
      //   if(!this.isRelationalModal){
      //     if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
      //       addBtn['cta'] = {
      //         click: {
      //           type: 1,
      //           detail: {
      //             url: 'addResource',
      //             view: 'detail',
      //             data: {
      //               params: {
      //                 resourceType: this.singleSelectedID,
      //                 resourceId: 'addResource',
      //                 collection: qParams['collection'],
      //                 collectionId: qParams['collectionId'],
      //                 tabId: qParams['tabId'],
      //               },
      //             },
      //           },
      //         },
      //       };
      //     } else if(this.data['isFieldList'] && this.data['type'] != 'addRelation') {
      //       console.log('Enetered in Else');

      //       addBtn['cta'] = {
      //         click: {
      //           type: 0,
      //           detail: {
      //             url: 'addExistingField',
      //             data: this.singleSelectedElement,
      //             gridKey: this.data['gridKey'],
      //             layout: this.data['layout'],
      //           },
      //         },
      //       };
      //     }

      //     if (this.searchBar && this.searchBar.cleanUpSubscription)
      //       this.searchBar.cleanUpSubscription(); // Unsubscribing all events in searchbar before calling

      //     this.commonService.callCta(addBtn);

      this.dialogRef.close();
      //   }
      //   else{
      //     this.dialogRef.close(this.singleSelectedID);
      //   }
    } else {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Error',
          message: 'Please select one field',
        },
      });
    }
  }

  close() {
    this.dialogRef.close();
  }

  ngOnDestroy() {
    this.groupByPaginationSubscription &&
      this.groupByPaginationSubscription.unsubscribe();
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
    this.getSearchTextSubscription &&
      this.getSearchTextSubscription.unsubscribe();
  }
}
