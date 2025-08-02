import { viewMapHelperInterface } from './../../utilities/interfaces/viewMap.interface';
import { Injectable } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EChartsOption } from 'echarts';
import { GridHTMLElement } from 'gridstack';
import { BehaviorSubject, Subject } from 'rxjs';
import {
  isNotPresent,
  isPresent,
  modifyBreadcrumb,
} from 'src/app/utilities/helpers';
import UserCredentials from 'src/app/utilities/interfaces/UserCredentials.interface';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import {
  IFilter,
  IGroupBy,
} from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import SelectedItem from 'src/app/utilities/interfaces/gridType.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Injectable({
  providedIn: 'root',
})
export class CommonService {
  viewMap!: ViewMapInterface;
  viewMapId: string = '';
  breadcrumb: BreadcrumbInterface[] = [];
  visibleCrumb: BreadcrumbInterface[] = [];
  hiddenCrumb: BreadcrumbInterface[] = [];
  poppedItem: BreadcrumbInterface[] = [];
  wholeBreadcrumb: BreadcrumbInterface[] = [];
  tabIndexes: { [key: string]: number } = {};
  deleteTableItems: string[] = [];
  fieldViewIds: string[] = [];
  fieldProjection: any = {};
  magicMode: boolean = false;
  editMode: boolean = false;
  editModeToggle: boolean = false;
  currentUrl: any;
  globalSaveForms: { [key: string]: any } = {};
  aooFvalueArray: any = [];
  magicModalDbConfigSource: string = '';
  globalFormValue: any = {
    oldValue: {},
    newValue: {},
  };

  selectedElement: GridTypeInterface = {
    key: '',
    grid: '',
    gridKey: '',
  };

  developerAccess!: boolean;
  magicModeAccess!: boolean;
  workflowAccess!: boolean;
  roleLevel!: number;
  groupBySelectedTree!: any;
  previewStatus: boolean = true;

  dbConfigDetails!: any;
  dbConfig!: any;
  clickedNavbarFields!: any;
  accessToken!: string;
  resourceId!: string;
  verifyData!: string;
  verifyParams!: string;
  widgetData: any = {};
  refreshToken!: string;
  workflowToken!: string;
  authDetail!: any;
  fieldViews!: any;
  orgList!: any[];
  loginToken!: string;
  layoutMapping!: any;
  loginTokenType!: string;
  rememberMe!: boolean;
  widgetPolicies: any = {};
  navbarPolicy!: { [key: string]: { [key: string]: FieldInterface } };
  navigationKey!: string;
  tempFieldsAndFieldViews = {
    fields: {},
    fieldViews: {},
  };
  modalFields: { [key: string]: string } = {};
  modalFieldsData: FieldInterface[] = [];
  typesModalFields: [] = [];

  labelButtonValueType: any;

  canvasStates: { [key: string]: boolean } = {};

  genericViewInformation: any = {
    fields: [],
    fieldViews: [],
    data: {},
  };
  typeSpecificViewInformation: any = {
    fields: [],
    fieldViews: [],
    data: {},
  };
  widgetInformation!: any;
  widgetOptions: { [key: string]: EChartsOption } = {};
  // selectedOrgId!: string;
  // userId!: string;
  // roleId!: string;
  userCredentials!: UserCredentials;
  developerModeEnabled: boolean = false;
  viewMapModeEnabled: boolean = false;

  dashboardFieldviews: any = [];
  dashboardChanged: boolean = false;
  fullScreenEnabled: boolean = false;
  private filterAndGroupByGridKey!: string;

  private completeViewMap = new BehaviorSubject<any>('');
  private passwordError = new BehaviorSubject<any>('');
  private codeUpdateListener = new Subject<any>();
  private gridInit = new Subject<any>();
  private filterMenuListener = new Subject<any>();
  private magicModeLoaderListener = new Subject<any>();
  private widgetDataSubscriptionListener = new Subject<any>();
  private paginationFvalue = new Subject<any>();
  private applyFilterListener = new Subject<any>();
  private deleteFilterListener = new Subject<any>();
  private updateDataInPolicy = new Subject<any>();
  private checkBoxListener = new Subject<any>();
  private ctaListener = new Subject<FieldInterface>();
  private gridsterListener = new Subject<{ [key: string]: FieldInterface }>();
  private magicModeToggleListener = new Subject<{
    [key: string]: string | boolean;
  }>();
  private magicModeAction = new Subject<any>();
  private setTabPolicyListener = new Subject<any>();
  private pageListener = new Subject<number>();
  private updateListener = new Subject<any>();
  private chipDataListener = new Subject<any>();
  private fieldViewValRep = new Subject<any>();
  private widgetDataListener = new BehaviorSubject<any>(null);
  private groupbyPaginationListener = new Subject<any>();
  private resourceModalSearchListener = new Subject<any>();
  private sessionInvalidSubscription = new Subject<any>();
  private tabChangeSubscription = new Subject<any>();

  private breadcrumbListener = new Subject<BreadcrumbInterface[]>();
  private selectListener = new Subject<any | any>();
  private previewWidgetListener = new Subject<any>();
  private graphicViewData = new Subject<{ isLoading: boolean; data: any }>();
  //this listener is used to re-init magic-accordions
  private gridstackInit = new Subject<any>();
  private breadCrumbMargin = new Subject<number>();
  private autoResizeEmitter = new Subject<string>();
  private magicModeSelectedElement = new Subject<GridTypeInterface>();
  private widgetCardIdListener = new BehaviorSubject<string>('');
  private containerDragOver = new Subject<string>();
  private widgetDeleteListener = new Subject<any>();
  private handleFormDrop = new Subject<string>();
  private handleFormDelete = new Subject<string>();
  private handleAccordionDrop = new Subject<string>();
  private handleAccordionDelete = new Subject<string>();
  private viewmapModeSubscription = new BehaviorSubject<boolean>(false);
  private developerModeSubscription = new Subject<boolean>();
  private widgetDragStart = new Subject<{
    event: Event;
    element: GridHTMLElement;
  }>();
  private widgetDeleted = new Subject<any>();
  private widgetDropped = new Subject<any>();
  private widgetDragStop = new Subject<{
    event: Event;
    element: GridHTMLElement;
  }>();
  private widgetResized = new Subject<string>();
  private showHiddenELementListener = new BehaviorSubject<any>(undefined);
  private getAccordionOpenEventListener = new Subject<any>();
  private addWidgetListener = new Subject<any>();
  private tableDataLoaderListener = new Subject<boolean>();
  private triggerFlowChange = new Subject<string>();
  private navigationKeyListener = new BehaviorSubject<string>('');
  private navbarViewMapListener = new BehaviorSubject<any>('');
  private toggledExpressionBuilderOperatorSubscription =
    new BehaviorSubject<boolean>(false);
  private navbarPolicyListener = new BehaviorSubject<{
    [key: string]: { [key: string]: FieldInterface };
  }>({});

