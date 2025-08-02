import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  SimpleChange
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';

import {
  addDataToFvalue,
  addAffectee,
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
  applyAffectedv2,
  isNotPresent,
  returnAPIStatus,
  compareUrlAndObject,
  unflattenObject,
  showAPIStatus,
  findObjectByKey,
  makeHeaderPolicy,
  redirectToMainIfCollectionAbsent
} from 'src/app/utilities/helpers';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { Subscription, debounceTime, filter } from 'rxjs';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { AddRecourceModalComponent } from 'src/app/shared/atomicComponents/addResourceModal/add-resource-modal.component';
import { InviteModalComponent } from 'src/app/shared/atomicComponents/invite-modal/invite-modal.component';
import { DeleteFilterModalComponent } from 'src/app/shared/atomicComponents/deleteFilterModal/delete-filter-modal.component';
import {
  AFFECTED_ACTION,
  API_SUCCESS,
  CONTAINER_BREAKPOINT,
  LOADER_FALLBACK_TIMEOUT,
  REV_TYPE_ENUM,
  REV_VAL_REPRESENTATION
} from 'src/app/utilities/constants/constants';
import {
  IFilter,
  IToaster
} from 'src/app/utilities/interfaces/common.interface';
import { Location } from '@angular/common';
import { SaveFilterModalComponent } from 'src/app/shared/atomicComponents/saveFilterModal/save-filter-modal.component';
import { LISTVIEW_FIELDVIEW } from 'src/app/utilities/constants/headerConstants';

@Component({
  selector: 'app-list-view-component',
  templateUrl: './list-view-component.component.html',
  styleUrls: ['./list-view-component.component.scss']
})
export class ListViewComponent implements OnInit {
  headerGrid: string =
    "'name . . . . . actionButton addButton' 'searchBox searchBox searchBox searchBox . . . paginator'";

  tableData: { [key: string]: any } = {};
  resourceCount: number = 150;
  resourcePerPage: number = 50;
  activePage: number = 1;
  activeGroupbyPage: number = 1;
  isMagicModeEnabled: boolean = false;
  sourceCollection: string = '';
  isLoading: Boolean = true;
  limitFromViewMap: number = 10;
  isListViewLoading: boolean = true;
  isGroupPage: boolean = false;
  viewApiSuccess: boolean = true;
  fieldData: any;
  fieldViewData: any;
  apiData: any;
  showHiddenElement: boolean = false;
  tableKeys: { key: string; elementType: number }[] = [];
  fieldViewIds: string[] = [];
  fieldProjection: any = {};

  groupByElements: any = [];
  filterObject: any = {};
  getCompleteViewMapSubscription!: Subscription;
  activatedRouteSubscription!: Subscription;
  magicModeToggleSubscription!: Subscription;
  paginatorSubscription!: Subscription;
  ctaSubscription!: Subscription;
  applyFilterSubscription!: Subscription;
  updateDataInPolicySubscription!: Subscription;
  groupByExpansionSubscription!: Subscription;
  groupByPaginationSubscription!: Subscription;
  gridInitSubscription!: Subscription;
  timeoutId!: ReturnType<typeof setTimeout>;
  listViewData: { [key: string]: any } = {
    type: 'list',
    data: [{ sId: '001', name: 'DEVICE 1' }]
  };

  groupByData: { [key: string]: any } = {};

  sfgData: any = {
    sfg_type: 'list' // 'list' 'group'
  };

