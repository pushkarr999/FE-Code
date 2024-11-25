import { Component, Inject, SimpleChanges, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ADD_SIDEBAR_PER_VIEW } from 'src/app/utilities/constants/constants';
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
  constructor(
    private router: Router,
    private backendService: BackendService,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<SeeMoreModalComponent>,
    private activatedRoute: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  displayedColumns: string[] = ['check'];

  activepage: number = 1;
  searchText: string = '';
  itemsPerpage: number = 20;

  isLoading: boolean = false;
  singleSelected: boolean = false;
  singleSelectedElement: any;
  singleSelectedID: string = '';
  typeCollection = '';

  page_element!: FieldInterface & { page_type: string };

  filterElement: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    placeHolder: 'Fields',
    page_type: 'modal',
    fValue: '',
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
    fIcon: 'addIcon',
    theme: {
      border: '#326EE9 1px solid !important',
      'margin-left': '24px',
      width: '61px !important',
      height: '32px !important',
      'border-radius': '4px !important',
      color: '#326EE9',
      'font-family': 'Poppins',
      stroke: '#326EE9 !important',
    },
    name: 'Add',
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

    if (!this.data['isFieldList']) {
      this.displayedColumns.push('name');
    } else {
      this.displayedColumns.push('name');
      this.displayedColumns.push('key');
    }
    this.getSearchTextSubscription = this.commonService
      .getResourceModalSearchListener()
      .subscribe((result) => {
        this.searchText = result;
        this.filterElement['fValue'] = this.searchText;
        this.getTableData();
        console.log('searchtext', this.searchText);
      });

    // this.getTableData();

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((data: { page: number; group: any }) => {
        console.log('Pagination data in add resource modal ', data);
        this.activepage = data.page;
        this.getTableData();
      });


    //   let as = Object.entries(toys)
    //   .filter(([id]) => allowedIds.includes(id)) // Use Array.includes() for lookup
    //   .map(([id, name]) => ({ _id: id, name }));


    //assigning selected data
    if(this.data.fType == 7){
        // if(Array.isArray(this.data.fValue))
        // this.dataSource.push({_id:this.data.fValue.key, name:this.data.fValue.label, check:true});
        if(typeof(this.data.fValue)=='object'){
            this.dataSource = Object.entries(this.data.fValueMap).map(([key, value]) =>({ _id:key, name:value, check: true}))
        }
    }
    else if((this.data.fType == 8 || this.data.fType == 9) && Array.isArray(this.data.fValue)){
    this.dataSource = Object.entries(this.data.fValueMap)
    .filter(([id])=> this.data.fValue.includes(id))
    .map(([key, value]) => ({
        _id: key,  // You can keep `key` as a string or convert it if needed
        name: value,
        check: true
      }));
    }
  }

  ngAfterViewInit() {
    console.log('$ pag');
    // this.element = structuredClone(this.element);
    // this.filterElement.fValue = this.searchText;
  }
  ngOnChanges(changes: SimpleChanges) {
    console.log('$ pag');
  }

  getTableData() {
    this.collectionTitle = this.data['collection'];

    if (!this.data['isFieldList']) {
      this.collectionTitle =
        this.collectionTitle.charAt(0).toUpperCase() +
        this.collectionTitle.slice(1);
      this.filterElement.placeHolder = this.collectionTitle;
      if (this.collectionTitle.endsWith('s')) {
        this.collectionTitle = this.collectionTitle.slice(
          0,
          this.collectionTitle.length - 1,
        );
      }
    }
    this.filterElement.name = this.collectionTitle;
    let collection = this.data['collection'];

    if (!this.data['isFieldList']) {
      this.typeCollection =
        collection.substring(0, collection.length - 1) + 'types';
    } else {
      this.typeCollection = collection;
    }

    const userCredentials = this.commonService.getUserCredentials();
    let listPayload: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        listTable: {
          _id: 1,
          check: 1,
          sort: '',
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${
            (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
            this.itemsPerpage
          }`,
        },
        paginator: {
          sort: 'state sort -1',
        },
        query: '',
      },
      fieldViews: [],
      collection: this.typeCollection,
      showHidden: false,
    };

    if (!this.data['isFieldList']) {
      listPayload.fields.listTable['name'] = 1;
      listPayload.fields.listTable['query'] =
        `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000' and state eq 0`;
      listPayload.fields.paginator['query'] =
        `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000' and state eq 0`;
    } else {
      let url = this.router.url;
      const match = url.match(/\/([^\/?#]+)/);
      if (match && match[1]) {
        let view = match[1];
        let navbarComponents = ADD_SIDEBAR_PER_VIEW[view];
        let magicNavExistingFieldsQuery: any = navbarComponents[2];
        listPayload.fields.listTable['name'] = 1;
        listPayload.fields.listTable['key'] = 1;
        listPayload.fields.listTable['fType'] = 1;
        listPayload.fields.listTable['typeId'] = 1;
        listPayload.collection = 'fields';
        listPayload.fields.listTable['query'] =
          `dbConfig.source eq '${this.data['collection']}' and fType in [${magicNavExistingFieldsQuery}]`;
        listPayload.fields.paginator['query'] =
          `dbConfig.source eq '${this.data['collection']}' and fType in [${magicNavExistingFieldsQuery}]`;
      }
      // `dbConfig.source eq '${this.collection}' and type in [${this.magicNavExistingFieldsQuery}]`
    }

    if (this.searchText && this.searchText.length > 0) {
      if (!this.data['isFieldList']) {
        listPayload.fields.listTable['search'] =
          `name regex '${this.searchText}'`;
      } else {
        listPayload.fields.listTable['search'] =
          `name regex '${this.searchText}'`;
      }
      listPayload.fields.paginator.search = listPayload.fields.listTable.search;
    }
    this.isLoading = true;
    this.backendService.readv4(listPayload).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        if (
          result.result.data.listTable == null ||
          result.result.data.listTable == undefined
        ) {
          this.dataSource = [];
        } else {
          let tableData = result.result.data.listTable;
          tableData.forEach((element: any) => {
            element['check'] = false;
          });
          // this.dataSource = [];
          this.dataSource = tableData;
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
          this.filterElement,
        );

        this.isLoading = false;
      },
      (error: any) => {
        console.log('!! error from read', error);
      },
    );
  }

  onChecked(element: any) {
    if (element['check']) {
      this.singleSelected = false;
      this.singleSelectedID = '';
      element['check'] = false;
      this.singleSelectedElement = null;
    } else {
      this.singleSelected = true;
      this.singleSelectedID = element._id;
      element['check'] = true;
      this.singleSelectedElement = element;
    }
    this.commonService.setselectElementForAddResource(
      this.singleSelectedElement != null
        ? {
            key: this.singleSelectedElement._id,
            name: this.singleSelectedElement.name,
          }
        : null,
    );
    console.log('This is clicked', element);
  }

  addBtnClicked(addBtn: any) {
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
      this.dialogRef.close();
    // }
  }

  close() {
    this.dialogRef.close();
  }

  ngOnDestroy() {
    this.groupByPaginationSubscription &&
      this.groupByPaginationSubscription.unsubscribe();

    this.getSearchTextSubscription &&
      this.getSearchTextSubscription.unsubscribe();
  }
}