  private expansionOpenedGroupBy = new Subject<IGroupBy>();

  private colorObjectChanged = new Subject<any>();

  private selectedGroupBy!: IGroupBy | null;
  private previousSelectedGroupBy!: IGroupBy | null;
  private groupByArr!: Array<string>;
  private filter!: IFilter;
  private chipsArray!: Array<any>;
  private itemsPerPage: number | null = null;
  private gridsterPolicy: { [key: string]: FieldInterface } | null = null;
  private genericGridsterPolicy: { [key: string]: FieldInterface } | null =
    null;
  private menuOpen = false;
  private matMenuTrigger: MatMenuTrigger | null = null;
  private changeTabHeight = new Subject<FieldInterface>();
  private fullscreenChange = new Subject<boolean>();
  private selectElementForAddResource: {
    key?: string;
    name: string;
    _id: string;
    uniquecode: string;
  } | null = null;
  private userVerified = false;
  private applyAffected = new Subject<{ field: FieldInterface }>();
  private tableCardValueChanges = new Subject<any>();
  private tableValueChanges = new Subject<any>();
  private tableCardAffectedChanges = new BehaviorSubject<any>({});
  private reCalulateContainer = new Subject();
  private reCalculateNavbar = new Subject();
  private magicNavbarDataSubscription = new Subject<any>();
  private tableKeys: any;
  private limitAndSort!: { limit: number; sort: number };
  private callViewMapList = new Subject<any>();
  private previousUrl!: string;
  private wholeUrl!: string;
  private hardwareFormDisable = new Subject<boolean>();
  private hardcodeAffectedListener = new Subject<any>();
  private updateMagicDropdownValueOptions = new Subject<any>();

  private collectionIdsNotFound = new Set<string>();

  otherViewMapsHashmap: any = {};
  magicModalData: any = '';
  resourceType: string = '';
  queryParams!: any;
  url!: any;
  currentView!: any;
  socketConnected: any;
  modalUpdateData: any;
  isDetailViewModal!: boolean;
  dbInprStatus!: any;

  loginGetTokenCalled: boolean = false;
  hardwareFormDisableState: boolean = false;

  constructor(public snackBar?: MatSnackBar) {}

  setmagicNavbarData(data: any, collection: string) {
    const subscriptionData = {
      data: data,
      collection: collection,
    };
    this.magicNavbarDataSubscription.next(subscriptionData);
  }
  getMagicNavbarDataSubscription() {
    return this.magicNavbarDataSubscription.asObservable();
  }
  setDbInprStatus(inpr: any) {
    this.dbInprStatus = inpr;
  }
  getDbInprStatus() {
    return this.dbInprStatus;
  }
  setPreviewOpenedStatus(status: boolean) {
    this.previewStatus = status;
  }
  getPreviewOpenedStatus() {
    return this.previewStatus;
  }
  setLayoutMapping(layoutMapping: any) {
    this.layoutMapping = layoutMapping;
  }
  getLayoutMapping() {
    return this.layoutMapping;
  }
  setMagicModalDbConfigSource(source: string) {
    this.magicModalDbConfigSource = source;
  }
  getMagicModalDbConfigSource() {
    return this.magicModalDbConfigSource;
  }
  setAooFvalue(value: any) {
    this.aooFvalueArray = value;
  }
  getAooFvalue() {
    return this.aooFvalueArray;
  }
  setEditModeToggle(state: boolean) {
    this.editModeToggle = state;
  }
  getEditModeToggle() {
    return this.editModeToggle;
  }
  setFieldviewsData(fieldViews: any) {
    this.fieldViews = fieldViews;
  }
  getFieldViewsData() {
    return this.fieldViews;
  }
  setUpdateModalData(data: any) {
    this.modalUpdateData = data;
  }
  getModalUpdateData() {
    return this.modalUpdateData;
  }
  updateOrInsertById(targetArray: any[], inputArray: any[]) {
    const updatedMap = new Map(
      targetArray.map((item) => [item._id, { ...item }]),
    );

    inputArray.forEach((update) => {
      if (updatedMap.has(update._id)) {
        // Merge update into existing object
        updatedMap.set(update._id, {
          ...updatedMap.get(update._id),
          ...update,
        });
      } else {
        // Add new object
        updatedMap.set(update._id, { ...update });
      }
    });

    // Return as array
    return Array.from(updatedMap.values());
  }
  getDashboardChanged() {
    return this.dashboardChanged;
  }
  setDashboardChanged(value: boolean) {
    this.dashboardChanged = value;
  }
  setDashboardFieldviews(fieldviews: any[]) {
    this.setDashboardChanged(true);
    this.dashboardFieldviews = this.updateOrInsertById(
      this.dashboardFieldviews,
      fieldviews,
    );
  }
  removeDashboardFieldViews(fieldViewId: any) {
    const index = this.dashboardFieldviews.findIndex(
      (field: FieldInterface) => {
        return field._id == fieldViewId;
      },
    );
    if (index != -1) {
      this.dashboardFieldviews = this.dashboardFieldviews.slice(index + 1);
      if (this.dashboardFieldviews.length == 0) {
        this.setDashboardChanged(false);
      }
    }
  }
  getDashboardFieldViews() {
    return this.dashboardFieldviews;
  }
  resetDashboardFieldviews() {
    this.dashboardFieldviews = [];
  }
  setFullScreenMode(value: boolean) {
    this.fullScreenEnabled = value;
    this.fullscreenChange.next(value);
  }
  getFullScreenMode() {
    return this.fullScreenEnabled;
  }
  getFullScreenSubscription() {
    return this.fullscreenChange;
  }
  setNavbarFields(fields: any) {
    this.modalFields = fields;
  }
  getNavbarFields() {
    return this.modalFields;
  }
  setNavbarFieldsData(fields: any) {
    this.modalFieldsData = fields;
  }
  getNavbarFieldsData() {
    return this.modalFieldsData;
  }
  setTypesNavbarFields(fieldKeys: any) {
    this.typesModalFields = fieldKeys;
  }
  getTypesNavbarFields() {
    return this.typesModalFields;
  }

  setMagicModalData(collection: any) {
    this.magicModalData = collection;
  }
  getMagicModalData() {
    return this.magicModalData;
  }
  setOtherViewMaps(viewMaps: any) {
    this.otherViewMapsHashmap = viewMaps;
  }