  groupBy: Array<FieldInterface> = [];

  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {}
  };
  gridstackHeaderOptions: any = {
    float: true,
    cellHeight: 16,
    acceptWidgets: false
  };

  isPageChange = false;
  groupResourceCount: any;
  tableLoading = false;
  applyAffecteeSubscription!: Subscription;
  tableCardValueChangesSubscription!: Subscription;
  selectedNavbarField: any;
  navbarPolicy!: { [key: string]: { [key: string]: FieldInterface } };
  isNavigateData = false;

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
    private route: Router,
    private dialog: MatDialog,
    private location: Location
  ) {
    this.applyAffecteeSubscription = this.commonService
      .getApplyAffectee()
      .subscribe((data) => {
        if (data && data.field && !this.isMagicModeEnabled) {
          applyAffectedv2(data, this.gridsterPolicy, commonService);
        }
      });

    const navigatedData = this.route.getCurrentNavigation();
    if (
      navigatedData != null &&
      navigatedData.extras != null &&
      navigatedData.extras.state != null
    ) {
      this.isNavigateData = true;
      const params = navigatedData?.extras?.state;
      console.log(
        'List view navigated data is here constructor',
        navigatedData,
        ' params ',
        params
      );
      if (params) {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          this.tabId = params['tabId'];
          this.commonService.setNavigationKey(this.tabId);
        }
        if (params['collectionId'] != undefined) {
          this.collectionId = params['collectionId'];
        }
        if (params['tabId'] == undefined) {
          this.route.navigateByUrl('noPageFound');
        }

        //re-init flag when route params are changed
        let magicModeAccess = commonService.getMagicModeAccess();
        if (
          params['magic'] != undefined &&
          params['magic'] == 'true' &&
          magicModeAccess == true
        ) {
          this.isMagicModeEnabled = true;
        } else {
          this.isMagicModeEnabled = false;
        }
      }
    } else {
      this.isNavigateData = false;
    }
  }
  collection!: string;
  viewMapKey!: string;

  collectionId!: string;
  tabId!: string;
  viewMap!: ViewMapInterface;
  viewMapId: string = '';
  limit: string = '';
  // sort:

  fields: FieldInterface[] = [];
  fieldViews: FieldInterface[] = [];
  filterObj = {
    search: '',
    query: '',
    groupBy: ''
  };
  groupByApplied: boolean = false;
  applyFilterObj!: any;
  grpArr: string[] = [];
  currGrp: string | undefined = '';
  isFilterApply = false;
  sortInViewMap!: string;
  // dataSource!: any;

  dataSource = new MatTableDataSource<any>([]);

  columnWidth = 100;
  groupId = 1;
  element = this.gridsterPolicy['body']['childs'];
  navigation!: any;
  breadcrumb!: BreadcrumbInterface[];
  selectedElement: FieldInterface | null = null;
  sourceFieldView = '';

  ngOnInit() {
    //set the magic mode flag
    console.log(
      'List view navigated data is here url magic mode ',
      this.location.path()
    );

    this.tableCardValueChangesSubscription = this.commonService
      .getTableCardValueChanges()
      .subscribe((row: any) => {
        // console.log('$socket receiveed in list');
        this.applyAffecteeInTable();
      });

    if (
      this.location.path().includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.isMagicModeEnabled = true;
    } else {
      this.isMagicModeEnabled = false;
    }

    this.commonService.setDeleteTableItems([]);

    this.gridInitSubscription = this.commonService
      .getGridInitialized()
      .pipe(
        filter((element: string) => {
          return element == 'table';
        })
      )
      .subscribe((element: string) => {
        console.log('This is the element table');

        if (element == 'table') {
          this.tableLoading = false;
          clearTimeout(this.timeoutId);
        }
      });

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        // console.log("Change detected in queryParams",params)
        if (!this.isNavigateData) {
          if (params['collection'] != undefined) {
            this.collection = params['collection'];
            this.tabId = params['tabId'];
            this.commonService.setNavigationKey(this.tabId);
          }
          if (params['collectionId'] != undefined) {
            this.collectionId = params['collectionId'];
          }
          if (params['tabId'] == undefined) {
            this.route.navigateByUrl('noPageFound');
          }
          const navbarPolicy = this.commonService.getNavbarPolicy();
          if (navbarPolicy && navbarPolicy['body']) {
            console.log('clearing modalset', navbarPolicy['body'], this.tabId);
            if (navbarPolicy['body'][this.tabId]) {
              this.sourceFieldView = navbarPolicy['body'][this.tabId]
                .fieldviews_id as string;
            }

            // alternative to finding sourceFieldview, checking clicked navbar field and matching with tab id
            if (!this.sourceFieldView) {
              const currentModel = this.commonService.getClickedNavbarField();
              this.sourceFieldView = currentModel?.fieldviews_id;
              console.log(
                'soruceFieldviews after',
                this.sourceFieldView,
                currentModel
              );
            }
          }
        }
        //re-init flag when route params are changed
        const previousTabId = this.commonService.getPreviousUrl();
        if (params['magic'] != undefined || this.tabId !== previousTabId) {
          if (
            params['magic'] == 'true' &&
            this.commonService.getMagicModeAccess() == true
          ) {
            this.isMagicModeEnabled = true;
          } else {
            this.isMagicModeEnabled = false;
          }
          console.log('clearing modalsas', this.sourceFieldView);
          if (this.sourceFieldView) {
            //clear selected groupby items
            this.commonService.setGroupbySelected({});

            this.commonService.setFilter({
              [this.sourceFieldView as string]: {
                filterAndGroupBy: '',
                completeQuery: '',
                saved_section: '',
                searchText: '',
                query: '',
                groupBy: ''
              }
            });
            this.commonService.setChipsForFilter([]);
          }
        }
        this.commonService.setPreviousUrl(this.tabId);
      }
    );
    // this.resourceId = this.route.url.split('/').at(-1) as string;

    this.getCompleteViewMapSubscription = this.commonService
      .getCompleteViewMap()
      .subscribe((completeViewMap: any) => {
        console.log('This is my complete viewMap', completeViewMap);
        if (this.viewMapId == completeViewMap._id)
          this.viewMap = completeViewMap.view;
        //getting sort for viewmap read after updating viewmap properties
        if (completeViewMap?.srt) {
          this.sortInViewMap = completeViewMap?.srt;
          console.log('got viewmapp in list view', completeViewMap);
        }
        //getting itemsPerPage for viewmap read after updating viewmap properties
        if (completeViewMap?.lmt) {
          this.limitFromViewMap = completeViewMap?.lmt;
          this.resourcePerPage = this.limitFromViewMap;
        }
      });

    this.applyFilterSubscription = this.commonService
      .getApplyFilterListener()
      .subscribe((obj1) => {
        // console.trace('Obj of applyFilterSubscription ', obj1);
        if (obj1[this.sourceFieldView]) {
          const obj = obj1[this.sourceFieldView];
          obj.groupBy.length > 0
            ? (this.sfgData.sfg_type = 'group')
            : (this.sfgData.sfg_type = 'list');
          // this.isListViewLoading = true;
          this.commonService.setFilter({
            [this.sourceFieldView as string]: { ...this.filterObj, ...obj }
          });
          this.filterObject = obj;
          if (this.isMagicModeEnabled) {
            //   {
            //     "filterAndGroupBy": "",
            //     "completeQuery": "",
            //     "saved_section": "",
            //     "searchText": "",
            //     "query": "",
            //     "groupBy": "",
            //     "parameters": [
            //         {
            //             "id": "00056796",
            //             "name": "Device Name",
            //             "editableValue": "live",
            //             "isEditing": true,
            //             "type": "value",
            //             "key": "name"
            //         }
            //     ]
            // }
            this.filterObj.search = '';
            this.filterObj.groupBy = '';
            this.filterObj.query = '';
          }
          this.activePage = 1;
          this.resourcePerPage = this.limitFromViewMap;
          this.isFilterApply = true;
          this.applyFilter(obj);
        }
      });

    //when we update field, fieldview update it in policy
    this.updateDataInPolicySubscription = this.commonService
      .getUpdateDataInPolicyListener()
      .subscribe((element: any) => {
        console.log('This is the updated data', element);
        if (
          element.type == 'field' ||
          element.type == 'form_global_fields' ||
          element.type == 'form_fields'
        ) {
          const unflattenData: any = unflattenObject(element.data);
          console.log('This is the updated data unflattenData ', unflattenData);
          for (let field of this.fieldData) {
            if (field._id == element.data._id) {
              let dataKeys = Object.keys(unflattenData);
              for (let dataKey of dataKeys) {
                if (
                  typeof unflattenData[dataKey] === 'object' &&
                  !Array.isArray(unflattenData[dataKey])
                ) {
                  for (let subDataKeys of Object.keys(
                    unflattenData[dataKey] || {}
                  )) {
                    console.log('This is updated data field ', field);
                    field[dataKey][subDataKeys] =
                      unflattenData[dataKey][subDataKeys];
                  }
                } else {
                  field[dataKey] = unflattenData[dataKey];
                }
              }
            }
          }

          makeGridsterPolicy(
            this.gridsterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            this.apiData,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            this.sfgData.sfg_type,
            this.filterObj
          );
        }

        if (
          element.type == 'fieldView' ||
          element.type == 'form_global_fieldviews' ||
          element.type == 'form_fieldviews'
        ) {
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              if (fieldView._id == element.data._id) {
                if (fieldView.view) fieldView.view = element.data.view;
              }
            }
          }

          makeGridsterPolicy(
            this.gridsterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            this.apiData,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            this.sfgData.sfg_type,
            this.filterObj
          );
        }

        if (element.type == 'delete') {
          let viewMap = element.data.viewMap;
          this.gridsterPolicy['body'] = structuredClone(viewMap.view.body);
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.fieldViews) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.gridsterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            this.apiData,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            this.sfgData.sfg_type,
            this.filterObj
          );
        }

        if (element.type == 'reorder') {
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.gridsterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            this.apiData,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            this.sfgData.sfg_type,
            this.filterObj
          );
        }

        if (element.type == 'create') {
          let viewMap = element.data.viewMap;
          this.gridsterPolicy['body'] = structuredClone(viewMap.view.body);

          //push field and fieldViews
          if (this.fieldData) {
            let createdFields = element.data.field;
            for (let fields of createdFields) {
              this.fieldData.push(fields.data);
            }
          }

          if (this.fieldViewData) {
            let createdFieldViews = element.data.fieldViews;
            for (let fieldViews of createdFieldViews) {
              this.fieldViewData.push(fieldViews.data);
            }
          }

          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.gridsterPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            this.apiData,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage, //always first page is 1 while init
            this.commonService,
            this.sfgData.sfg_type,
            this.filterObj
          );
        }
      });

    this.magicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.isMagicModeEnabled = element['isMagicEnabled'];
        //If groupby is applied and user navigates to magic mode then open normal list view
        // if (this.sfgData.sfg_type === 'group') {
        this.commonService.setTableDataLoader(true);
        this.getViewMap(true);
        // }
      });

    //! WRITE LOGIC TO CHANGE PAGE
    this.paginatorSubscription = this.commonService
      .getPageListener()
      .subscribe((page: number) => {
        this.activePage = page;
        this.isGroupPage = false;
        this.isPageChange = true;
        this.applyFilter(this.filterObject);
        console.log('applying filter pagelistener ', page);
        return;
      });

    this.ctaSubscription = this.commonService
      .getCtaListener()
      // .pipe(debounceTime(100)) //!WHY DO WE HAVE THIS DEBOUNCE? IT MESSES UP THE ADDRESOURCEMODAL OPENING TIME
      .subscribe((element: FieldInterface) => {
        // console.log('list view loading, cta called');
        if (element.cta) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
          this.selectedNavbarField = this.commonService.getClickedNavbarField();
          this.navbarPolicy = this.commonService.getNavbarPolicy();
          if (this.navbarPolicy) {
            console.log(
              'navbar policy in list view',
              this.navbarPolicy,
              this.selectedNavbarField?.expr?.user
            );
          }
        }
      });

    this.groupByExpansionSubscription = this.commonService
      .getExpansionOpenGroupBy()
      .subscribe((value: any) => {
        this.isGroupPage = true;

        const previousSelectedGroupBy = this.commonService.getSelectedGroupBy();
        if (previousSelectedGroupBy != undefined) {
          this.commonService.setPreviousSelectedGroupBy(
            previousSelectedGroupBy
          );
        }
        // else {
        //   this.commonService.setPreviousSelectedGroupBy(value);
        // }
        this.gridsterPolicy['body'] = structuredClone(
          this.gridsterPolicy['body']
        );
        this.filterObj = value.groupby;
        const group = value.groupby.groupBy.split(' ');
        if (group.length != 0) this.currGrp = group[0];
        this.grpArr = group.slice(1);
        // if (this.grpArr.length != 0) this.currGrp = this.grpArr[0];
        // this.currGrp = this.grpArr.shift();
        this.resourcePerPage = value.paginator.itemPerPage;
        this.activePage = value.paginator.pageNumber;
        this.commonService.setSelectedGroupBy(value);
        this.tableLoading = true;
        if (this.timeoutId == undefined) this.loaderFallBackCondition();
        this.groupByClicked(value);
      });

    this.getViewMap();
  }

  ngOnChanges(changes: SimpleChange) {}

  ngOnDestroy() {
    console.log('$list view Destroyed');
    this.commonService.setSelectedElementKey({
      key: '',
      grid: '',
      gridKey: ''
    });

    if (this.tableCardValueChangesSubscription) {
      this.tableCardValueChangesSubscription.unsubscribe();
    }
    this.updateDataInPolicySubscription &&
      this.updateDataInPolicySubscription.unsubscribe();
    this.activatedRouteSubscription &&
      this.activatedRouteSubscription.unsubscribe();
    this.magicModeToggleSubscription &&
      this.magicModeToggleSubscription.unsubscribe();
    this.paginatorSubscription && this.paginatorSubscription.unsubscribe();
    this.ctaSubscription && this.ctaSubscription.unsubscribe();
    this.applyFilterSubscription && this.applyFilterSubscription.unsubscribe();
    this.groupByExpansionSubscription &&
      this.groupByExpansionSubscription.unsubscribe();
    this.groupByPaginationSubscription &&
      this.groupByPaginationSubscription.unsubscribe();
    this.commonService.setItemsPerPage(null);
    this.applyAffecteeSubscription &&
      this.applyAffecteeSubscription.unsubscribe();
    if (this.getCompleteViewMapSubscription)
      this.getCompleteViewMapSubscription.unsubscribe();
    if (this.gridInitSubscription) this.gridInitSubscription.unsubscribe();
    clearTimeout(this.timeoutId);
  }

  //This function is responsible to get the view_map onInit
  getViewMap(switchList = false) {
    console.log('....getViewMap called');
    this.isListViewLoading = true;
    this.tableLoading = true;
    if (this.timeoutId == undefined) this.loaderFallBackCondition();
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      tabId: this.tabId,
      source: this.collectionId,
      viewType: 1
    };

    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        console.log('!! response from read');
        // this.tableData = [];
        // result.data[0]
        this.viewMap = result.result.viewmaps[0].view;
        this.viewMapId = result.result.viewmaps[0]._id;
        this.sourceCollection = result.result.viewmaps[0].source;
        this.limitFromViewMap = result.result.viewmaps[0].lmt || 10;
        this.resourcePerPage = this.limitFromViewMap;
        let sortFromViewMap = result.result.viewmaps[0].srt;
        this.sortInViewMap = sortFromViewMap;
        this.commonService.setCompleteViewMap(result.result.viewmaps[0]);

        const fields = result.result.fields;
        let saveSearch = result.result.viewmaps[0].saveSearch;
        this.commonService.setItemsPerPage(this.limitFromViewMap);

        this.commonService.setViewDetails(this.viewMap, this.viewMapId);
        //remember source of the viewMap
        let passObj = {
          isMagicEnabled: this.isMagicModeEnabled,
          source: this.sourceCollection
        };
        const filterbySaveSearch: Record<string, any> = {};
        if (saveSearch && !this.isMagicModeEnabled) {
          const getSaveSearchField = fields.find(
            (f: FieldInterface) => f._id === saveSearch
          );
          console.log(
            'List view getViewMap getSaveSearchField ',
            getSaveSearchField
          );
          if (getSaveSearchField) {
            const saveSearchVal = getSaveSearchField.value;
            console.log('List view getViewMap saveSearchValue ', saveSearchVal);
            const saveSearchSplit = saveSearchVal.split(' ');
            console.log(
              'List view getViewMap saveSearchSplit ',
              saveSearchSplit
            );
            const groupArr = [];
            const filterArr = [];
            for (let ssP of saveSearchSplit) {
              if (ssP === 'and' || ssP === 'or') {
                filterArr.push(ssP);
              } else {
                const getActualField: FieldInterface = fields.find(
                  (f: FieldInterface) => f._id === ssP
                );
                if (getActualField) {
                  if (getActualField.fType == REV_TYPE_ENUM.FILTER) {
                    filterArr.push(getActualField.expr?.user);
                  } else {
                    groupArr.push(`${getActualField.key}`);
                  }
                }
              }
            }

            filterbySaveSearch['filterAndGroupBy'] = saveSearchVal;
            filterbySaveSearch['completeQuery'] = `${
              filterArr.length != 0 ? filterArr.join(' ') + ' ' : ''
            }${groupArr.join(' ')}`;
            filterbySaveSearch['saved_section'] = getSaveSearchField.key;
            if (filterArr.length != 0)
              filterbySaveSearch['query'] = filterArr.join(' ');
            if (groupArr.length != 0) {
              filterbySaveSearch['groupBy'] = groupArr.join(' ');
              this.sfgData.sfg_type = 'group';
            }
            if (Object.keys(filterbySaveSearch).length !== 0) {
              this.filterObj = { ...this.filterObj, ...filterbySaveSearch };
              this.commonService.setFilter({
                [this.sourceFieldView]: this.filterObj as any
              });
            }
            console.log(
              'List view getViewMap filterbySaveSearch ',
              filterbySaveSearch
            );
          }
        }
        // this.commonService.setMagicModeToggle(passObj);

        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

        let query: any = [];
        if (filterbySaveSearch['query']) {
          query = filterbySaveSearch['query'];
        }
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];

        this.tableKeys = tableKeys || [];
        this.fieldViewIds = fieldViewIDs || [];
        this.commonService.setFieldViewsId(fieldViewIDs);
        this.commonService.setFieldProjection(projection);
        this.commonService.setTableKeys(this.tableKeys);
        this.fieldProjection = projection;
        let limit = '',
          skip = '',
          sort = '';

        if (tableKeys !== undefined && tableKeys.length > 0) {
          // query = 'state eq 0'; //! DONT KNOW WHY THIS WAS THERE PLEASE CHECK
          // query = `orgs_id in ['${userCredentials.orgId}']`; //To get data wrt to orgs id
          // query = '';
          // [
          //   // [tableKeys[0], 'skip', this.activePage - 1],
          //   // [tableKeys[0], 'limit', this.resourcePerPage],
          // ];
          // limit = `${tableKeys[0]} limit ${this.resourcePerPage}`;
          // let tableKey=''
          // tableKeys.forEach()

          let tablekey = tableKeys.find((tablekey: any) => {
            return tablekey.elementType == 0;
          });

          if (this.activePage < 1) {
            this.activePage = 1;
          }
          skip = `${tablekey.key} skip ${
            (this.activePage - 1) * this.limitFromViewMap
          }`;

          //> update here to get skip, limit and sort from result of getView
          if (this.limitFromViewMap != undefined) {
            limit = `${tablekey.key} limit ${this.limitFromViewMap}`;
          } else {
            limit = '';
          }
          //skip = `${tableKeys[0]} skip 0`;
          if (sortFromViewMap != undefined) {
            sort = sortFromViewMap;
          } else {
            sort = '';
          }
        }
        this.commonService.setLimitAndSort(
          this.limitFromViewMap,
          sortFromViewMap
        );
        if (switchList) this.sfgData.sfg_type = 'list';
        let isFilter = false;
        const getFilter = this.commonService.getFilter();
        console.log('Get filter value is here ', getFilter);
        if (getFilter && getFilter[this.sourceFieldView]) {
          for (let filt in getFilter[this.sourceFieldView]) {
            if ((getFilter[this.sourceFieldView] as any)[filt]) {
              isFilter = true;
              if (filt === 'groupBy') {
                getFilter[this.sourceFieldView][filt].length > 0
                  ? (this.sfgData.sfg_type = 'group')
                  : (this.sfgData.sfg_type = 'list');
              }
            }
          }
          console.log('Get filter value is here isFilter flag ', isFilter);
          if (isFilter) {
            this.filterObject = getFilter[this.sourceFieldView];
            this.activePage = 1;
            this.resourcePerPage = this.limitFromViewMap;
            this.isFilterApply = true;
            this.applyFilter(getFilter[this.sourceFieldView]);
          } else {
            this.getViewData(
              query,
              projection,
              fieldviews_id,
              skip,
              limit,
              sort
            ); //! PLEASE ADD QUERY OBJECT AGAIn
          }
        } else {
          this.getViewData(query, projection, fieldviews_id, skip, limit, sort); //! PLEASE ADD QUERY OBJECT AGAIn
        }
      },
      (error) => {
        console.log('!! error from read', error, data);
        this.isListViewLoading = false;
        this.tableLoading = false;
        clearTimeout(this.timeoutId);
        this.viewApiSuccess = false;
        console.log('Error in getting view map', error, data);
        this.commonService.setNotFoundId(data.tabId);

        redirectToMainIfCollectionAbsent(error, this.route, this.snackBar);
      }
    );
  }

  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    skip: string,
    limit: string,
    sort: string
  ) {
    let projectionTemp = structuredClone(projection);
    this.isListViewLoading = true;
    this.tableLoading = true;
    if (this.timeoutId == undefined) this.loaderFallBackCondition();
    let newFieldFormat = newGETFormat(
      projectionTemp,
      query,
      this.tableKeys,
      '',
      skip,
      limit,
      sort
    );

    const userCredentials = this.commonService.getUserCredentials();
    if (this.isMagicModeEnabled) {
      this.filterObj.search = '';
      this.filterObj.groupBy = '';
      this.filterObj.query = '';
    }
    if (
      this.filterObj.search != undefined &&
      this.filterObj.search.length > 0
    ) {
      this.tableKeys.forEach((tableKey) => {
        newFieldFormat[tableKey.key]['search'] = this.filterObj.search;
      });
    }
    if (
      this.filterObj.groupBy != undefined &&
      this.filterObj.groupBy.length > 0 &&
      this.sfgData.sfg_type === 'group'
    ) {
      this.grpArr = this.filterObj.groupBy.split(' ');
      this.commonService.setGroupByArr(structuredClone(this.grpArr));
      this.currGrp = this.grpArr.shift();
      // this.currGrp = this.grpArr[0];

      this.tableKeys.forEach((tableKey) => {
        newFieldFormat[tableKey.key]['groupBy'] =
          tableKey.key + " groupBy '" + this.currGrp + "'";
      });
    } else {
      this.grpArr = [];
      this.commonService.setGroupByArr(this.grpArr);
      // this.currGrp = '';
    }

    this.tableKeys.forEach((tableKey) => {
      if (
        newFieldFormat[tableKey.key] &&
        newFieldFormat[tableKey.key]['query'].length <= 0
      ) {
        delete newFieldFormat[tableKey.key]['query'];
      }
    });

    if (this.tableKeys.length === 1) {
      const tableKey = this.tableKeys[0].key;
      this.selectedNavbarField = this.commonService.getClickedNavbarField();
      console.log('input for filter... updatedd ', this.selectedNavbarField);
      if (!!newFieldFormat[tableKey]) {
        // newFieldFormat.paginator = { _id: 1 };
        if (newFieldFormat[tableKey].query) {
          if (newFieldFormat[tableKey].search)
            if (newFieldFormat[tableKey].groupBy)
              if (this.selectedNavbarField?.expr?.user) {
                // newFieldFormat.paginator.query = newFieldFormat[tableKey].query;
                // newFieldFormat.paginator.search = newFieldFormat[tableKey].search;
                // newFieldFormat.paginator.groupBy =
                //   newFieldFormat[tableKey].groupBy;
                if (
                  newFieldFormat[tableKey].query &&
                  newFieldFormat[tableKey].query.length > 0
                ) {
                  newFieldFormat[tableKey].query +=
                    this.selectedNavbarField?.expr?.user;
                } else if (
                  isNotPresent(newFieldFormat[tableKey].query) ||
                  newFieldFormat[tableKey].query.length == 0
                ) {
                  newFieldFormat[tableKey].query =
                    this.selectedNavbarField?.expr?.user;
                }
                // newFieldFormat.paginator.query+= this.selectedNavbarField.expr.user  //!SHUBHAM CHANGE THIS LATER
              }
        }
        console.log(
          'adding query',
          this.selectedNavbarField?.expr?.user,
          newFieldFormat
        );
        if (this.selectedNavbarField?.expr?.user) {
          if (newFieldFormat[tableKey]['query']) {
            newFieldFormat[tableKey]['query'] +=
              this.selectedNavbarField.expr.user;
            newFieldFormat.paginator['query'] +=
              this.selectedNavbarField.expr.user;
          } else {
            newFieldFormat[tableKey].query = this.selectedNavbarField.expr.user;
            // newFieldFormat.paginator.query = this.selectedNavbarField.expr.user;
          }
        }
      }
    }

    fieldviews_id = fieldviews_id.filter((_id: string) => _id != '');

    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection: this.collection,
      showHidden: this.showHiddenElement
    };

    this.commonService.setDeleteTableItems([]);
    this.commonService.setTableDataLoader(true); //save mat kar na bhai error aagayaaaa
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('!! response from read');
        // makeGridsterPolicy()

        // makeGridsterPolicy()
        // ! softCode this later
        if (result.result.data) {
          // if (result.result.data['deviceCount']) {
          //   this.resourceCount = result.result.data['deviceCount'];
          // } else {
          // this.resourceCount = result.result.data['fieldsCount'];
          // }
          // this.resourcePerPage=
        }

        this.fieldData = result.result.fields;
        this.fieldViewData = result.result.fieldView;

        //failsafe condition if table has incorrect layout
        for (let data of this.fieldViewData) {
          if (
            data?.view['1240']?.valRepresentation ==
            REV_VAL_REPRESENTATION['TABLE']
          ) {
            data.view['1240'].layout.x = 0;
            data.view['1240'].layout.y = 0;
          }
        }

        this.apiData = result.result.data;

        if (!this.isPageChange && !this.isGroupPage) {
          this.gridsterPolicy['header'] = structuredClone(
            this.viewMap.header
          ) as any;
          // makeGridsterPolicy(
          //   this.gridsterPolicy['header'],
          //   result.result.fields,
          //   result.result.fieldView || [],
          //   result.result.data,
          //   this.resourceCount, //pass deviceCount here
          //   this.resourcePerPage, //pass items per page hardcode 50
          //   this.activePage, //always first page is 1 while init
          //   this.commonService
          // );

          makeHeaderPolicy(
            this.gridsterPolicy['header'],
            LISTVIEW_FIELDVIEW,
            result.result.data,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage,
            { name: this.collection, id: this.collectionId },
            this.viewMap['body'],
            1,
            this.commonService
          );
        } else if (!this.isMagicModeEnabled) {
          makeHeaderPolicy(
            this.gridsterPolicy['header'],
            LISTVIEW_FIELDVIEW,
            result.result.data,
            this.resourceCount, //pass deviceCount here
            this.resourcePerPage, //pass items per page hardcode 50
            this.activePage,
            { name: this.collection, id: this.collectionId },
            this.viewMap['body'],
            1,
            this.commonService
          );
          for (let headerKey in this.gridsterPolicy['header']) {
            if (
              this.gridsterPolicy['header'][headerKey]['1240'] != undefined &&
              this.gridsterPolicy['header'][headerKey]['1240']
                .valRepresentation == 24
            ) {
              if (!this.isGroupPage) {
                this.gridsterPolicy['header'][headerKey]['1240'].itemCount =
                  this.resourceCount;
                this.gridsterPolicy['header'][headerKey]['1240'].itemPerPage =
                  this.resourcePerPage;
                this.gridsterPolicy['header'][headerKey]['1240'].pageNumber =
                  this.activePage;
                this.gridsterPolicy['header'][headerKey] = {
                  ...this.gridsterPolicy['header'][headerKey]
                };
              } else {
                let key: any = this.gridsterPolicy['header'][headerKey].key;

                this.groupResourceCount = result.result.data[key];
                // console.log('updated fvalue ');
              }
            }
          }
        }

        this.gridsterPolicy['body'] =
          !!this.gridsterPolicy['body'] &&
          Object.keys(this.gridsterPolicy['body']).length != 0 &&
          this.sfgData.sfg_type === 'group' &&
          !this.isFilterApply &&
          Array.isArray(result.result.data.listTable) &&
          result.result.data.listTable.length > 0
            ? this.gridsterPolicy['body']
            : (structuredClone(this.viewMap.body) as any);
        // if (this.sfgData.sfg_type === 'list') {
        // Global field and fieldviews
        this.commonService.setTempFieldsAndFieldViews({
          fields: result.result.fields,
          fieldViews: result.result.fieldView
        });
        // }
        makeGridsterPolicy(
          this.gridsterPolicy['body'],
          this.sfgData.sfg_type == 'list'
            ? result.result.fields
            : this.commonService.getTempFieldsAndFieldViews().fields,
          this.sfgData.sfg_type == 'list'
            ? result.result.fieldView
            : this.commonService.getTempFieldsAndFieldViews().fieldViews,
          result.result.data,
          this.resourceCount, //pass deviceCount here
          this.resourcePerPage, //pass items per page hardcode 50
          this.activePage, //always first page is 1 while init
          this.commonService,
          this.sfgData.sfg_type,
          this.filterObj
        );
        // console.log("to be added in groupby element", result);

        this.tableKeys.forEach((tableKey) => {
          this.groupByElements = result.result?.data
            ? result.result?.data[tableKey.key]
            : [];
        });
        Object.keys(this.gridsterPolicy['body']).forEach((bd: any) => {
          if (!!this.gridsterPolicy['body'][bd].groupChild) {
            // const selectedGroup = this.commonService.getSelectedGroupBy();
            // const fValue = this.gridsterPolicy['body'][bd].fValue;
            // const selectedGroupByIndex = fValue.findIndex(
            //   (fV: any) => fV.value === selectedGroup.value
            // );
            // console.log(
            //   'Selected index in grister loop ',
            //   selectedGroupByIndex
            // );
            // if (selectedGroupByIndex != -1) {
            //   this.gridsterPolicy['body'][bd].fValue[
            //     selectedGroupByIndex
            //   ].childs = this.gridsterPolicy['body'][bd].groupChild;
            //   this.gridsterPolicy['body'][bd].fValue[
            //     selectedGroupByIndex
            //   ].check = true;
            // }
            const updatedFValue = addDataToFvalue(
              this.gridsterPolicy['body'][bd].fValue,
              this.commonService,
              this.gridsterPolicy['body'][bd].groupChild,
              this.sfgData.sfg_type,
              this.filterObj,
              this.activeGroupbyPage,
              this.groupResourceCount
            );

            this.gridsterPolicy['body'][bd].fValue = updatedFValue;
          }
        });
        this.isFilterApply = false;
        this.groupByElements = result.result.data;

        if (this.grpArr.length > 0) {
          this.createSfgData(this.gridsterPolicy['body']);
        }

        this.commonService.emitGridster(this.gridsterPolicy);
        addAffectee(this.commonService);
        this.applyAffecteeInTable();
        this.commonService.setMagicModeLoaderListener(false);
        this.commonService.setTableDataLoader(false);
        // this.tableLoading = false;
        this.isListViewLoading = false;
        this.isGroupPage = false;
        this.activeGroupbyPage = 1;
        //Breadcrumb logic for setting on list view
        if (!this.isMagicModeEnabled) {
          const navbarData = this.commonService.getNavbarPolicy();
          if (navbarData && !!navbarData['body']) {
            this.setSelectedModel(
              navbarData['body'],
              this.tabId,
              this.collectionId
            );
            if (this.selectedElement != null) {
              this.setBreadCrumb(this.selectedElement, 'list', {
                tabId: this.tabId,
                collection: this.collection,
                collectionId: this.collectionId
              });
            }
          }
        }
        // this.commonService.changePage(this.activePage);
      },
      (error: any) => {
        // this.tableLoading = false;
        this.commonService.setTableDataLoader(false);
        this.isListViewLoading = false;
        this.tableLoading = false;
        clearTimeout(this.timeoutId);
        let data: any = {};

        //make table blank after error in search
        data[this.tableKeys[0].key] = null;
        makeGridsterPolicy(
          this.gridsterPolicy['body'],
          this.fields,
          this.fieldViews,
          data,
          this.resourceCount, //pass deviceCount here
          this.resourcePerPage, //pass items per page hardcode 50
          this.activePage, //always first page is 1 while init
          this.commonService,
          this.sfgData.sfg_type,
          this.filterObj
        );
        //
        console.log('!! error from read', error);
      }
    );
  }
  applyAffecteeInTable() {
    // console.log('$tablecard applyAffecteeInTable', this.gridsterPolicy['body']);
    for (let table in this.gridsterPolicy['body']) {
      // console.log('$tablecard perPOl ', table);

      for (let pol in this.gridsterPolicy['body'][table].childs) {
        if (this.gridsterPolicy['body'][table].childs) {
          const perPol = (this.gridsterPolicy['body'][table].childs as any)[
            pol
          ];
          // console.log('$tablecard perPOl ', perPol);
          if (
            (!!perPol.affectee && perPol.affectee.length != 0) ||
            (!!perPol['1240'] &&
              !!perPol['1240'].affectee &&
              perPol['1240'].affectee.length != 0)
          ) {
            const affectee: any = perPol.affectee;
            // console.log(
            //   '$tablecard Per pol affectee is here $tablecard',
            //   affectee
            // );
            for (let aff of affectee) {
              if (
                !!aff.action &&
                aff.action.includes(AFFECTED_ACTION['onLoad'])
              ) {
                // console.log(
                //   'Logging the state of componentPolicy listview',
                //   this.gridsterPolicy,
                //   aff
                // );
                const tableField = structuredClone(
                  findObjectByKey(
                    this.gridsterPolicy['body'],
                    this.tableKeys[0].key
                  )
                );
                tableField['1240']?.fValue?.find((rowValue: any) => {
                  // commonService.setApplyAffectee(aff);
                  if (this.gridsterPolicy != null && aff) {
                    // setTimeout(() => {
                    rowValue = applyAffectedv2(
                      { field: aff },
                      this.gridsterPolicy,
                      this.commonService,
                      false,
                      true,
                      rowValue
                    );
                    tableField.fValue = tableField.fValue.map((row: any) => {
                      if (
                        (row.idx !== undefined &&
                          rowValue.idx !== undefined &&
                          row.idx === rowValue.idx) ||
                        (row.idx === undefined &&
                          rowValue.idx === undefined &&
                          row._id === rowValue._id)
                      ) {
                        // console.log(
                        //   '$changing row due to affected ',
                        //   row,
                        //   rowValue,
                        //   row.idx == rowValue.idx,
                        //   row._id == rowValue._id
                        // );
                        row = rowValue;
                      }
                      return row;
                    });
                    // console.log('$tablecard $rowID ', tableField._id, rowValue);

                    this.commonService.setTableCardAffectedChanges(tableField);
                    // }, 5000);
                  }
                });
                // if (!!genericPolicy) {
                //   applyAffectedv2({ field: aff }, genericPolicy);
                // }
              }
            }
          }
        }
      }
    }
  }
  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'addResourceModal':
            this.addResourceModal(element);
            break;
          case 'importResourceModal':
            this.importResourceModal(element);
            break;
          case 'inviteModal':
            this.inviteModal(element);
            break;
          case 'updateAsset':
            this.updateAsset(element);
            break;
          case 'remove':
          case 'archive':
            this.actionClicked(element);
            break;
          case 'exportList':
            this.exportData(element);
        }
      }
    }
  }
  updateAsset(field: FieldInterface) {
    const value = field.row;
    if (isNotPresent(value)) {
      return;
    }
    console.log('$updateAsset', value);

    const navbarFieldsData = this.commonService.getNavbarFieldsData();
    const collectionField = navbarFieldsData.find((field) => {
      return field.key == this.collection;
    });
    const collectionName = collectionField?.name?.slice(0, -1);

    const userCredentials = this.commonService.getUserCredentials();
    const publishDialog = this.dialog.open(SaveFilterModalComponent, {
      height: '10rem',
      width: '27rem',
      data: {
        header: 'Retrieve',
        bodyText: `Are you sure you want to Retrieve ${collectionName}? Once retrieved, it will overwrite existing record`,
        footerBtn: {
          name: 'Retrieve',
          key: 'saveCurrentFilter',
          disabled: false,
          1240: {
            theme: {
              border: '1px solid #326EE9 !important',
              'font-family': 'poppins',
              '--btn-hover-color': '#F8F9FA',
              '--btn-click-color': '#E9ECEF',
              '--button-disabled-color': 'yellow  '
            },
            isVisible: true,
            // fIcon: 'publish',
            valRepresentation: 69
          }
        }
      }
    });
    publishDialog.afterClosed().subscribe((result) => {
      if (isNotPresent(result)) {
        return;
      } else {
        let publishData: any = {
          orgs_id: userCredentials.orgId,
          // departments_id: '00000001',
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          unique_id: value.uniqueCode,
          source: this.collection,
          version: value.version
        };
        this.isListViewLoading = true;
        this.tableLoading = true;
        this.backendService.importResourceType(publishData).subscribe(
          (result: any) => {
            console.log('$Asset successfully Updated ', result);
            this.isListViewLoading = false;
            this.tableLoading = false;
            if (result.status == 204) {
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isInfo: true,
                  title: `${collectionName} is not published yet `
                  // message: 'Org created successfully',
                }
              });
            } else {
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isSuccess: true,
                  title: `${collectionName} Updated Successfully`
                }
              });

              this.activePage = 0;
              this.isGroupPage = false;
              this.isPageChange = true;
              this.applyFilter(this.filterObject);
            }
          },
          (err) => {
            this.isListViewLoading = false;
            this.tableLoading = false;
            console.log('$Asset update error', err);
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus([], err.error?.message || 'An Error occurred ')
            );
          }
        );
      }
    });
  }

  exportData(data: any): void {
    console.log(
      '$exportData',
      structuredClone(data),
      data
      // data.cta.click.detail.data.params
    );
    // return;
    const userCredentials = this.commonService.getUserCredentials();
    const reportData = {
      reportId: data.cta.click.detail.data.params.resourceId,
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId
    };
    console.log('reportData', reportData);
    this.backendService.export(reportData).subscribe(
      (result) => {
        console.log('success', result);

        const contentDisposition = result.headers.get('Content-Disposition');
        let fileName = 'default_name.xlsx'; // Fallback if header is missing

        if (contentDisposition) {
          // const match = contentDisposition.match(/filename="(.+?)"/);

          const match = contentDisposition.match(/filename="?([^"]+)"?/);
          console.log('$contentDisposition ', contentDisposition, match);
          if (match && match[1]) {
            fileName = match[1];
          }
        }
        const url = window.URL.createObjectURL(result.body as Blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName; // Change file name if needed
        a.click();
        window.URL.revokeObjectURL(url);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: `Data Exported Successfully`
            // message: 'Org created successfully',
          }
        });
      },
      (err) => {
        console.log('error', err);
        this.extractErrorMessage(err.error);
      }
    );
  }
  extractErrorMessage(blobError: Blob): void | string {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const errorJson = JSON.parse(reader.result as string);
        console.error('Error message:', errorJson.message);
        // return errorJson.message
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: `Something went wrong`,
            message: errorJson.message || 'Error'
          }
        });
      } catch (e) {
        console.error('Error parsing the error response:', e);
      }
    };
    reader.onerror = () => {
      console.error('Error reading the Blob error response');
    };
    reader.readAsText(blobError);
  }

  createSfgData(gridsterPolicy: any) {
    for (let element in gridsterPolicy) {
    }
  }

  onPanelOpened(group: any) {
    this.groupByClicked(group);
  }

  onPanelClosed(group: any) {}
  groupByClicked(gb: any = '') {
    // this.groupByApplied = !this.groupByApplied;
    // console.log(
    //   'group by clicked',
    //   gb,
    //   structuredClone(this.filterObj),
    //   structuredClone(this.grpArr),
    //   this.currGrp
    // );
    let secondLevelObj = structuredClone(this.filterObj);

    if (this.currGrp !== undefined) {
      let queryToBeExtended = secondLevelObj.query;
      if (!!queryToBeExtended) {
        if (gb.value == 'Others') {
          queryToBeExtended = `(${queryToBeExtended}) and ${this.currGrp} exists false`;
        } else {
          queryToBeExtended = `(${queryToBeExtended}) and ${this.currGrp} eq ${
            typeof gb.value == 'string' ? `'` + gb.value + `'` : gb.value
          }`;
        }
        // queryToBeExtended + ' and ' + this.currGrp + " eq " + Number(gb.value) + gb.value + "'";
      } else {
        if (gb.value == 'Others') {
          queryToBeExtended = `${this.currGrp} exists false`;
        } else {
          queryToBeExtended = `${this.currGrp} eq ${
            typeof gb.value === 'string' ? `'` + gb.value + `'` : gb.value
          }`;
        }
        // this.currGrp + " eq '" + gb.value + "'";
      }
      secondLevelObj = {
        ...secondLevelObj,
        query: queryToBeExtended
      };

      if (this.grpArr && this.grpArr.length > 0) {
        secondLevelObj = {
          ...secondLevelObj,
          groupBy: this.grpArr.join(' ')
        };
      }
      // if(this.grpArr && this.grpArr.length > 0) {}
      else {
        secondLevelObj = {
          ...secondLevelObj,
          groupBy: ''
        };
        this.filterObj.groupBy = '';
      }
    }
    this.applyFilter(secondLevelObj);
  }

  addResourceModal(element: any) {
    if (!this.isMagicModeEnabled) {
      element['collection'] = this.collection;
      const isVertical = window.innerWidth <= CONTAINER_BREAKPOINT;
      const openDialog = this.dialog.open(AddRecourceModalComponent, {
        height: '80vh',
        // width: '60vw',

        width: isVertical ? '100%' : '60vw',
        maxWidth: '100vw',
        maxHeight: '90vh',
        hasBackdrop: true,
        autoFocus: false,
        position: isVertical ? { bottom: '0' } : undefined,
        panelClass: isVertical ? 'mobile-dialog' : 'desktop-dialog',
        data: element
      });
    }
  }

  importResourceModal(element: any) {
    if (!this.isMagicModeEnabled) {
      element['collection'] = this.collection;
      element['useImport'] = true;
      const isVertical = window.innerWidth <= CONTAINER_BREAKPOINT;
      const openDialog = this.dialog.open(AddRecourceModalComponent, {
        height: '80vh',
        // width: '60vw',

        width: isVertical ? '100%' : '60vw',
        maxWidth: '100vw',
        maxHeight: '90vh',
        hasBackdrop: true,
        autoFocus: false,
        position: isVertical ? { bottom: '0' } : undefined,
        panelClass: isVertical ? 'mobile-dialog' : 'desktop-dialog',
        data: element
      });
    }
  }
  inviteModal(element: any) {
    if (!this.isMagicModeEnabled) {
      element['collection'] = this.collection;
      const isVertical = window.innerWidth <= CONTAINER_BREAKPOINT;

      const inviteDialog = this.dialog.open(InviteModalComponent, {
        height: '265px',
        width: isVertical ? '80vw' : '250px',
        data: element
      });

      inviteDialog.afterClosed().subscribe((result: any) => {
        // this.getViewData()
        // this.getViewMap()

        if (result != undefined) {
          this.activePage = 0;
          this.isGroupPage = false;
          this.isPageChange = true;
          this.applyFilter(this.filterObject);
        }
      });
    }
  }

  actionClicked(element: FieldInterface) {
    if (!this.isMagicModeEnabled) {
      const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
        height: '10rem',
        width: '25rem',
        data: element
      });

      deleteDialog.afterClosed().subscribe((result: any) => {
        let resourceIds = this.commonService.getDeleteTableItems();
        if (!!result && resourceIds.length != 0) {
          console.log('table items', resourceIds, result);
          const userCredentials = this.commonService.getUserCredentials();
          if (result.element.key === 'removeAction') {
            let tableItemstobeDeleted = {
              orgs_id: userCredentials.orgId,
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              collection: this.collection,
              resourceIds: resourceIds
            };
            this.isListViewLoading = true;
            this.tableLoading = true;
            this.backendService.delete(tableItemstobeDeleted).subscribe(
              (deleteResult) => {
                let errorCount = 0;
                let successCount = 0;
                let toasterData: IToaster = {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {}
                };
                deleteResult.data.forEach((d: any) => {
                  if (!API_SUCCESS.includes(d.status)) {
                    errorCount++;
                  } else if (API_SUCCESS.includes(d.status)) {
                    successCount++;
                  }
                });
                if (errorCount > 0) {
                  if (errorCount === resourceIds.length) {
                    toasterData.data['isError'] = true;
                    toasterData.data['title'] = `Failed to delete records`;
                  } else {
                    toasterData.data['isSuccess'] = true;
                    toasterData.data['title'] = `${
                      resourceIds.length - errorCount
                    } out of the ${
                      resourceIds.length
                    } records deleted successfully`;
                    this.applyFilter(this.filterObject);
                  }
                } else {
                  toasterData.data['isSuccess'] = true;
                  toasterData.data['title'] = `Record${
                    errorCount > 1 ? 's' : ''
                  } deleted successfully`;
                  this.applyFilter(this.filterObject);
                  // console.log('');
                  if (
                    successCount == this.apiData[this.tableKeys[0].key].length
                  ) {
                    this.activePage -= 1;
                    this.activePage =
                      this.activePage <= 0 ? 0 : this.activePage;
                  }
                }
                this.isListViewLoading = false;
                this.tableLoading = false;

                this.snackBar.openFromComponent(ToasterComponent, toasterData);
              },
              (error) => {
                this.isListViewLoading = false;
                this.tableLoading = true;
                console.log('Error while deleting');
                let toasterData: IToaster = {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {}
                };
                this.snackBar.openFromComponent(ToasterComponent, {
                  ...toasterData,
                  data: {
                    ...toasterData.data,
                    isError: true,
                    title: error.error.message
                  }
                });
              }
            );
          } else if (result.element.key === 'archiveAction') {
            const selectedElementDbConfig = this.commonService.getDbConfig();
            const updateData = resourceIds.map((resourceId) => ({
              state: 4,
              _id: resourceId
            }));

            const tableItemstobeArchived: any = {
              orgs_id: userCredentials.orgId,
              action: 1,
              users_id: userCredentials.userId,
              roles_id: userCredentials.roleId,
              data: updateData,
              collection: this.collection
            };

            if (
              selectedElementDbConfig &&
              selectedElementDbConfig.collectionType &&
              selectedElementDbConfig.collectionType != undefined
            ) {
              if (selectedElementDbConfig.collectionType == true) {
                tableItemstobeArchived.typeId = '00000001';
                tableItemstobeArchived.viewMapId = this.viewMapId.substring(
                  0,
                  8
                );
              } else if (selectedElementDbConfig.collectionType == false) {
                tableItemstobeArchived.viewMapId = this.viewMapId.substring(
                  0,
                  8
                );
              }
            }

            this.backendService.updateAPI(tableItemstobeArchived).subscribe(
              (archiveResult: any) => {
                let apiResponse = returnAPIStatus(archiveResult.data);
                if (apiResponse.success) {
                  let errorCount = 0;
                  let toasterData: IToaster = {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {}
                  };
                  archiveResult.data.forEach((d: any) => {
                    if (!API_SUCCESS.includes(d)) {
                      errorCount++;
                    }
                  });
                  if (errorCount > 0) {
                    toasterData.data['isError'] = true;
                    if (errorCount === resourceIds.length) {
                      toasterData.data['title'] = `Failed to update records`;
                    } else {
                      toasterData.data['title'] = `${
                        resourceIds.length - errorCount
                      } out of the ${
                        resourceIds.length
                      } records updated successfully`;
                      this.applyFilter(this.filterObject);
                    }
                  } else {
                    toasterData.data['isSuccess'] = true;
                    toasterData.data['title'] = `Record${
                      errorCount > 1 ? 's' : ''
                    } updated successfully`;
                    this.applyFilter(this.filterObject);
                  }
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    toasterData
                  );
                } else {
                  let toasterData: IToaster = {
                    duration: 5000,
                    horizontalPosition: 'start',
                    verticalPosition: 'bottom',
                    data: {}
                  };
                  this.snackBar.openFromComponent(ToasterComponent, {
                    ...toasterData,
                    data: {
                      ...toasterData.data,
                      isError: true,
                      title:
                        'Failed to archive records. Please check the status of the records.'
                    }
                  });
                }
              },
              (error) => {
                console.log('Error while updating');
                this.isListViewLoading = true;
                this.tableLoading = true;
                let toasterData: IToaster = {
                  duration: 5000,
                  horizontalPosition: 'start',
                  verticalPosition: 'bottom',
                  data: {}
                };
                this.snackBar.openFromComponent(ToasterComponent, {
                  ...toasterData,
                  data: {
                    ...toasterData.data,
                    isError: true,
                    title: error.error.message
                  }
                });
              }
            );
          }
        }
      });
    }
  }

  applyFilter(obj: any) {
    if (!this.applyFilterObj) this.applyFilterObj = obj;

    const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, tableProjection] =
      getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
    let query: any = [];
    let projection = fieldKeys;
    let fieldviews_id: string[] = fieldViewIDs || [];
    this.tableKeys = tableKeys || [];
    this.fieldViewIds = fieldViewIDs || [];
    this.commonService.setFieldViewsId(fieldViewIDs);
    this.commonService.setFieldProjection(projection);
    this.fieldProjection = projection;
    let skip = '',
      limit = '',
      sort = '';
    let tablekey = tableKeys.find((tablekey: any) => {
      return tablekey.elementType == 0;
    });

    limit = `${tablekey.key} limit ${this.resourcePerPage}`;

    if (this.activePage < 1) {
      this.activePage = 1;
    }
    if (this.activeGroupbyPage < 1) {
      this.activeGroupbyPage = 1;
    }
    skip = `${tablekey.key} skip ${
      this.isGroupPage
        ? (this.activeGroupbyPage > 0
            ? this.activeGroupbyPage - 1
            : this.activeGroupbyPage) * this.resourcePerPage
        : (this.activePage > 0 ? this.activePage - 1 : this.activePage) *
          this.resourcePerPage
    }`;
    if (this.sortInViewMap != undefined) {
      sort = this.sortInViewMap;
    }
    // limit = `${tablekey.key} limit ${this.resourcePerPage}`;
    // skip = `${tablekey.key} skip ${this.activePage - 1}`;

    if (tableKeys !== undefined && tableKeys.length > 0) {
      if (obj.query != undefined && obj.query?.length > 0) {
        query = obj.query;
        this.filterObj.query = obj.query;
      } else {
        this.filterObj.query = '';
      }
      if (obj.groupBy != undefined && obj.groupBy?.length > 0) {
        this.filterObj.groupBy = obj.groupBy;
      } else {
        this.filterObj.groupBy = '';
      }
      // if (obj.searchText != undefined && obj.searchText.length > 0) {
      if (obj.parameters != undefined && obj.parameters) {
        this.filterObj.search = '';
        obj.parameters.forEach((obj: any) => {
          if (obj.type == 'value') {
            this.filterObj.search += `${obj.key} regex '${obj.editableValue}' `;
          } else if (obj.type == 'operator') {
            this.filterObj.search += `${obj.key} `;
          }
        });
        // console.log("after assigning chips to search",obj.filterObj.search)
      } else if (obj.searchText != undefined && obj.searchText.length > 0) {
        this.filterObj.search = `name regex '${obj.searchText}'`;
      }
      // query = '';
      // } else if (obj.search != undefined && obj.search.length > 0) {
      //   this.filterObj.search = obj.search;
      // } else {
      //   this.filterObj.search = '';
      // }
    }
    this.filterObj.search = this.collapseOrRegexExpressions(
      this.filterObj.search
    );
    console.log(
      'query, projection, fieldviews_id, skip, limit, sort',
      this.filterObj
    );
    this.getViewData(query, projection, fieldviews_id, skip, limit, sort);
  }
  //  collapseOrRegexExpressions(input:string) {
  //   const parts = input.split(/\s+or\s+/i);
  //   const parsed = [];

  //   const pattern = /^(\w+)\s+(\w+)\s+'([^']+)'$/;

  //   for (const part of parts) {
  //     const match = part.trim().match(pattern);
  //     if (!match) return input; // invalid format, return original string
  //     parsed.push({ key: match[1], operator: match[2], value: match[3] });
  //   }

  //   const { key, operator } = parsed[0];
  //   const allSame = parsed.every(p => p.key === key && p.operator === operator);
  //   if (!allSame) return input; // mixed fields or operators

  //   const values = parsed.map(p => `'${p.value}'`);
  //   return `${key} ${operator} [${values.join(',')}]`;
  // }
  collapseOrRegexExpressions(input: string): string {
    const parts = input.split(/\s+or\s+/i);
    const parsed: {
      key: string;
      operator: string;
      value: string;
      original: string;
    }[] = [];

    const pattern = /^(\w+)\s+(\w+)\s+'([^']+)'$/;

    for (const part of parts) {
      const match = part.trim().match(pattern);
      if (!match) return input; // invalid format, return original string
      parsed.push({
        key: match[1],
        operator: match[2],
        value: match[3],
        original: match[0]
      });
    }

    // Group by key + operator
    const grouped: Record<string, string[]> = {};
    parsed.forEach(({ key, operator, value }) => {
      const groupKey = `${key}___${operator}`;
      grouped[groupKey] = grouped[groupKey] || [];
      grouped[groupKey].push(value);
    });

    // Build the final expression
    const resultParts: string[] = [];

    for (const [groupKey, values] of Object.entries(grouped)) {
      const [key, operator] = groupKey.split('___');
      if (values.length === 1) {
        resultParts.push(`${key} ${operator} '${values[0]}'`);
      } else {
        const collapsedValues = values.map((v) => `'${v}'`).join(',');
        resultParts.push(`${key} ${operator} [${collapsedValues}]`);
      }
    }

    return resultParts.join(' or ');
  }

  loaderFallBackCondition() {
    //fallback condition if loading not stopped
    this.timeoutId = setTimeout(() => {
      if (this.tableLoading) {
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: `Something went wrong!`,
            message: `Please contact admin`,
            textElipsis: false,
            element: {
              theme: {
                'white-space': 'pre-line',
                width: '20rem !important',
                'line-height': '8px',
                'padding-top': '0.5rem'
              }
            }
          }
        });
        this.tableLoading = false;
      }
    }, LOADER_FALLBACK_TIMEOUT);
  }
  setSelectedModel(
    navbarBody: { [key: string]: FieldInterface },
    key?: string,
    collectionId?: string
  ) {
    for (let bodyKey in navbarBody) {
      if (
        navbarBody[bodyKey].fType === 12 ||
        navbarBody[bodyKey].fType === 21
      ) {
        if (key === navbarBody[bodyKey]._id) {
          this.selectedElement = navbarBody[bodyKey];
        }
      } else {
        if (!!navbarBody[bodyKey].childs) {
          this.setSelectedModel(
            navbarBody[bodyKey].childs as { [key: string]: FieldInterface },
            key,
            collectionId
          );
        }
      }
    }
    return navbarBody;
  }

  setBreadCrumb(
    element: any,
    url: any,
    queryParams: any,
    popped?: BreadcrumbInterface[]
  ) {
    const crumb = { name: element.name, url: url, params: queryParams };

    this.breadcrumb = this.commonService.breadcrumb;
    if (
      compareUrlAndObject(
        this.route.url,
        this.breadcrumb[this.breadcrumb.length - 2]
      )
    ) {
      popped = JSON.parse(sessionStorage.getItem('poppedItem') as string) || [];
      popped?.push(this.breadcrumb[this.breadcrumb.length - 1]);
      this.breadcrumb = this.breadcrumb.splice(0, this.breadcrumb.length - 1);
    } else {
      const lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
      const secondLastCrumb = this.breadcrumb[this.breadcrumb.length - 2];
      // let poppedItems : BreadcrumbInterface [] = []

      // crumb.url != lastCrumb.url ||  ||
      // (secondLastCrumb &&
      //   secondLastCrumb.url == 'graphical' &&
      //   crumb.url == lastCrumb.url)
      if (
        !this.breadcrumb.length ||
        (lastCrumb &&
          crumb &&
          ((crumb?.url != lastCrumb?.url &&
            lastCrumb.params.tabId == crumb.params.tabId) ||
            lastCrumb.params.tabId != crumb.params.tabId))
      ) {
        if (
          (secondLastCrumb &&
            secondLastCrumb?.url == 'graphical' &&
            crumb?.url == lastCrumb?.url) ||
          (crumb?.url != lastCrumb?.url &&
            lastCrumb?.params.collectionId == crumb?.params.collectionId &&
            lastCrumb?.params.tabId == crumb?.params.tabId) ||
          (lastCrumb?.params.collectionId != crumb?.params.collectionId &&
            lastCrumb?.params.tabId != crumb?.params.tabId)
        ) {
          this.breadcrumb.pop();
        }
        this.breadcrumb.push(crumb);
      }
    }
    this.commonService.setBreadcrumb(this.breadcrumb, popped);
  }
}
