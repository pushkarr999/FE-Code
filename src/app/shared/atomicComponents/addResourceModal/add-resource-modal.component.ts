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
  selector: 'app-add-resource-modal',
  templateUrl: './add-resource-modal.component.html',
  styleUrls: ['./add-resource-modal.component.scss'],
})
export class AddRecourceModalComponent {
  @ViewChild('searchBar') searchBar!: FilterComponent; //Child reference for filter component
  groupByPaginationSubscription!: Subscription;
  getSearchTextSubscription!: Subscription;
  collectionTitle!: string;
  constructor(
    private router: Router,
    private backendService: BackendService,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<AddRecourceModalComponent>,
    private activatedRoute: ActivatedRoute,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  displayedColumns: string[] = ['check'];

  activepage: number = 1;
  searchText: string = '';
  itemsPerpage: number = 20;

  isLoading: boolean = true;
  singleSelected: boolean = false;
  singleSelectedElement: any;
  singleSelectedID: any = '';
  isRelationalModal: boolean = false;
  typeCollection = '';

  page_element!: FieldInterface & { page_type: string };

  filterElement: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    placeHolder: 'Fields',
    page_type: 'modal',
    fValue: '',
  };
  ffilterElement: FieldInterface & { page_type: string } = {
    canEdit: true,
    fIcon: 'search',
    placeholder: 'Search',
    page_type: 'modal',
  };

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
    canEdit: false,
    key: 'paginator',
    _id: '00002106',
    fieldviews_id: '00002230',
  };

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
    console.log('This is the data', this.data);

    if (!this.data['isFieldList'] || this.data['type'] == 'addRelation') {
      this.displayedColumns.push('name');
    } else {
      this.displayedColumns.push('name');
      this.displayedColumns.push('key');
    }

    if (this.data['type'] == 'addRelation') {
      this.isRelationalModal = true;
    }

    this.getSearchTextSubscription = this.commonService
      .getResourceModalSearchListener()
      .subscribe((result) => {
        this.searchText = result;
        this.activepage = 1;
        this.filterElement['fValue'] = this.searchText;
        this.getTableData();
        console.log('searchtext', this.searchText);
      });

    this.getTableData();

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((data: { page: number; group: any }) => {
        console.log('Pagination data in add resource modal ', data);
        this.activepage = data.page;
        this.getTableData();
      });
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

    if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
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

    if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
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

    if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
      listPayload.fields.listTable['name'] = 1;
      listPayload.fields.listTable['query'] =
        `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000' and state eq 0`;
      listPayload.fields.paginator['query'] =
        `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000' and state eq 0`;
    } else if (
      !this.data['isFieldList'] &&
      this.data['type'] == 'addRelation'
    ) {
      listPayload.fields.listTable['name'] = 1;

      //do not include aleady selected ids
      if (
        this.data['selectedValues'] &&
        this.data['selectedValues'].length > 0
      ) {
        listPayload.fields.listTable['query'] =
          `orgs_id in ['${userCredentials.orgId}'] and _id nin [${this.data[
            'selectedValues'
          ].map((item: any) => {
            return `'${item._id}'`;
          })}] and state eq 0`;
        listPayload.fields.paginator['query'] =
          `orgs_id in ['${userCredentials.orgId}'] and _id nin [${this.data[
            'selectedValues'
          ].map((item: any) => {
            return `'${item._id}'`;
          })}] and state eq 0`;
      } else {
        listPayload.fields.listTable['query'] =
          `orgs_id in ['${userCredentials.orgId}'] and state eq 0`;
        listPayload.fields.paginator['query'] =
          `orgs_id in ['${userCredentials.orgId}'] and state eq 0`;
      }
    } else {
      let idsForQuery: any[] = [];
      let existingIds = this.commonService.getNavbarFields();
      let existingNavbarFields = this.commonService.getNavbarPolicy();
      console.log(
        'existing ids to be pushed in navbar array',
        existingIds,
        existingNavbarFields,
      );
      // for (let ids in existingIds) {
      //   idsForQuery.push(existingIds[ids]);
      // }
      for (let id in existingNavbarFields['body']) {
        idsForQuery.push(existingNavbarFields['body'][id]['_id']);
      }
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
        listPayload.fields.listTable['relation.source'] = 1;
        listPayload.collection = 'fields';
        listPayload.fields.listTable['query'] =
          `dbConfig.source eq '${this.data['collection']}' and fType in [${magicNavExistingFieldsQuery}] and state eq 0 `;
        listPayload.fields.paginator['query'] =
          `dbConfig.source eq '${this.data['collection']}' and fType in [${magicNavExistingFieldsQuery}] and state eq 0 `;
        if (idsForQuery.length > 0) {
          listPayload.fields.listTable['query'] +=
            `and _id nin [${idsForQuery.map((id) => `'${id}'`).join(', ')}] `;
          listPayload.fields.paginator['query'] +=
            `and _id nin [${idsForQuery.map((id) => `'${id}'`).join(', ')}] `;
        }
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
    //different expected behaviours for relational modal and others
    if (!this.isRelationalModal) {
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
    } else {
      console.log('This is single selected', this.singleSelectedID);

      if (this.singleSelectedID == '') {
        this.singleSelectedID = [];
      }
      if (element['check']) {
        const index = this.singleSelectedID.indexOf(element._id);
        if (index > -1) {
          // only splice array when item is found
          this.singleSelectedID.splice(index, 1); // 2nd parameter means remove one item only
        }
        element['check'] = false;
      } else {
        this.singleSelectedID.push(element._id);
        element['check'] = true;
      }
    }
    console.log('This is clicked', element);
  }

  addBtnClicked(addBtn: any) {
    console.log('This is the button ', this.data, addBtn);
    const qParams = this.activatedRoute.snapshot.queryParams;

    if (this.singleSelectedID.length > 0) {
      if (!this.isRelationalModal) {
        if (!this.data['isFieldList'] && this.data['type'] != 'addRelation') {
          addBtn['cta'] = {
            click: {
              type: 1,
              detail: {
                url: 'addResource',
                view: 'detail',
                data: {
                  params: {
                    resourceType: this.singleSelectedID,
                    resourceId: 'addResource',
                    collection: qParams['collection'],
                    collectionId: qParams['collectionId'],
                    tabId: qParams['tabId'],
                  },
                },
              },
            },
          };
        } else if (
          this.data['isFieldList'] &&
          this.data['type'] != 'addRelation'
        ) {
          console.log('Enetered in Else');

          addBtn['cta'] = {
            click: {
              type: 0,
              detail: {
                url: 'addExistingField',
                data: this.singleSelectedElement,
                gridKey: this.data['gridKey'],
                layout: this.data['layout'],
              },
            },
          };
        }
        console.log(
          'Add button cta while creating  a new resource',
          addBtn,
          this.singleSelectedElement,
          this.singleSelected,
        );
        if (this.searchBar && this.searchBar.cleanUpSubscription)
          this.searchBar.cleanUpSubscription(); // Unsubscribing all events in searchbar before calling

        this.commonService.callCta(addBtn);

        this.dialogRef.close();
      } else {
        this.dialogRef.close(this.singleSelectedID);
      }
    }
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