  getViewmapModeSubscription() {
    return this.viewmapModeSubscription;
  }
  setViewmapModeSubscription(event: boolean) {
    this.viewMapModeEnabled = event;
    this.viewmapModeSubscription.next(event);
  }
  getViewMapMode() {
    return this.viewMapModeEnabled;
  }

  getDeveloperModeSubscription() {
    return this.developerModeSubscription;
  }
  setDeveloperModeSubscription(event: boolean) {
    this.developerModeEnabled = event;
    this.developerModeSubscription.next(event);
  }
  getTabChangeSubscription() {
    return this.tabChangeSubscription;
  }
  setTabChangeSubscription(parentKey: string) {
    this.tabChangeSubscription.next(parentKey);
  }

  getInvalidSessionSubscription() {
    return this.sessionInvalidSubscription;
  }
  setInvalidSessionSubscription(event: boolean) {
    this.sessionInvalidSubscription.next(event);
  }
  getDeveloperMode() {
    return this.developerModeEnabled;
  }

  getOtherViewMaps() {
    return this.otherViewMapsHashmap;
  }

  setWidgetInformation(widgetInformation: any) {
    this.widgetInformation = widgetInformation;
  }
  updateWidgetInformation(widget: any) {
    if (isPresent(this.widgetInformation))
      this.widgetInformation[widget._id] = {
        ...widget,
        ...(this.widgetInformation ? this.widgetInformation[widget._id] : {}),
      };
  }
  getWidgetInformation() {
    return this.widgetInformation;
  }

  setWidgetOptions(options: any, key: string) {
    this.widgetOptions[key] = options;
  }
  resetWidgetOptions() {
    this.widgetOptions = {};
  }
  getWidgetOptions(key: string) {
    return this.widgetOptions[key];
  }

  setWidgetPolicies(policies: any) {
    for (let obj in policies) {
      if (policies === undefined) {
        this.widgetPolicies[obj] = undefined;
        return;
      }
      if (this.widgetPolicies[obj] === undefined) {
        this.widgetPolicies[obj] = policies[obj];
      } else if (this.widgetPolicies[obj] != policies[obj]) {
        this.widgetPolicies[obj] = policies[obj];
      }
    }
  }

  getWidgetPolicies() {
    return this.widgetPolicies;
  }

  setViewInformation(
    fields: FieldInterface[],
    fieldView: FieldInterface[],
    data: any,
    isGeneric: boolean,
  ) {
    if (isGeneric) {
      this.genericViewInformation = {
        fields: fields,
        fieldViews: fieldView,
        data: data,
      };
    } else {
      this.typeSpecificViewInformation = {
        fields: fields,
        fieldViews: fieldView,
        data: data,
      };
    }
  }
  getAllViewInformation() {
    return {
      generic: this.genericViewInformation,
      typeSpecific: this.typeSpecificViewInformation,
    };
  }

  setCanvasState(key: string, value: boolean) {
    this.canvasStates[key] = value;
  }
  getCanvasState(key: string) {
    return this.canvasStates[key] || false;
  }
  resetCanvasState() {
    this.canvasStates = {};
  }

  resetWidgetData() {
    this.widgetData = {};
  }
  setWidgetData(data: any) {
    for (let obj in data) {
      if (this.widgetData[obj] == undefined) {
        this.widgetData[obj] = data[obj];
      }
    }
    // this.widgetData = data;
  }
  setPaginationFvalue(data: any) {
    this.paginationFvalue.next(data);
  }
  getPaginationFvalue() {
    return this.paginationFvalue.asObservable();
  }
  setWidgetDataSubscription(data: any) {
    this.widgetDataSubscriptionListener.next(data);
  }
  getWidgetDataSubscription() {
    return this.widgetDataSubscriptionListener.asObservable();
  }

  getWidgetData() {
    return this.widgetData;
  }

  setVerifyData(data: any, params: any) {
    this.verifyData = data;
    this.verifyParams = params;
  }
  getVerifyData() {
    return [this.verifyData, this.verifyParams];
  }

  triggerPreviewWidget(value: any) {
    this.previewWidgetListener.next(value);
  }
  getPreviewWidgetListener() {
    return this.previewWidgetListener.asObservable();
  }
  setDetailViewModal(value: boolean) {
    this.isDetailViewModal = value;
  }

  getDetailViewModal() {
    return this.isDetailViewModal;
  }
  setResourceID(value: string) {
    this.resourceId = value;
  }

  getResourceID() {
    return this.resourceId;
  }

  setSelectedGroupBy(value: IGroupBy | null) {
    this.selectedGroupBy = value;
  }

  getGlobalFormValue() {
    return this.globalFormValue;
  }

  mergeNewValueIntoGlobalForm(elementKey: string, newValue: any) {
    let oldFormKeys = Object.keys(this.globalFormValue?.oldValue);
    for (let formKey of oldFormKeys) {
      if (this.globalFormValue?.oldValue[formKey].hasOwnProperty(elementKey)) {
        if (this.globalFormValue?.oldValue[formKey]) {
          this.globalFormValue.oldValue[formKey][elementKey] =
            structuredClone(newValue);
        }
      }
    }
  }

  setGlobalFormOldValue(formKey: string, value: any) {
    this.globalFormValue.oldValue[formKey] = structuredClone(value);
  }

  setGlobalFormNewValue(formKey: string, value: any, key?: string) {
    this.globalFormValue.newValue[formKey] = {
      ...this.globalFormValue.newValue[formKey],
      ...value,
    };
    // this.globalFormValue.newValue[formKey] =  value;
  }

  resetGlobalFormValue() {
    this.globalFormValue = {
      oldValue: {},
      newValue: {},
    };
  }

  setGraphicData(value: { isLoading: boolean; data: any }) {
    this.graphicViewData.next(value);
  }
  getGraphicData() {
    return this.graphicViewData.asObservable();
  }

  getTriggerFlowChange() {
    return this.triggerFlowChange.asObservable();
  }
  setTriggerFlowChange(id: string) {
    this.triggerFlowChange.next(id);
  }

  getWidgetResized() {
    return this.widgetResized.asObservable();
  }
  setWidgetResized(id: string) {
    this.widgetResized.next(id);
  }

  getSelectedGroupBy() {
    return this.selectedGroupBy;
  }

  setPreviousSelectedGroupBy(value: IGroupBy | null) {
    this.previousSelectedGroupBy = value;
  }

  getPreviousSelectedGroupBy() {
    return this.previousSelectedGroupBy;
  }

  setGroupByArr(value: Array<string>) {
    this.groupByArr = value;
  }

  getGroupByArr() {
    return this.groupByArr;
  }

  setFilterMenuOpen() {
    this.filterMenuListener.next('');
  }
  getFilterMenuOpenListener() {
    return this.filterMenuListener.asObservable();
  }

  setMagicModeLoaderListener(value: boolean) {
    this.magicModeLoaderListener.next(value);
  }

  getMagicModeLoaderListener() {
    return this.magicModeLoaderListener.asObservable();
  }

  setAddWidgetListener(value: any) {
    this.addWidgetListener.next(value);
  }

  getAddWidgetListener() {
    return this.addWidgetListener.asObservable();
  }
  setFilterAndGroupByGridKey(value: string) {
    this.filterAndGroupByGridKey = value;
  }

  getFilterAndGroupByGridKey() {
    return this.filterAndGroupByGridKey;
  }

  private triggerGetViewMap = new BehaviorSubject<any>([]);
  private setCommonViewMapSubscription = new BehaviorSubject<any>([]);

  tableColumns!: {
    key: string;
    name: string;
  }[];
  private tableColumnsListener = new BehaviorSubject<typeof this.tableColumns>(
    this.tableColumns,
  );

  private setDatainMagicNavbarlistener = new BehaviorSubject<any>({});

  setDatainMagicNavbar(key: string, value: string, type?: string): void {
    //Adding type for distinguishing betweem manual save in magic navbar and css editor save
    this.setDatainMagicNavbarlistener.next({ key, value, type });
  }
  getDatainMagicNavbar() {
    return this.setDatainMagicNavbarlistener;
  }

  setUserCredentials(userCredentials: UserCredentials) {
    let rememberMe = this.getRememberMe();
    this.userCredentials = userCredentials;

    const orgId = userCredentials.orgId;
    const userId = userCredentials.userId;
    const roleId = userCredentials.roleId;
    const emailId = userCredentials.emailId;
    const orgName = userCredentials.orgName;
    const userName = userCredentials.userName;
    if (rememberMe) {
      localStorage.setItem('userId', userId as string);
      localStorage.setItem('orgId', orgId as string);
      localStorage.setItem('roleId', roleId as string);
      localStorage.setItem('emailId', emailId as string);
      localStorage.setItem('orgName', orgName as string);
      localStorage.setItem('userName', userName as string);
    } else {
      sessionStorage.setItem('userId', userId as string);
      sessionStorage.setItem('orgId', orgId as string);
      sessionStorage.setItem('roleId', roleId as string);
      sessionStorage.setItem('emailId', emailId as string);
      sessionStorage.setItem('orgName', orgName as string);
      sessionStorage.setItem('userName', userName as string);
    }
  }
  getUserCredentials() {
    let rememberMe = this.getRememberMe();
    let orgId;
    let userId;
    let roleId;
    let emailId;
    let orgName;
    let userName;
    if (rememberMe) {
      orgId = localStorage.getItem('orgId') as string;
      userId = localStorage.getItem('userId') as string;
      roleId = localStorage.getItem('roleId') as string;
      emailId = localStorage.getItem('emailId') as string;
      orgName = localStorage.getItem('orgName') as string;
      userName = localStorage.getItem('userName') as string;
    } else {
      orgId = sessionStorage.getItem('orgId') as string;
      userId = sessionStorage.getItem('userId') as string;
      roleId = sessionStorage.getItem('roleId') as string;
      emailId = sessionStorage.getItem('emailId') as string;
      orgName = sessionStorage.getItem('orgName') as string;
      userName = sessionStorage.getItem('userName') as string;
    }

    this.userCredentials = {
      orgId,
      userId,
      roleId,
      emailId,
      orgName,
      userName,
    };
    return this.userCredentials;
  }

  getTableColumnsListener() {
    return this.tableColumnsListener.asObservable();
  }
  setTableColums(columns: typeof this.tableColumns) {
    this.tableColumns = columns;
    this.tableColumnsListener.next(columns);
  }

  setTempFieldsAndFieldViews(obj: any) {
    this.tempFieldsAndFieldViews = obj;
  }
  getTempFieldsAndFieldViews() {
    return this.tempFieldsAndFieldViews;
  }

  setWidgetDataListener(element: any) {
    this.widgetDataListener.next(element);
  }
  getWidgetDataListener() {
    return this.widgetDataListener.asObservable();
  }
  setDataForChip(data: any, pointer: any) {
    this.chipDataListener.next({ data, pointer });
  }
  getDataForChip() {
    return this.chipDataListener.asObservable();
  }
  setUpdate(element: any) {
    this.updateListener.next(element);
  }
  getUpdateListener() {
    return this.updateListener.asObservable();
  }
  updateCheckBoxListener(data: any) {
    this.checkBoxListener.next(data);
  }

  setFieldViewValRep(oldValue: any, newValue: any) {
    this.fieldViewValRep.next({ oldValue, newValue });
  }
  getFieldViewValRep() {
    return this.fieldViewValRep.asObservable();
  }
  getCheckBoxListener() {
    return this.checkBoxListener.asObservable();
  }

  setUpdateDataInPolicyListener(data: any) {
    this.updateDataInPolicy.next(data);
  }

  getUpdateDataInPolicyListener() {
    return this.updateDataInPolicy.asObservable();
  }

  updateDeleteFilterListener(data: any) {
    this.deleteFilterListener.next(data);
  }
  getDeleteFilterListener() {
    return this.deleteFilterListener.asObservable();
  }
  getTriggerGetViewMap() {
    return this.triggerGetViewMap.asObservable();
  }
  setTriggerGetViewMap(data: any) {
    this.triggerGetViewMap.next(data);
  }

  getApplyFilterListener() {
    return this.applyFilterListener.asObservable();
  }

  updateApplyFilterListener(value: {
    [key: string]: {
      filterAndGroupBy: string;
      completeQuery: string;
      saved_section: string;
      searchText: string;
      query: string;
      groupBy: string;
      parameters?: any[];
    };
  }) {
    this.applyFilterListener.next(value);
  }

  getResourceModalSearchListener() {
    return this.resourceModalSearchListener.asObservable();
  }

  setResourceModalSearchListener(searchText: string) {
    this.resourceModalSearchListener.next(searchText);
  }

  getCommonViewMapSubscription() {
    return this.setCommonViewMapSubscription.asObservable();
  }
  setCommonViewMap(data: any, id?: string) {
    this.setCommonViewMapSubscription.next({ isCommon: data, id: id });
  }
  getWidgetDropped() {
    return this.widgetDropped.asObservable();
  }
  getWidgetDeleted() {
    return this.widgetDeleted.asObservable();
  }
  getCompleteViewMap() {
    return this.completeViewMap.asObservable();
  }

  setWidgetDropped(element: any) {
    this.widgetDropped.next(element);
  }

  setWidgetDeleted(element: any) {
    this.widgetDeleted.next(element);
  }
  setHiddenElements(state: boolean) {
    this.showHiddenELementListener.next(state);
  }

  setNavigationKey(key: string) {
    this.navigationKey = key;
  }
  getNavigationKey() {
    return this.navigationKey;
  }
  getWidgetDragStop() {
    return this.widgetDragStop.asObservable();
  }
  getHiddenELementListener() {
    return this.showHiddenELementListener.asObservable();
  }
  getAccordionOpenEvent() {
    return this.getAccordionOpenEventListener.asObservable();
  }
  setAccordionOpenEvent(fieldId: string, action: string) {
    this.getAccordionOpenEventListener.next({ id: fieldId, action: action });
  }

  getTableDataLoader() {
    return this.tableDataLoaderListener.asObservable();
  }
  setTableDataLoader(loader: boolean) {
    this.tableDataLoaderListener.next(loader);
  }

  setWidgetDragStop(event: Event, el: GridHTMLElement) {
    this.widgetDragStop.next({ event: event, element: el });
  }
  setPassError(error: any) {
    this.passwordError.next(error);
  }

  getWidgetDragStart() {
    return this.widgetDragStart.asObservable();
  }
  getPassError() {
    return this.passwordError.asObservable();
  }

  setWidgetDragStart(event: Event, el: GridHTMLElement) {
    this.widgetDragStart.next({ event: event, element: el });
  }
  setLoginToken(token: string, type: string = 'emailLogin') {
    this.loginToken = token;
    this.loginTokenType = type;
  }

  setWidgetDeleteListener(policy: any) {
    this.widgetDeleteListener.next(policy);
  }

  getWidgetDeleteListener() {
    return this.widgetDeleteListener.asObservable();
  }

  getHandleFormDelete() {
    return this.handleFormDelete.asObservable();
  }

  getHandleFormDrop() {
    return this.handleFormDrop.asObservable();
  }

  getHandleAccordionDelete() {
    return this.handleAccordionDelete.asObservable();
  }

  getHandleAccordionDrop() {
    return this.handleAccordionDrop.asObservable();
  }

  getLoginToken() {
    return this.loginToken;
  }
  getLoginTokenType() {
    return this.loginTokenType;
  }
  setOrgList(orgList: any[]) {
    this.orgList = orgList;
  }

  setHandleFormDelete(formKey: string) {
    this.handleFormDelete.next(formKey);
  }
  setHandleFormDrop(formKey: string) {
    this.handleFormDrop.next(formKey);
  }
  setHandleAccordionDelete(accordionKey: string) {
    this.handleAccordionDelete.next(accordionKey);
  }
  setHandleAccordionDrop(accordionKey: string) {
    this.handleAccordionDrop.next(accordionKey);
  }

  getOrgList() {
    return this.orgList;
  }

  setRememberMe(rememberMe: boolean) {
    this.rememberMe = rememberMe;
    if (rememberMe == true) {
      localStorage.setItem('rememberMe', rememberMe as any);
    } else {
      sessionStorage.setItem('rememberMe', rememberMe as any);
    }
  }

  getRememberMe() {
    // return this.rememberMe;
    let rememberMeInSessionStorage = sessionStorage.getItem('rememberMe');
    let rememberMeInLocalStorage = localStorage.getItem('rememberMe');

    let rememberMe = rememberMeInSessionStorage;
    if (rememberMe) {
      return rememberMe === 'true';
    }
    rememberMe = rememberMeInLocalStorage;
    return rememberMe === 'true';
  }

  setToken(
    accessToken: string,
    refreshToken: string | null,
    // rememberMe: boolean | string,
  ) {
    let rememberMe = this.getRememberMe();
    console.log('SetToken Log', structuredClone(rememberMe), refreshToken);
    if (accessToken != undefined || accessToken != null) {
      this.accessToken = accessToken;
    }
    if (refreshToken != undefined || refreshToken != null) {
      this.refreshToken = refreshToken;
    }
    if (rememberMe) {
      localStorage.setItem('accessToken', accessToken);
      // localStorage.setItem('rememberMe', rememberMe as any);
      if (refreshToken) {
        localStorage.setItem('refreshToken', refreshToken as string);
      }
    } else {
      // localStorage.setItem('rememberMe', rememberMe as any);

      sessionStorage.setItem('accessToken', accessToken);
      if (refreshToken) {
        sessionStorage.setItem('refreshToken', refreshToken as string);
      }
    }
    // localStorage.setItem('rememberMe', rememberMe as any);
  }

  setDeveloperAccess(developerAccess: boolean) {
    let rememberMe = this.getRememberMe();
    if (developerAccess != undefined || developerAccess != null) {
      this.developerAccess = developerAccess;
    }
    if (rememberMe) {
      localStorage.setItem('developerAccess', JSON.stringify(developerAccess)); //as any
    } else {
      sessionStorage.setItem(
        'developerAccess',
        JSON.stringify(developerAccess),
      );
    }
  }

  getDeveloperAccess() {
    const rememberMeData = this.getRememberMe();
    const rememberMe = rememberMeData;
    let developerAccess;

    if (rememberMe) {
      // Retrieve from localStorage and parse the value
      const storedValue = localStorage.getItem('developerAccess');
      developerAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
    } else {
      // Retrieve from sessionStorage and parse the value
      const storedValue = sessionStorage.getItem('developerAccess');
      developerAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
    }

    return developerAccess; // Returns a boolean value
  }

  setMagicModeAccess(magicModeAccess: boolean) {
    let rememberMe = this.getRememberMe();
    if (magicModeAccess != undefined || magicModeAccess != null) {
      this.magicModeAccess = magicModeAccess;
    }
    if (rememberMe) {
      localStorage.setItem('magicModeAccess', JSON.stringify(magicModeAccess));
    } else {
      sessionStorage.setItem(
        'magicModeAccess',
        JSON.stringify(magicModeAccess),
      );
    }
  }

  getMagicModeAccess() {
    const rememberMeData = this.getRememberMe();
    const rememberMe = rememberMeData;
    let magicModeAccess;

    if (rememberMe) {
      // Retrieve from localStorage and parse the value
      const storedValue = localStorage.getItem('magicModeAccess');
      magicModeAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
    } else {
      // Retrieve from sessionStorage and parse the value
      const storedValue = sessionStorage.getItem('magicModeAccess');
      magicModeAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
    }

    return magicModeAccess; // Returns a boolean value
  }

  setWorkflowAccess(workflowAccess: boolean) {
    let rememberMe = this.getRememberMe();
    if (workflowAccess != undefined || workflowAccess != null) {
      this.workflowAccess = workflowAccess;
    }
    if (rememberMe) {
      localStorage.setItem('workflowAccess', JSON.stringify(workflowAccess));
    } else {
      sessionStorage.setItem('workflowAccess', JSON.stringify(workflowAccess));
    }
  }

  getWorkflowAccess() {
    const rememberMeData = this.getRememberMe();
    const rememberMe = rememberMeData;
    let workflowAccess;

    if (rememberMe) {
      // Retrieve from localStorage and parse the value
      const storedValue = localStorage.getItem('workflowAccess');
      workflowAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
    } else {
      // Retrieve from sessionStorage and parse the value
      const storedValue = sessionStorage.getItem('workflowAccess');
      workflowAccess = storedValue !== null ? JSON.parse(storedValue) : false; // default to false if null
    }

    return workflowAccess; // Returns a boolean value
  }

  setRoleLevel(rolelevel: number) {
    let rememberMe = this.getRememberMe();
    if (rolelevel != undefined || rolelevel != null) {
      this.roleLevel = rolelevel;
    }
    if (rememberMe) {
      localStorage.setItem('roleLevel', JSON.stringify(rolelevel));
    } else {
      sessionStorage.setItem('roleLevel', JSON.stringify(rolelevel));
    }
  }

  getRoleLevel() {
    const rememberMeData = this.getRememberMe();
    const rememberMe = rememberMeData;
    let rolelevel;

    if (rememberMe) {
      // Retrieve from localStorage and parse the value
      const storedValue = localStorage.getItem('roleLevel');
      rolelevel = storedValue !== null ? JSON.parse(storedValue) : 10; // default to 10 if null
    } else {
      // Retrieve from sessionStorage and parse the value
      const storedValue = sessionStorage.getItem('roleLevel');
      rolelevel = storedValue !== null ? JSON.parse(storedValue) : 10; // default to 10 if null
    }

    return rolelevel; // Returns a boolean value
  }

  checkUserSession() {
    let sessionValid = true;
    let rememberMeInSessionStorage = sessionStorage.getItem('rememberMe');
    let rememberMeInLocalStorage = localStorage.getItem('rememberMe');

    let orgIdInSessionStorage = sessionStorage.getItem('orgId');
    let orgIdInLocalStorage = localStorage.getItem('orgId');

    if (
      rememberMeInLocalStorage &&
      rememberMeInSessionStorage &&
      rememberMeInLocalStorage != rememberMeInSessionStorage &&
      orgIdInSessionStorage &&
      orgIdInLocalStorage &&
      orgIdInLocalStorage != orgIdInSessionStorage
    ) {
      //check why did we do this
      // sessionValid = false;
    }
    return sessionValid;
  }
  getToken() {
    // const rememberMe = localStorage.getItem('rememberMe');
    const rememberMeData = this.getRememberMe();
    const rememberMe = rememberMeData;
    let accessToken, refreshToken;

    if (rememberMe) {
      accessToken = localStorage.getItem('accessToken');
      refreshToken = localStorage.getItem('refreshToken');
    } else {
      accessToken = sessionStorage.getItem('accessToken');
      refreshToken = sessionStorage.getItem('refreshToken');
    }

    return { accessToken, refreshToken };
  }

  setWorkflowToken(workflowToken: string) {
    this.workflowToken = workflowToken;
    localStorage.setItem('workflowToken', workflowToken);
  }
  getWorkflowToken() {
    if (isNotPresent(this.workflowToken)) {
      this.workflowToken = localStorage.getItem('workflowToken') as string;
    }
    return this.workflowToken;
  }
  getContainerDragOver() {
    return this.containerDragOver.asObservable();
  }

  setContainerDragOver(key: string) {
    this.containerDragOver.next(key);
  }
  setAuthDetail(Detail: any) {
    this.authDetail = Detail;
  }
  getAuthDetail() {
    return this.authDetail;
  }

  resetAuthDetail() {
    this.authDetail = null;
  }

  getAccessToken() {
    return this.accessToken;
  }
  getRefreshToken() {
    return this.refreshToken;
  }
  setNavbarViewMap(viewMap: any) {
    return this.navbarViewMapListener.next(viewMap);
  }
  getNavbarViewMapSubscription() {
    return this.navbarViewMapListener.asObservable();
  }

  setCompleteViewMap(completeViewMap: any) {
    this.viewMap = completeViewMap.view;
    this.viewMapId = completeViewMap._id;
    this.completeViewMap.next(completeViewMap);
  }
  setDbConfig(dbConfig: any) {
    this.dbConfig = dbConfig;
  }
  setClickedNavbarField(field: any) {
    this.clickedNavbarFields = field;
  }
  getClickedNavbarField() {
    return this.clickedNavbarFields;
  }
  getDbConfig() {
    return this.dbConfig;
  }
  setDbConfigDetails(configDetails: any) {
    this.dbConfigDetails = configDetails;
  }
  getDbConfigDetails() {
    return this.dbConfigDetails;
  }
  setNavbarPolicy(navbarPolicy: {
    [key: string]: { [key: string]: FieldInterface };
  }) {
    this.navbarPolicy = navbarPolicy;
    this.navbarPolicyListener.next(navbarPolicy);
  }
  getNavbarPolicy(): {
    [key: string]: { [key: string]: FieldInterface };
  } {
    return this.navbarPolicy;
  }
  getNavbarPolicyListener() {
    return this.navbarPolicyListener.asObservable();
  }

  getSelectedElement() {
    return this.magicModeSelectedElement.asObservable();
  }

  setSelectedElement(elementKey: GridTypeInterface) {
    this.magicModeSelectedElement.next(elementKey);
  }

  getSelectedElementKey() {
    return this.selectedElement;
  }

  setSelectedElementKey(key: GridTypeInterface) {
    this.selectedElement = key;
  }

  getGridInitialized() {
    return this.gridInit.asObservable();
  }

  setGridInitialized(gridKey: any) {
    this.gridInit.next(gridKey);
  }

  getCodeUpdate() {
    return this.codeUpdateListener.asObservable();
  }

  setCodeUpdate(newCode: any) {
    this.codeUpdateListener.next(newCode);
  }

  getDeleteTableItems() {
    return this.deleteTableItems;
  }

  setResourceType(resourceType: string) {
    this.resourceType = resourceType;
  }

  getResourceType() {
    return this.resourceType;
  }

  setDeleteTableItems(deleteTableItem: string[]) {
    this.deleteTableItems = deleteTableItem;
  }

  getFieldViewsId() {
    return this.fieldViewIds;
  }

  setFieldViewsId(fieldViewIds: string[]) {
    this.fieldViewIds = fieldViewIds;
  }

  getFieldProjection() {
    return this.fieldProjection;
  }

  setFieldProjection(projection: any) {
    this.fieldProjection = projection;
  }

  getTabIndexes() {
    return this.tabIndexes;
  }

  setTabIndexes(key: string, index: number) {
    this.tabIndexes[key] = index;
  }
  resetTabIndexes() {
    this.tabIndexes = {};
  }

  // setUserDetails(details: UserDetailInterface) {
  //   this.userDetails = details;
  // }
  // getUserDetails() {
  //   return this.userDetails;
  // }

  callCta(element: FieldInterface) {
    this.ctaListener?.next(element);
  }

  getBreadcrumbListener() {
    return this.breadcrumbListener.asObservable();
  }

  setBreadcrumb(
    breadcrumb: BreadcrumbInterface[],
    poppedItemArr?: BreadcrumbInterface[],
  ) {
    // if(breadcrumb.length > 1 && breadcrumb[0].name === 'toBeRemoved'){
    //     this.breadcrumb = breadcrumb.slice(1);
    // }

    console.log('settingbreadcrumb', breadcrumb, poppedItemArr);
    this.breadcrumb = breadcrumb;
    this.visibleCrumb = this.breadcrumb;
    if (poppedItemArr) this.poppedItem = poppedItemArr;
    if (breadcrumb.length > 8) {
      const someArray = modifyBreadcrumb(this.breadcrumb);
      this.visibleCrumb = someArray[0];
      this.hiddenCrumb = someArray[1];
    }
    // this.wholeBreadcrumb = [...this.wholeBreadcrumb, ...this.breadcrumb, ...this.poppedItem]
    for (let breadc of breadcrumb) {
      // console.log('breadc', breadc,this.wholeBreadcrumb);
      const isExists = this.wholeBreadcrumb.find(
        (wBreadC) =>
          wBreadC.url === breadc.url &&
          wBreadC.params.collectionId === breadc.params.collectionId,
      );
      if (!isExists) {
        this.wholeBreadcrumb.push(breadc);
        // console.log('updated nameno', breadc.name);
      } else if (isExists.name !== breadc.name) {
        isExists.name = breadc.name; // update the name
        // console.log('updated name', isExists.name, breadc.name);
      }
    }

    for (let poppedI of this.poppedItem) {
      const isExists = this.wholeBreadcrumb.find(
        (wBreadC) =>
          wBreadC.url === poppedI.url &&
          wBreadC.params.collectionId === poppedI.params.collectionId,
      );
      if (!isExists) {
        this.wholeBreadcrumb.push(poppedI);
      }
    }

    try {
      if (this.breadcrumb.length > 0) {
        sessionStorage.setItem(
          'lastBreadcrumb',
          JSON.stringify(this.breadcrumb),
        );
      }
      // if (this.poppedItem.length > 0) { //wrong logic
      sessionStorage.setItem('poppedItem', JSON.stringify(this.poppedItem));
    } catch (error) {}

    // const str = localStorage.getItem('lastElement');
    // console.log("get string from local", str);

    this.breadcrumbListener.next(this.breadcrumb);
  }

  getCtaListener() {
    return this.ctaListener.asObservable();
  }

  getBreadCrumbMarginListener() {
    return this.breadCrumbMargin.asObservable();
  }

  setBreadCrumbMargin(margin: number) {
    this.breadCrumbMargin.next(margin);
  }

  getAutoResizeTable() {
    return this.autoResizeEmitter.asObservable();
  }

  setAutoResizeTable(id: string) {
    this.autoResizeEmitter.next(id);
  }

  setMagicModeToggle(element: { [key: string]: string | boolean }) {
    this.magicMode = element['isMagicEnabled'] as boolean;
    this.magicModeToggleListener.next(element);
  }

  getMagicModeToggle() {
    return this.magicModeToggleListener.asObservable();
  }
  setWidgetCardId(id: any) {
    this.widgetCardIdListener.next(id);
  }
  getWidgetCardId() {
    return this.widgetCardIdListener;
  }
  getMagicMode() {
    return this.magicMode;
  }

  setMagicModeAction(element: any) {
    this.magicModeAction.next(element);
  }

  getMagicModeAction() {
    return this.magicModeAction.asObservable();
  }

  setTabPolicy(element: any) {
    this.setTabPolicyListener.next(element);
  }

  getTabPolicy() {
    return this.setTabPolicyListener.asObservable();
  }

  emitGridster(gridsterPolicy: { [key: string]: FieldInterface }) {
    this.gridsterPolicy = gridsterPolicy;
    this.gridsterListener.next(gridsterPolicy);
  }
  emitGenericGridster(gridsterPolicy: { [key: string]: FieldInterface }) {
    this.genericGridsterPolicy = gridsterPolicy;
  }
  getGridsterListener() {
    return this.gridsterListener.asObservable();
  }
  getGenericGridsterPolicy() {
    return this.genericGridsterPolicy;
  }

  getGridsterPolicy() {
    return this.gridsterPolicy;
  }

  getPageListener() {
    return this.pageListener.asObservable();
  }
  changePage(page: any) {
    this.pageListener.next(page);
  }

  getGroupbyPagination() {
    return this.groupbyPaginationListener.asObservable();
  }

  setGroupbyPagination(data: { page: number; group: any }) {
    this.groupbyPaginationListener.next(data);
  }

  getSelectListener() {
    return this.selectListener.asObservable(); //
  }
  handleSelect(field: any) {
    this.selectListener.next(field);
  }

  getGridStackInitListener() {
    return this.gridstackInit.asObservable(); //
  }
  setGridStackInitListener(key: string) {
    this.gridstackInit.next(key);
  }

  setViewDetails(viewMap: ViewMapInterface, viewMapId: string) {
    this.viewMap = viewMap;
    this.viewMapId = viewMapId;
  }

  getViewDetails() {
    let viewMapDetails = { viewMap: this.viewMap, viewMapId: this.viewMapId };
    return viewMapDetails;
  }

  pushGlobalSave(form: any, key: string) {
    this.globalSaveForms[key] = form;
  }

  getGlobalSave() {
    return this.globalSaveForms;
  }

  getGlobalSaveByKey(key: string) {
    if (this.globalSaveForms[key]) return this.globalSaveForms[key];
  }

  deleteGlobalSave(key: string) {
    if (!isNotPresent(this.globalSaveForms[key]))
      delete this.globalSaveForms[key];
  }

  clearGlobalSave() {
    this.globalSaveForms = {};
  }

  setToggleinExpressionBuilder() {
    this.toggledExpressionBuilderOperatorSubscription.next(true);
  }
  getToggledExpressionBuilderOperatorSubscription() {
    return this.toggledExpressionBuilderOperatorSubscription.asObservable();
  }

  setExpansionOpenGroupBy(value: IGroupBy) {
    this.expansionOpenedGroupBy.next(value);
  }

  getExpansionOpenGroupBy() {
    return this.expansionOpenedGroupBy.asObservable();
  }

  setFilter(filter: IFilter) {
    this.filter = filter;
  }

  getFilter() {
    return this.filter;
  }
  setChipsForFilter(chips: Array<any>) {
    this.chipsArray = chips;
  }
  getChipsForFilter() {
    return this.chipsArray;
  }
  setItemsPerPage(itemsPerPage: number | null) {
    this.itemsPerPage = itemsPerPage;
  }

  getItemsPerPage() {
    return this.itemsPerPage;
  }

  setMenuOpen(open: boolean, matMenuTrigger: MatMenuTrigger | null) {
    this.menuOpen = open;
    this.matMenuTrigger = matMenuTrigger;
  }

  getMenuOpen() {
    return { open: this.menuOpen, matMenuTrigger: this.matMenuTrigger };
  }

  setChangetabHeight(element: FieldInterface) {
    this.changeTabHeight.next(element);
  }

  getChangetabHeight() {
    return this.changeTabHeight.asObservable();
  }

  setselectElementForAddResource(
    element: {
      key?: string;
      name: string;
      _id: string;
      uniquecode: string;
    } | null,
  ) {
    this.selectElementForAddResource = element;
  }

  getselectElementForAddResource() {
    return this.selectElementForAddResource;
  }

  setUserVerified(uVerfied: boolean) {
    this.userVerified = uVerfied;
  }

  getUserVerified() {
    return this.userVerified;
  }

  setApplyAffectee(field: FieldInterface) {
    this.applyAffected.next({ field: field });
  }

  getApplyAffectee() {
    return this.applyAffected.asObservable();
  }
  setTableCardValueChanges(row: any) {
    this.tableCardValueChanges.next(row);
  }

  getTableCardValueChanges() {
    return this.tableCardValueChanges.asObservable();
  }

  setTableValueChanges(row: any) {
    this.tableValueChanges.next(row);
  }

  getTableValueChanges() {
    return this.tableValueChanges.asObservable();
  }

  setTableCardAffectedChanges(row: any) {
    // console.log('setTableCardAffectedChangescom',row, row?.fValue[0]?.$affected[0]?.key);
    // this.tableCardAffectedChanges.next(row);
    this.tableCardAffectedChanges.next(row);
  }

  getTableCardAffectedChanges() {
    return this.tableCardAffectedChanges.asObservable();
  }

  setReCalculateContainer(trigger: boolean) {
    this.reCalulateContainer.next(trigger);
  }

  getReCalculateContainer() {
    return this.reCalulateContainer.asObservable();
  }

  setReCalculateNavbar(trigger: boolean) {
    this.reCalculateNavbar.next(trigger);
  }

  getReCalculateNavbar() {
    return this.reCalculateNavbar.asObservable();
  }

  setTableKeys(tableKeys: any) {
    this.tableKeys = tableKeys;
  }

  getTableKeys() {
    return this.tableKeys;
  }

  setLimitAndSort(limit: number, sort: number) {
    this.limitAndSort = { limit, sort };
  }

  getLimitAndSort() {
    return this.limitAndSort;
  }

  setUrl(url: any) {
    if (url) {
      const urlObj = new URL(url, window.location.href);
      const path = urlObj.pathname;
      // Convert query parameters into an object
      const queryParams: { [key: string]: string } = {};
      urlObj.searchParams.forEach((value, key) => {
        queryParams[key] = value;
      });

      this.url = url;
      this.currentView = path;
      this.queryParams = queryParams;
    } else {
      this.url = null;
      this.currentView = null;
      this.queryParams = null;
    }
  }
  getUrl() {
    return { view: this.currentView, queryParams: this.queryParams };
  }

  setCallViewMapList() {
    this.callViewMapList.next('');
  }

  getCallViewMapList() {
    this.callViewMapList.asObservable();
  }

  setLabelButtonValueType(valueType: any) {
    this.labelButtonValueType = valueType;
  }
  getLabelButtonValueType() {
    return this.labelButtonValueType;
  }

  setSocketConnected(socket: any) {
    this.socketConnected = socket;
  }

  getSocketConnected() {
    return this.socketConnected;
  }

  setPreviousUrl(url: string) {
    this.previousUrl = url;
  }

  getPreviousUrl() {
    return this.previousUrl;
  }
  setWholeUrl(url: string) {
    this.wholeUrl = url;
  }

  getWholeUrl() {
    return this.wholeUrl;
  }

  setHardwareFormDisable(value: boolean) {
    this.hardwareFormDisable.next(value);
    this.hardwareFormDisableState = value;
  }
  getHardwareFormDisableState() {
    return this.hardwareFormDisableState;
  }
  getHardwareFormDisable() {
    return this.hardwareFormDisable.asObservable();
  }

  setHardCodeAffected(value: any) {
    this.hardcodeAffectedListener.next(value);
  }

  getHardCodeAffected() {
    return this.hardcodeAffectedListener.asObservable();
  }

  setColorObject(color: string, opacity: any) {
    const colorObject = { color: color, opacity: opacity };
    this.colorObjectChanged.next(colorObject);
  }

  getColorObject() {
    return this.colorObjectChanged.asObservable();
  }

  //to remember the sturcture of clicked open groupBy items and store last selected group
  setGroupbySelected(groupBySelected: any, lastSelectedGroup: any = null) {
    this.groupBySelectedTree = {
      selectedTree: groupBySelected,
      lastGroup: lastSelectedGroup,
    };
  }

  getGroupbySelected() {
    return this.groupBySelectedTree;
  }

  setupdateMagicDropdownValueOptions(value: any) {
    this.updateMagicDropdownValueOptions.next(value);
  }

  getupdateMagicDropdownValueOptions() {
    return this.updateMagicDropdownValueOptions.asObservable();
  }

  setNotFoundId(id: string) {
    console.log('setNotFoundId', id);
    this.collectionIdsNotFound.add(id);
  }

  clearNotFoundId() {
    console.log('removeNotFoundId');
    this.collectionIdsNotFound.clear();
  }

  getNotFoundIds() {
    return this.collectionIdsNotFound;
  }

  //to avoid 2 calls of getToken() on main login
  setLoginGetTokenCalled(value: boolean) {
    // console.log('calling get token from asd',value)
    this.loginGetTokenCalled = value;
  }

  getLoginGetTokenCalled() {
    return this.loginGetTokenCalled;
  }
}
