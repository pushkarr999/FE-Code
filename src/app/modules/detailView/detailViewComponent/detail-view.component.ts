import {
  Component,
  OnDestroy,
  OnInit,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarRef } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { GridStackOptions } from 'gridstack';
import { Subscription, debounceTime, filter, groupBy } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { SocketService } from 'src/app/core/realTimeService/socketService';
import { AddWidgetModalComponent } from 'src/app/shared/atomicComponents/addWidgetModal/add-widget-modal.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  REV_TYPE_ENUM,
  VALUE_TYPE_ENUM,
  rowsBasedOnValRepresentation,
  SUCCESS,
  FAILURE,
  API_SUCCESS,
  REV_VAL_REPRESENTATION,
  LOADER_FALLBACK_TIMEOUT,
  HARDCODE_AFFECTED,
  WIDGET_AFFECTED_KEYS,
  FORM_KEYS_FOR_WIDGET_AFFECTED,
} from 'src/app/utilities/constants/constants';
import {
  addAffectee,
  convertArrayToObject,
  deepMerge,
  findAndInsertWidgetViewMaps,
  findFieldInPolicy,
  findObjectByKey,
  findObjectWithValRepresentation,
  fixLayoutWithScreenSize,
  flattenObj,
  getFieldViewsOfCanvas,
  getKeysFromViewMap,
  getNewValuesForDifferingKeys,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  localToUtc,
  makeGridsterPolicy,
  processWidgetAffecteds,
  mergeOldandNewValue,
  newGETFormat,
  removeFromViewMap,
  returnFieldPresentInViewMap,
  showAPIStatus,
  unflattenObject,
  fieldValidationAccordingToValueType,
  mapViewMaps,
  applyAffectedv2,
  getKeysFromObject,
  returnAPIStatus,
  compareUrlAndObject,
  changeValueAccordingToValueType,
  getStartStopTime,
  filterTimeOptions,
  makeHeaderPolicy,
  isPresent,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface, {
  viewMapHelperInterface,
} from 'src/app/utilities/interfaces/viewMap.interface';
import { ChangePasswordModalComponent } from 'src/app/shared/atomicComponents/change-password-modal/change-password-modal.component';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import { SaveFilterModalComponent } from 'src/app/shared/atomicComponents/saveFilterModal/save-filter-modal.component';
import {
  DETAIL_FIELDVIEW,
  GRAPHICAL_FIELVIEW,
} from 'src/app/utilities/constants/headerConstants';

@Component({
  selector: 'app-detail-view',
  templateUrl: './detail-view.component.html',
  styleUrls: ['./detail-view.component.scss'],
})
export class DetailViewComponent implements OnInit, OnDestroy {
  headerGrid: string = "'name . . . . . fetch save'";
  tableData: { [key: string]: any } = {};
  sfgData: any = {
    sfg_type: 'list', // 'list' 'group'
  };

  reportHtml!: string;
  private snackBarRef: MatSnackBarRef<ToasterComponent> | null = null;
  viewMap!: ViewMapInterface;
  viewMapId: string = '';
  genericViewMap!: ViewMapInterface;
  genericViewMapId: string = '';
  viewMapTypes: any = [];
  collectionType: boolean = false;
  resourceType!: string;
  navigationKey!: string;
  isGenericSelected: boolean = true;
  resourceId!: string;
  viewMapKey!: string;
  collection!: string;
  collectionId!: string;
  genericContainerHeight: number = 0;
  getFieldViewIds: any;
  isMagicModeEnabled: boolean = false;
  isBodyLoading: boolean = false;
  isapiLoaded: boolean = false;
  noViewMapFound: boolean = false;
  fields!: any;
  fieldViews!: any;
  data: any;
  entireCommonViewMap: any;
  entireTypeViewMap: any;
  otherViewMaps: any = [];
  entireWorkFlowResourceViewMap: any;
  genericFields!: any[];
  genericFieldViews!: FieldInterface[];
  genericdata: any;
  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
    footer: {},
  };

  genericGridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } =
    {
      header: {},
      body: {},
      footer: {},
    };

  gridstackHeaderOptions: any = {
    staticGrid: true,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: true,
    minRow: 10,
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  isLoading: Boolean = true;
  isWorkflow: boolean = false;
  timeOutId!: ReturnType<typeof setTimeout>;
  subscription!: Subscription;
  pageListener!: Subscription;
  updateDataInPolicySubscription!: Subscription;
  magicListener!: Subscription;
  canvasKeysInCommon: any;
  widgetViewMapsInCommon: any = [];
  widgetDataPerCanvasKeyInCommon: any = {};
  widgetDataPerCanvasKeyInType: any = {};
  getTriggerGetViewMapSubscription!: Subscription;
  commonViewMapSubscription!: Subscription;
  activatedRouteSubscription!: Subscription;
  gridstackOptions: GridStackOptions = {
    staticGrid: false,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: false,
    minRow: 10,
    acceptWidgets: function (el) {
      let id = el.getAttribute('id') || '0';
      let contentElement = el.querySelector('.grid-stack-content');
      let gridId: string = contentElement ? contentElement.id : '';
      return id == 'components' && gridId == '1';
    },
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  gridstackBodyOptions: GridStackOptions = {
    staticGrid: false,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: false,
    minRow: 10,
    acceptWidgets: function (el) {
      let id = el.getAttribute('id') || '0';
      let contentElement = el.querySelector('.grid-stack-content');
      let gridId: string = contentElement ? contentElement.id : '';
      return id == 'components' && gridId == '1';
    },
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  viewMapType!: string;

  //this variable stores other viewmaps that are present within current viewMap
  otherViewMapsMappedAgainstFieldId: any = {};

  widgetFieldsInCommon: any;
  widgetCardFieldsInCommon: any;
  widgetsViewMapPerCardInType: any = [];

  widgetDataPerIdInType: any = [];
  widgetDataPerIdInCommon: any = [];
  widgetCardFieldsInType: any = [];
  widgetsViewMapPerCardInCommon: any = [];
  widgetViewMapsInType: any = [];
  canvasKeysInType: any;
  widgetFieldsInType: any;
  widgetViewMaps: any = [];
  widgetDeleteSubscription!: Subscription;

  getViewMapResult!: any;
  socketConnected: any;
  viewMapDataArray: any = [];
  applyAffecteeSubscription!: Subscription;
  reCalculateContainerLayoutSubscription!: Subscription;
  viewMapMode: boolean = false;
  developerMode: boolean = false;
  viewMapModeSubscription!: Subscription;
  developerModeSubscription!: Subscription;
  typeId: string = '';
  viewMapRecordSubscription!: Subscription;
  hardcodeAffectedSubscription!: Subscription;
  nameField: FieldInterface | null = null;
  breadcrumb!: BreadcrumbInterface[];
  gridInitSubscription!: Subscription;
  gridInits: number = 0;
  numberOfGridsForLoaderInit: number = 0;
  @ViewChild('bodyContainer') bodyContainer!: ElementRef;
  foundValueTypeField: any;
  commonReadSource!: number;
  typeReadSource!: number;
  sendMsg() {
    this.socketService.sendMessage(
      this.resourceId,
      this.resourceId,
      this.socketConnected
    );
  }
  ngOnInit(): void {
    //clear viewmap hashmap
    this.otherViewMapsMappedAgainstFieldId = {};

    setTimeout(() => {
      if (this.commonService.getDbConfig())
        this.collectionType = this.commonService.getDbConfig().collectionType;

      if (this.collection == 'workflows' && this.resourceId != 'addRecord') {
        this.collectionType = true;
      }
    }, 500);

    if (
      this.route.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.isMagicModeEnabled = true;
    }

    this.pageListener = this.commonService
      .getPageListener()
      .pipe(
        filter((element: any) => element == 0 || typeof element == 'object') // Filter only if detail page change is called
      )
      .subscribe((data) => {
        //re-render condition
        if (data == 0) {
          this.viewMap = this.commonService.getViewDetails().viewMap;
          this.viewMapId = this.commonService.getViewDetails().viewMapId;
          console.log('get page listener ', data, this.viewMapTypes);
          // this.getViewMap(this.viewMapType);
          const viewMapModeEnabled = this.commonService.getViewMapMode();

          if (this.viewMapTypes.length > 0 && !viewMapModeEnabled) {
            this.getViewMap(this.viewMapTypes[0]._id, true, false);
            if (this.viewMapTypes[1] !== undefined) {
              this.getViewMap(this.viewMapTypes[1]._id, false, false);
            }
          } else if (viewMapModeEnabled) {
            console.log('$viewMapModeEnabled');
            const isGeneric = this.typeId == '00000000';
            this.getViewMap(this.typeId, isGeneric);
          }
        } else {
          //tab lazy loading get call
          if (data.tabKey && data.viewMapId && data.tabContainerId) {
            let viewMap: any = {};
            let isGeneric = false;
            if (
              this.entireTypeViewMap &&
              this.entireTypeViewMap._id == data.viewMapId
            ) {
              viewMap = structuredClone(this.entireTypeViewMap);
            } else if (
              this.entireCommonViewMap &&
              this.entireCommonViewMap._id == data.viewMapId
            ) {
              viewMap = structuredClone(this.entireCommonViewMap);
              isGeneric = true;
            }
            let tabChilds = viewMap.view.body[data.tabContainerId].childs;
            if (tabChilds) {
              let tabViewMap = tabChilds[data.tabKey]?.childs;

              //canvas wont work directly, table also might not
              if (tabViewMap) {
                let keys = {};
                let fieldViewsIds: any = [];
                getKeysFromObject(tabViewMap, keys, fieldViewsIds, '', [], []);

                this.getTabData('', keys, fieldViewsIds, data, isGeneric);
              }
            }
          }
        }
      });

    this.gridInitSubscription = this.commonService
      .getGridInitialized()
      .pipe(
        filter((element: string) => {
          return element != undefined && element.includes('container');
        })
      )
      .subscribe((element: string) => {
        console.log('GRIDINIT');
        if (element == 'containerInit') {
          this.numberOfGridsForLoaderInit += 1;
        } else if (element == 'containerDestroy') {
          this.numberOfGridsForLoaderInit -= 1;
        } else if (element == 'container') {
          this.gridInits += 1;
          this.isBodyLoading = true;
          if (
            this.bodyContainer &&
            this.gridInits == this.numberOfGridsForLoaderInit
          ) {
            console.log('Stop the loader now', this.timeOutId);
            if (this.collectionType == true) {
              let genericGrids = Object.keys(
                this.entireCommonViewMap?.view?.body
              ).length;

              let typeSpecificGrids = 0;
              if (this.entireTypeViewMap) {
                typeSpecificGrids = Object.keys(
                  this.entireTypeViewMap?.view?.body
                ).length;
              }
              if (
                genericGrids + typeSpecificGrids ==
                this.numberOfGridsForLoaderInit
              ) {
                this.bodyContainer.nativeElement.style.opacity = '0';
                this.bodyContainer.nativeElement.style.display = 'block';

                setTimeout(() => {
                  this.bodyContainer.nativeElement.style.transition =
                    'opacity 0.3s ease-in-out';
                  this.bodyContainer.nativeElement.style.opacity = '1';
                }, 10); // Small delay to ensure transition works

                // this.bodyContainer.nativeElement.style.display = 'block';
                this.isBodyLoading = false;
                clearTimeout(this.timeOutId);
              }
            } else {
              this.bodyContainer.nativeElement.style.opacity = '0';
              this.bodyContainer.nativeElement.style.display = 'block';

              setTimeout(() => {
                this.bodyContainer.nativeElement.style.transition =
                  'opacity 0.3s ease-in-out';
                this.bodyContainer.nativeElement.style.opacity = '1';
              }, 10); // Small delay to ensure transition works
              this.isBodyLoading = false;
              clearTimeout(this.timeOutId);
            }
          }
        }
      });

    this.subscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (element.cta) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
        }
      });

    this.hardcodeAffectedSubscription = this.commonService
      .getHardCodeAffected()
      .subscribe((element: any) => {
        const delay = element.action == 'load' ? 100 : 0;

        (delay ? setTimeout : (fn: any) => fn())(() => {
          if (element?.type == undefined) {
            let uniquecode = this.genericdata?.uniquecode;
            switch (uniquecode) {
              case 'UT_METE4043':
                element.type = 'meterlog';
                break;
              case 'UT_MATR3483':
                element.type = 'matrix';
                break;
              case 'UT_GAUG3620':
                element.type = 'gaugeWidget';
                break;
              case 'UT_LINE9007':
                element.type = 'lineWidget';
                break;
              case 'UT_PIE 2861':
                element.type = 'pieWidget';
                break;
              case 'UT_CARD2392':
                element.type = 'cardWidget';
                break;
              default:
                element.type = undefined;
                break;
            }
          }
          // your code here
          if (element.type != 'valuechange') {
            console.log('HARDCODE AFFECTED TRIGGERED', element);
            if (this.collection == 'rules') {
              if (element.changed == 'noCond') {
                this.genericdata['noCond'] = element.value;
                let tabsId = '';
                const bodyKeys = Object.keys(
                  this.genericGridsterPolicy['body']
                );
                bodyKeys.forEach((key) => {
                  if (
                    (this.genericGridsterPolicy['body'] as any)[key]['1240']
                      .valRepresentation == 15
                  ) {
                    tabsId = key;
                  }
                });
                const tabChilds = this.genericGridsterPolicy['body'][tabsId]
                  .childs as any;
                const childKeys = Object.keys(tabChilds);
                const ruleType = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  'rType'
                );
                const value = ruleType.fValue == 2 ? element.value : 0;
                childKeys.forEach((key: string, index) => {
                  tabChilds[key]['1240'].isVisible = index <= value;
                  console.log(
                    '$tabchidls ',
                    tabChilds[key]['1240'].isVisible,
                    index,
                    element.value
                  );
                });

                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  childs:
                    this.genericGridsterPolicy['body'][tabsId]['1240'].childs,
                  key: 'kszxydqfeq',
                });
              } else if (element.changed == 'actionsId') {
                let tabsId = '';
                const bodyKeys = Object.keys(
                  this.genericGridsterPolicy['body']
                );
                bodyKeys.forEach((key) => {
                  if (
                    (this.genericGridsterPolicy['body'] as any)[key]['1240']
                      .valRepresentation == 15
                  ) {
                    tabsId = key;
                  }
                });
                const tabChilds = this.genericGridsterPolicy['body'][tabsId];

                const createForm = findObjectByKey(
                  tabChilds,
                  'createrecorddetails'
                );
                const updateForm = findObjectByKey(
                  tabChilds,
                  'updaterecorddetails'
                );
                const emailTemplateForm = findObjectByKey(
                  tabChilds,
                  'abnActionForm'
                );
                const smstemplateForm = findObjectByKey(
                  tabChilds,
                  'smstemplateForm'
                );
                const runCodeForm = findObjectByKey(tabChilds, 'runCodeForm');

                setTimeout(() => {
                  console.log('CONTSINER ', element.value);
                  if (element?.value?.includes('00000001')) {
                    emailTemplateForm['1240'].isVisible = true;
                  } else {
                    emailTemplateForm['1240'].isVisible = false;
                  }
                  if (element?.value?.includes('00000002')) {
                    smstemplateForm['1240'].isVisible = true;
                  } else {
                    smstemplateForm['1240'].isVisible = false;
                  }

                  if (element?.value?.includes('00000003')) {
                    updateForm['1240'].isVisible = true;
                  } else {
                    updateForm['1240'].isVisible = false;
                  }

                  if (element?.value?.includes('00000004')) {
                    createForm['1240'].isVisible = true;
                  } else {
                    createForm['1240'].isVisible = false;
                  }
                  if (element?.value?.includes('00000005')) {
                    runCodeForm['1240'].isVisible = true;
                  } else {
                    runCodeForm['1240'].isVisible = false;
                  }
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: '',
                    key: element.changed,
                  });
                  // this.restoreLayoutOfTypePolicy();
                }, 0);
              }
               else if (element.changed == 'rType') {
                let noCondField = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  `noCond`
                );
                let sourceFields = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  `source`
                );

                if(isNotPresent(element.value)){
                  this.genericdata['source']=null
                }

                if (element.value == '2') {
                  //conditonal
                  noCondField.edit.isEditable = true;
                  sourceFields.edit.isEditable = true;
                  // noCondField['1240'].isVisible = true;
                  // sourceFields['1240'].isVisible = true;

                  const noOFConds = this.genericdata['noCond'];
                  console.log(
                    'noOFCondsnoOFCondsnoOFCondsnoOFConds ',
                    noOFConds,
                    this.genericdata
                  );
                  let tabsId = '';
                  const bodyKeys = Object.keys(
                    this.genericGridsterPolicy['body']
                  );
                  bodyKeys.forEach((key) => {
                    if (
                      (this.genericGridsterPolicy['body'] as any)[key]['1240']
                        .valRepresentation == 15
                    ) {
                      tabsId = key;
                    }
                  });
                  const tabChilds = this.genericGridsterPolicy['body'][tabsId]
                    .childs as any;
                  const childKeys = Object.keys(tabChilds);
                  childKeys.forEach((key: string, index) => {
                    tabChilds[key]['1240'].isVisible = index == 0;
                  });

                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: '',
                    childs:
                      this.genericGridsterPolicy['body'][tabsId]['1240'].childs,
                    key: 'kszxydqfeq',
                  });
                } else {
             
                  // noCondField['1240'].isVisible = false;
                  // sourceFields['1240'].isVisible = false;
                  // if (element.type != 'load') {
                  noCondField.fValue = null;
                  noCondField['1240'].fValue = null;
                  sourceFields.fValue = null;
                  sourceFields['1240'].fValue = null;
                  let getNewFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      'commonForm2'
                    ] || {};
                  getNewFormValue['noCond'] = null;
                  getNewFormValue['source'] = null;
                  this.commonService.setGlobalFormNewValue(
                    'commonForm2',
                    getNewFormValue
                  );

                  const oldFormValue =
                    this.commonService.getGlobalFormValue().oldValue[
                      'commonForm2'
                    ];
                  if (isNotPresent(oldFormValue)) {
                    this.commonService.setGlobalFormOldValue('commonForm2', {
                      noCond: null,
                      source:null
                    });
                  }
                  this.genericdata['noCond'] = null;
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: null,
                    key: 'noCond',
                  });
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: null,
                    key: 'source',
                  });
                  noCondField.edit.isEditable = false;
                  sourceFields.edit.isEditable = false;
                  // }
                  let tabsId = '';
                  const bodyKeys = Object.keys(
                    this.genericGridsterPolicy['body']
                  );
                  bodyKeys.forEach((key) => {
                    if (
                      (this.genericGridsterPolicy['body'] as any)[key]['1240']
                        .valRepresentation == 15
                    ) {
                      tabsId = key;
                    }
                  });
                  const tabChilds = this.genericGridsterPolicy['body'][tabsId]
                    .childs as any;
                  const childKeys = Object.keys(tabChilds);
                  childKeys.forEach((key: string, index) => {
                    tabChilds[key]['1240'].isVisible = index == 0;
                    console.log(
                      '$tabchidls ',
                      tabChilds[key]['1240'].isVisible,
                      index
                    );
                  });
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: '',
                    childs:
                      this.genericGridsterPolicy['body'][tabsId]['1240'].childs,
                    key: 'kszxydqfeq',
                  });
                }
                setTimeout(() => {
                  // this.restoreLayoutOfGenericPolicy();
                  // this.restoreLayoutOfTypePolicy();
                }, 10);
              } 
              else if (element.changed == 'source') {
                const sourceField = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  'source'
                );
                if (isNotPresent(sourceField.fValue)) {
                  // return;
                }
                this.genericdata['source'] = {
                  _id: element.value,
                };
                const resExprOrIdKeys = [
                  'resExprOrId1',
                  'resExprOrId2',
                  'resExprOrId3',
                  'resExprOrId4',
                  'resExprOrId5',
                  'resExprOrId6',
                ];
                resExprOrIdKeys.forEach((key) => {
                  let resExprOrIdFields = findObjectByKey(
                    this.genericGridsterPolicy['body'],
                    key
                  );
                  if (isNotPresent(sourceField.fValue)) {
                    resExprOrIdFields.edit.isEditable = false;
                  } 
                  else{
                    resExprOrIdFields.edit.isEditable = true;

                  }
                });

                const keys = [
                  'resType1',
                  'resType2',
                  'resType3',
                  'resType4',
                  'resType5',
                  'resType6',
                ];
                const keyFormMap: any = {
                  resType1: 'conditionForm1',
                  resType2: 'conditionForm2',
                  resType3: 'conditionForm3',
                  resType4: 'conditionForm4',
                  resType5: 'conditionForm5',
                  resType6: 'conditionForm6',
                };
                const navbarModals = this.commonService.getNavbarFieldsData();
                const navbarModal = navbarModals.find(
                  (modal: FieldInterface) => {
                    return modal._id == element.value;
                  }
                );
                keys.forEach((key: string) => {
                  let resTypeFields = findObjectByKey(
                    this.genericGridsterPolicy['body'],
                    key
                  );
                  if (isNotPresent(sourceField.fValue)) {
                    resTypeFields.edit.isEditable = false;
                  }
                  resTypeFields.relation.source =
                    navbarModal?.key?.slice(0, -1) + 'types';
                  resTypeFields.edit.isEditable =
                    navbarModal?.dbConfig?.collectionType;
                    console.log('navbarModal ', navbarModal, element);

                  if (element.action != 'load') {
                    resTypeFields.fValue = null;
                    resTypeFields['1240'].fValue = null;

                    let getNewFormValue =
                      this.commonService.getGlobalFormValue().newValue[
                        keyFormMap[key]
                      ] || {};
                    getNewFormValue[key] = null;
                    this.commonService.setGlobalFormNewValue(
                      keyFormMap[key],
                      getNewFormValue
                    );
                    const oldFormValue =
                      this.commonService.getGlobalFormValue().oldValue[
                        keyFormMap[key]
                      ];
                    console.log(
                      'setGlobalFormOldValue ',
                      oldFormValue,
                      keyFormMap[key]
                    );
                    if (isNotPresent(oldFormValue)) {
                      this.commonService.setGlobalFormOldValue(
                        keyFormMap[key],
                        { key: null }
                      );
                    }
                    this.commonService.setHardCodeAffected({
                      type: 'valuechange',
                      value: null,
                      key: key,
                    });
                  }
                });

                const exprKeys = [
                  'resExpr1',
                  'resExpr2',
                  'resExpr3',
                  'resExpr4',
                  'resExpr5',
                  'resExpr6',
                  'condExpr1',
                  'condExpr2',
                  'condExpr3',
                  'condExpr4',
                  'condExpr5',
                  'condExpr6',
                ];
                let exprkeyFormMap: any = {
                  resExpr1: 'conditionForm1',
                  resExpr2: 'conditionForm2',
                  resExpr3: 'conditionForm3',
                  resExpr4: 'conditionForm4',
                  resExpr5: 'conditionForm5',
                  resExpr6: 'conditionForm6',
                  condExpr1: 'conditionForm1',
                  condExpr2: 'conditionForm2',
                  condExpr3: 'conditionForm3',
                  condExpr4: 'conditionForm4',
                  condExpr5: 'conditionForm5',
                  condExpr6: 'conditionForm6',
                };
                exprKeys.forEach((key) => {
                  let resExprField = findObjectByKey(
                    this.genericGridsterPolicy['body'],
                    key
                  );
                  resExprField.edit.isEditable = false
                  resExprField.relation.expr = `dbConfig.source eq '${navbarModal?.key}'`;
                  if(key.includes('condExpr')){
                    resExprField.edit.isEditable=isPresent(element.value);
                    if(navbarModal?.key=='devices'){
                      resExprField.relation.expr = `(dbConfig.source eq '${navbarModal?.key}' or dbConfig.dbType eq 1)'`;
                      const resTypeKey=findObjectByKey(this.genericGridsterPolicy['body'],'resType'+key.slice(-1))
                      if(isPresent(resTypeKey.fValue) && resTypeKey.fValue.length>0){
                        resExprField.relation.expr+= ` and typeId in ['${element.value}','00000000']`
                      }
                      
                      console.log('NBARMODEL ',navbarModal,resExprField.relation,resExprField.key,resTypeKey.fValue)
                    }

                  }
                  if (element.action != 'load') {
                    resExprField.fValue = '';
                    resExprField['1240'].fValue = '';

                    let getNewFormValue =
                      this.commonService.getGlobalFormValue().newValue[
                        exprkeyFormMap[key]
                      ] || {};
                    getNewFormValue[key] = '';
                    this.commonService.setGlobalFormNewValue(
                      exprkeyFormMap[key],
                      getNewFormValue
                    );
                    const oldFormValue =
                      this.commonService.getGlobalFormValue().oldValue[
                        exprkeyFormMap[key]
                      ];
                    if (isNotPresent(oldFormValue)) {
                      this.commonService.setGlobalFormOldValue(
                        exprkeyFormMap[key],
                        { key: null }
                      );
                    }
                    this.commonService.setHardCodeAffected({
                      type: 'valuechange',
                      value: '',
                      key: key,
                    });
                  }
                  console.log('resExprField ', resExprField);
                });

                const resourceKeys = [
                  'resId1',
                  'resId2',
                  'resId3',
                  'resId4',
                  'resId5',
                  'resId6',
                ];
                const resourceKeyFormMap: any = {
                  resId1: 'conditionForm1',
                  resId2: 'conditionForm2',
                  resId3: 'conditionForm3',
                  resId4: 'conditionForm4',
                  resId5: 'conditionForm5',
                  resId6: 'conditionForm6',
                };
                resourceKeys.forEach((key) => {
                  let resExprField = findObjectByKey(
                    this.genericGridsterPolicy['body'],
                    key
                  );
                  resExprField.relation.source = navbarModal?.key;
                  resExprField.relation.expr =null;
                  resExprField.edit.isEditable =isPresent(element.value);

                  console.log('resExprField ', resExprField);
                  if (element.action != 'load') {
                    resExprField.fValue = [];
                    resExprField['1240'].fValue = [];

                    let getNewFormValue =
                      this.commonService.getGlobalFormValue().newValue[
                        resourceKeyFormMap[key]
                      ] || {};
                    getNewFormValue[key] = [];
                    this.commonService.setGlobalFormNewValue(
                      resourceKeyFormMap[key],
                      getNewFormValue
                    );
                    const oldFormValue =
                      this.commonService.getGlobalFormValue().oldValue[
                        resourceKeyFormMap[key]
                      ];
                    if (isNotPresent(oldFormValue)) {
                      this.commonService.setGlobalFormOldValue(
                        resourceKeyFormMap[key],
                        { key: null }
                      );
                    }
                    this.commonService.setHardCodeAffected({
                      type: 'valuechange',
                      value: [],
                      key: key,
                    });
                  }
                });
              } else if (element.changed.includes('resExprOrId')) {
                let index = parseInt(
                  (element.changed.match(/\d+$/) || [])[0],
                  10
                );
                let resExpr1Field = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  `resExpr${index}`
                );
                let resId1Field = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  `resId${index}`
                );
                resExpr1Field.edit.isEditable = element.value;
                resId1Field.edit.isEditable = !element.value;

               

                if (element.action != 'load') {
                  resId1Field.fValue = [];
                  resId1Field['1240'].fValue = [];

                  let getNewFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      `conditionForm${index}`
                    ] || {};
                  getNewFormValue[`resId${index}`] = [];
                  this.commonService.setGlobalFormNewValue(
                    `conditionForm${index}`,
                    getNewFormValue
                  );
                  const oldFormValue =
                    this.commonService.getGlobalFormValue().oldValue[
                      `conditionForm${index}`
                    ];
                  if (isNotPresent(oldFormValue)) {
                    this.commonService.setGlobalFormOldValue(
                      `conditionForm${index}`,
                      { [`resId${index}`]: null }
                    );
                  }
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: [],
                    key: `resId${index}`,
                  });


                  
                  resExpr1Field.fValue = '';
                  resExpr1Field['1240'].fValue = '';

                  let getNewResExprFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      `conditionForm${index}`
                    ] || {};
                  getNewFormValue[`resExpr${index}`] = '';
                  this.commonService.setGlobalFormNewValue(
                    `conditionForm${index}`,
                    getNewResExprFormValue
                  );
                  const oldresExprFormValue =
                    this.commonService.getGlobalFormValue().oldValue[
                      `conditionForm${index}`
                    ];
                  if (isNotPresent(oldresExprFormValue)) {
                    this.commonService.setGlobalFormOldValue(
                      `conditionForm${index}`,
                      { [`resExpr${index}`]: null }
                    );
                  }
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: '',
                    key: `resExpr${index}`,
                  });
                }

                
              
              } else if (element.changed.includes('timeOrSmpl')) {
                let index = parseInt(
                  (element.changed.match(/\d+$/) || [])[0],
                  10
                );
                let TimeField = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  `minTime${index}`
                );
                let sampleField = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  `minSmpl${index}`
                );
                TimeField['1240'].isVisible = element.value;
                sampleField['1240'].isVisible = !element.value;
                TimeField ['1240'].layout.y=9;
                sampleField['1240'].layout.y=9;

                // this.restoreLayoutOfGenericPolicy();
              } else if (element.changed == 'uSrc') {
                let uResIdField = findObjectByKey(
                  this.genericGridsterPolicy['body'],
                  `uResId`
                );
                if (isPresent(element.value)) {
                  const navbarModals = this.commonService.getNavbarFieldsData();
                  const navbarModal = navbarModals.find(
                    (modal: FieldInterface) => {
                      return modal._id == element.value;
                    }
                  );
                  uResIdField.edit.isEditable = true;
                  uResIdField.relation.source = navbarModal?.key;
                } else uResIdField.edit.isEditable = false;
              } else if (element.changed.includes('resType')) {
                let index = parseInt(
                  (element.changed.match(/\d+$/) || [])[0],
                  10
                );
                const navbarModals = this.commonService.getNavbarFieldsData();
                const navbarModal = navbarModals.find(
                  (modal: FieldInterface) => {
                    return modal._id == this.genericdata['source']?._id;
                  }
                );
                // let modalKey:any;
                let modalKey: any;
                if (navbarModal) {
                  modalKey = navbarModal?.dbConfig?.collectionType
                    ? navbarModal?.key?.slice(0, -1) + 'types_id'
                    : '';
                }
                const exprKeys = ['resExpr' + index, 'condExpr' + index];
                exprKeys.forEach((key) => {
                  let resExprField = findObjectByKey(
                    this.genericGridsterPolicy['body'],
                    key
                  );
                  if (isPresent(element.value)) {
                    resExprField.relation.expr = `dbConfig.source eq '${navbarModal?.key}' and typeId in ['${element.value}','00000000']`;
                     if(navbarModal?.key=='devices' && key.includes('condExpr')){
                      resExprField.relation.expr = `(dbConfig.source eq '${navbarModal?.key}' or dbConfig.dbType eq 1) and typeId in ['${element.value}','00000000']`;
                    }
                  } else{

                    resExprField.relation.expr = `dbConfig.source eq '${navbarModal?.key}'`;
                    if(navbarModal?.key=='devices' && key.includes('condExpr')){
                      resExprField.relation.expr = `(dbConfig.source eq '${navbarModal?.key}' or dbConfig.dbType eq 1)`
                    }
                  }

                    console.log('NBARMODEL ',navbarModal,resExprField.relation,resExprField.key,isPresent(element.value)) 
                  if (element.action != 'load') {
                    resExprField.fValue = '';
                    resExprField['1240'].fValue = '';

                    let getNewFormValue =
                      this.commonService.getGlobalFormValue().newValue[
                        'conditionForm' + index
                      ] || {};
                    getNewFormValue[key] = '';
                    this.commonService.setGlobalFormNewValue(
                      'conditionForm' + index,
                      getNewFormValue
                    );
                    const oldFormValue =
                      this.commonService.getGlobalFormValue().oldValue[
                        'conditionForm' + index
                      ];
                    if (isNotPresent(oldFormValue)) {
                      this.commonService.setGlobalFormOldValue(
                        'conditionForm' + index,
                        { key: null }
                      );
                    }
                    this.commonService.setHardCodeAffected({
                      type: 'valuechange',
                      value: '',
                      key: key,
                    });
                  }
                  console.log('resExprField ', resExprField);
                });

                const resourceKeys = ['resId' + index];
                resourceKeys.forEach((key) => {
                  let resExprField = findObjectByKey(
                    this.genericGridsterPolicy['body'],
                    key
                  );
                  // resExprField.relation.source = navbarModal?.key;
                  if (isPresent(element.value) && modalKey.length > 1) {
                    resExprField.relation.expr = ` ${modalKey} eq '${element.value}'`;
                  } else resExprField.relation.expr = null;

                  console.log('resExprField ', resExprField);
                  if (element.action != 'load') {
                    resExprField.fValue = [];
                    resExprField['1240'].fValue = [];

                    let getNewFormValue =
                      this.commonService.getGlobalFormValue().newValue[
                        'conditionForm' + index
                      ] || {};
                    getNewFormValue[key] = [];
                    this.commonService.setGlobalFormNewValue(
                      'conditionForm' + index,
                      getNewFormValue
                    );
                    const oldFormValue =
                      this.commonService.getGlobalFormValue().oldValue[
                        'conditionForm' + index
                      ];
                    if (isNotPresent(oldFormValue)) {
                      this.commonService.setGlobalFormOldValue(
                        'conditionForm' + index,
                        { key: null }
                      );
                    }
                    this.commonService.setHardCodeAffected({
                      type: 'valuechange',
                      value: [],
                      key: key,
                    });
                  }
                });
              }
            }


            if (
              element.changed == 'reprtResSrc' &&
              element.type == 'meterlog'
            ) {
              let resExpr1Fields = findObjectByKey(
                this.genericGridsterPolicy['body'],
                `isExpr1`
              );

              //THIS IS FOR FIELDDTYPE
              let fieldDType = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'dtType'
              );

              //THIS IS FOR FILTERS
              let fieldFilters = findObjectByKey(
                this.gridsterPolicy['body'],
                'filters'
              );

              //THIS IS FOR PARAMS
              let fieldParams = findObjectByKey(
                this.gridsterPolicy['body'],
                'paramVal'
              );

              //THIS IS FOR FIELDS
              let fieldFields = findObjectByKey(
                this.gridsterPolicy['body'],
                'fieldVal'
              );

              //THIS IS FOR DATATYPE
              let fieldDataType = findObjectByKey(
                this.gridsterPolicy['body'],
                'datatype'
              );

              //THIS IS FOR DATATYPE
              let fieldExpr = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resExpr1'
              );

              //THIS IS FOR DATATYPE
              let fieldId = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resId1'
              );

              //do this if it is onchange
              if (element.action == 'change') {
                fieldDType['1240'].fValue = [];
                fieldDType.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'dtType',
                });
                this.data['dtType'] = [];
                this.genericdata['dtType'] = [];

                fieldExpr['1240'].fValue = '';
                fieldExpr.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'resExpr1',
                });
                this.data['resExpr1'] = '';
                this.genericdata['resExpr1'] = '';

                fieldId['1240'].fValue = [];
                fieldId.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'resId1',
                });
                this.data['resId1'] = [];
                this.genericdata['resId1'] = [];

                fieldFilters['1240'].fValue = '';
                fieldFilters.fValue = '';
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'filters',
                });
                this.data['filters'] = '';

                fieldParams['1240'].fValue = [];
                fieldParams.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'paramVal',
                });
                this.data['paramVal'] = [];

                fieldFields['1240'].fValue = [];
                fieldFields.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'fieldVal',
                });
                this.data['fieldVal'] = [];

                resExpr1Fields['1240'].fValue = false;
                resExpr1Fields.fValue = false;
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: false,
                  key: 'isExpr1',
                });
                this.genericdata['isExpr1'] = false;

                let getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'commonfilters'
                  ] || {};
                getNewFormValue['dtType'] = [];
                getNewFormValue['resExpr1'] = '';
                getNewFormValue['resId1'] = [];
                getNewFormValue['isExpr1'] = false;
                this.commonService.setGlobalFormNewValue(
                  'commonfilters',
                  getNewFormValue
                );

                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'reportfilters23'
                  ] || {};
                getNewFormValue['filters'] = '';
                this.commonService.setGlobalFormNewValue(
                  'reportfilters23',
                  getNewFormValue
                );

                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue['column'] ||
                  {};
                getNewFormValue['paramVal'] = [];
                getNewFormValue['fieldVal'] = [];
                this.commonService.setGlobalFormNewValue(
                  'column',
                  getNewFormValue
                );
              }

              console.log(
                'THIS IS FIELD FILTERS',
                structuredClone(fieldFilters)
              );

              if (element.value) {
                fieldDType.edit.isEditable = true;
                fieldFilters.edit.isEditable = true;
                fieldFields.edit.isEditable = true;

                let matchingType12 = this.commonService
                  .getNavbarFieldsData()
                  .find((obj) => obj['_id'] == element.value);

                if (matchingType12) {
                  console.log(
                    '$HARDCODE AFFECTED matching type12',
                    matchingType12
                  );

                  //---------------get dtType
                  let dtTypeValue = [];
                  let formValue = this.commonService.getGlobalFormValue();
                  let newFormValue = formValue['newValue'].commonfilters.dtType;
                  let oldFormValue = formValue['oldValue'].commonfilters.dtType;

                  if (
                    formValue['newValue'].commonfilters?.hasOwnProperty(
                      'dtType'
                    )
                  ) {
                    dtTypeValue = newFormValue;
                    if (dtTypeValue.length > 0) dtTypeValue.push('00000000');
                  } else if (oldFormValue) {
                    if (oldFormValue.length > 0) dtTypeValue = ['00000000'];
                    for (let val of oldFormValue) {
                      if (val['_id']) {
                        dtTypeValue.push(val['_id']);
                      } else if (typeof val != 'object') {
                        dtTypeValue.push(val);
                      }
                    }
                  }
                  //------------------------------------------------

                  if (matchingType12.dbConfig?.collectionType) {
                    //for resource type
                    fieldDType.edit.isEditable = true;
                    fieldFilters.edit.isEditable = true;
                    fieldDType.relation.source =
                      matchingType12.key?.slice(0, -1) + 'types';

                    //for filters
                    let dbConfigTypeArray = [matchingType12.key];
                    for (let dType of dtTypeValue) {
                      dbConfigTypeArray.push(dType + '_pd');
                    }

                    if (dtTypeValue.length > 0) {
                      //for resId
                      let callKey =
                        matchingType12?.key?.slice(0, -1) + 'types_id';
                      fieldId.relation.source = `${matchingType12.key}`;
                      if (
                        matchingType12 &&
                        matchingType12.key &&
                        callKey != undefined
                      ) {
                        fieldId.relation.expr = `${callKey} in [${dtTypeValue.map(
                          (item: any) => {
                            return `'${item?._id || item?.key || item}'`;
                          }
                        )}]`;
                      }

                      //forExpr
                      fieldExpr.relation.expr = `typeId in ['00000000'] and dbConfig.source in [${dbConfigTypeArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true`;

                      fieldFilters.relation.expr = `typeId in [${dtTypeValue.map(
                        (item: any) => {
                          return `'${item?._id || item?.key || item}'`;
                        }
                      )}] and dbConfig.source in [${dbConfigTypeArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id']`;

                      //for fields
                      fieldFields.relation.expr = `typeId in [${dtTypeValue.map(
                        (item: any) => {
                          return `'${item?._id || item?.key || item}'`;
                        }
                      )}] and dbConfig.source eq '${
                        matchingType12.key
                      }' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                    } else {
                      //for resId
                      let callKey =
                        matchingType12?.key?.slice(0, -1) + 'types_id';
                      fieldId.relation.source = `${matchingType12.key}`;
                      fieldId.relation.expr = ``;

                      fieldExpr.relation.expr = `dbConfig.source in [${dbConfigTypeArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;

                      fieldFilters.relation.expr = `dbConfig.source in [${dbConfigTypeArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id']`;

                      //for fields
                      fieldFields.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                    }
                    console.log('$HARDCODE FIELDS FOUND MATCHING TYPE');
                  } else {
                    if (
                      matchingType12.relation != undefined &&
                      matchingType12.relation.source
                    ) {
                      let matchingRelationSource = this.commonService
                        .getNavbarFieldsData()
                        .find(
                          (obj) =>
                            obj['key'] == matchingType12?.relation?.source
                        );
                      console.log(
                        '$HARDCODE FIELDS FOUND MATCHING TYPE',
                        matchingRelationSource
                      );
                      if (
                        matchingRelationSource &&
                        matchingRelationSource.dbConfig?.collectionType
                      ) {
                        //for resource type
                        fieldDType.edit.isEditable = true;
                        fieldFilters.edit.isEditable = true;
                        fieldDType.relation.source =
                          matchingRelationSource.key?.slice(0, -1) + 'types';

                        let dbConfigTypeArray = [matchingType12.key];
                        for (let dType of dtTypeValue) {
                          dbConfigTypeArray.push(dType + '_pd');
                        }

                        if (dtTypeValue.length > 0) {
                          //for resId
                          let callKey =
                            matchingRelationSource?.key?.slice(0, -1) +
                            'types_id';
                          fieldId.relation.source = `${matchingRelationSource.key}`;
                          fieldId.relation.expr = `${callKey} in [${dtTypeValue.map(
                            (item: any) => {
                              return `'${item?._id || item?.key || item}'`;
                            }
                          )}]`;

                          //for expr
                          fieldExpr.relation.expr = `typeId in ['00000000'] and dbConfig.source in ['${matchingRelationSource.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true`;

                          //for filters
                          fieldFilters.relation.expr = `typeId in [${dtTypeValue.map(
                            (item: any) => {
                              return `'${item?._id || item?.key || item}'`;
                            }
                          )}] and dbConfig.source in [${dbConfigTypeArray
                            .filter((item: any) => item !== '')
                            .map(
                              (item: any) => `'${item}'`
                            )}] and key nin ['check','name','_id']`;

                          //for fields
                          fieldFields.relation.expr = `typeId in [${dtTypeValue.map(
                            (item: any) => {
                              return `'${item?._id || item?.key || item}'`;
                            }
                          )}] and dbConfig.source eq '${
                            matchingType12.key
                          }' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                        } else {
                          //for resId
                          let callKey =
                            matchingRelationSource?.key?.slice(0, -1) +
                            'types_id';
                          fieldId.relation.source = `${matchingRelationSource.key}`;
                          fieldId.relation.expr = ``;

                          //for expr
                          fieldExpr.relation.expr = `dbConfig.source in ['${matchingRelationSource.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;

                          //for filters
                          fieldFilters.relation.expr = `dbConfig.source in [${dbConfigTypeArray
                            .filter((item: any) => item !== '')
                            .map(
                              (item: any) => `'${item}'`
                            )}] and key nin ['check','name','_id']`;

                          //for fields
                          fieldFields.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                        }
                      } else {
                        fieldDType.edit.isEditable = false;

                        fieldDType.relation.source = 'fields';
                        fieldId.relation.source = `devices`;
                        fieldId.relation.expr = '';

                        //for filters
                        fieldExpr.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;

                        fieldFilters.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id']`;

                        fieldFields.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                      }
                    } else {
                      fieldDType.edit.isEditable = false;

                      fieldDType.relation.source = 'fields';
                      fieldId.relation.source = `devices`;
                      fieldId.relation.expr = '';

                      //for filters
                      fieldExpr.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                      fieldFilters.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id']`;
                    }
                  }

                  //for paramVal
                  if (matchingType12 && matchingType12.key == 'devices') {
                    fieldParams.edit.isEditable = true;
                    fieldDataType.edit.isEditable = true;
                  } else {
                    fieldParams.edit.isEditable = false;
                    fieldDataType.edit.isEditable = false;
                  }
                }
              } else {
                fieldDType.edit.isEditable = false;
                fieldFilters.edit.isEditable = false;
                fieldParams.edit.isEditable = false;
                fieldFields.edit.isEditable = false;
                fieldDataType.edit.isEditable = false;
                fieldDType.relation.source = 'fields';
                fieldId.relation.source = `devices`;
                fieldId.relation.expr = '';
              }
            }

            if (element.changed == 'dtType' && element.type == 'meterlog') {
              //THIS IS FOR FILTERS
              let fieldFilters = findObjectByKey(
                this.gridsterPolicy['body'],
                'filters'
              );

              //THIS IS FOR FIELDS
              let fieldFields = findObjectByKey(
                this.gridsterPolicy['body'],
                'fieldVal'
              );

              //THIS IS FOR params
              let fieldParams = findObjectByKey(
                this.gridsterPolicy['body'],
                'paramVal'
              );

              //THIS IS FOR DATATYPE
              let fieldExpr = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resExpr1'
              );

              //THIS IS FOR DATATYPE
              let fieldId = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resId1'
              );

              //do this if it is onchange
              if (element.action == 'change') {
                fieldFilters['1240'].fValue = '';
                fieldFilters.fValue = '';
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'filters',
                });
                this.data['filters'] = [];

                fieldExpr['1240'].fValue = '';
                fieldExpr.fValue = '';
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'resExpr1',
                });
                this.data['resExpr1'] = '';
                this.genericdata['resExpr1'] = '';

                fieldId['1240'].fValue = [];
                fieldId.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'resId1',
                });
                this.data['resId1'] = [];
                this.genericdata['resId1'] = [];

                fieldFields['1240'].fValue = [];
                fieldFields.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'fieldVal',
                });
                this.data['fieldVal'] = [];

                fieldParams['1240'].fValue = [];
                fieldParams.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'paramVal',
                });
                this.data['paramVal'] = [];

                let getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'reportfilters23'
                  ] || {};
                getNewFormValue['filters'] = '';
                this.commonService.setGlobalFormNewValue(
                  'reportfilters23',
                  getNewFormValue
                );
                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue['column'] ||
                  {};
                getNewFormValue['fieldVal'] = [];
                getNewFormValue['paramVal'] = [];
                this.commonService.setGlobalFormNewValue(
                  'column',
                  getNewFormValue
                );

                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'commonfilters'
                  ] || {};
                getNewFormValue['resExpr1'] = '';
                getNewFormValue['resId1'] = [];
                this.commonService.setGlobalFormNewValue(
                  'commonfilters',
                  getNewFormValue
                );
              }
              //---------------get reprtResSrc
              let reprtResSrc: any = '';
              let matchingId = '';
              let formValue = this.commonService.getGlobalFormValue();
              let newFormValue =
                formValue['newValue'].commonfilters.reprtResSrc;
              let oldFormValue =
                formValue['oldValue'].commonfilters.reprtResSrc;
              if (
                formValue['newValue'].commonfilters?.hasOwnProperty(
                  'reprtResSrc'
                )
              ) {
                matchingId = newFormValue;
              } else {
                matchingId = oldFormValue;
              }

              let matchingType12 = this.commonService
                .getNavbarFieldsData()
                .find((obj) => obj['_id'] == matchingId);

              if (matchingType12) {
                reprtResSrc = matchingType12.key;
              }
              //------------------------------------------------

              if (element.value && Array.isArray(element.value)) {
                let typeId = structuredClone(element.value);
                if (typeId.length > 0) typeId.push('00000000');

                let dbConfigTypeArray = [reprtResSrc];

                if (reprtResSrc == 'devices')
                  for (let dType of typeId) {
                    if (typeof dType == 'object') {
                      dbConfigTypeArray.push(dType['_id'] + '_pd');
                    } else {
                      dbConfigTypeArray.push(dType + '_pd');
                    }
                  }

                if (typeId.length > 0) {
                  //for resId
                  let callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  let sourceKey = matchingType12?.key;
                  if (matchingType12?.dbConfig?.collectionType) {
                    callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  } else {
                    let relationSource = matchingType12?.relation?.source;
                    sourceKey = relationSource;
                    callKey = relationSource?.slice(0, -1) + 'types_id';
                  }
                  fieldId.relation.source = `${sourceKey}`;
                  fieldId.relation.expr = `${callKey} in [${typeId.map(
                    (item: any) => {
                      return `'${item?._id || item?.key || item}'`;
                    }
                  )}]`;

                  if (matchingType12?.relation?.source) {
                    fieldExpr.relation.expr = `dbConfig.source in ['${matchingType12?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                  } else {
                    fieldExpr.relation.expr = `dbConfig.source in [${dbConfigTypeArray
                      .filter((item: any) => item !== '')
                      .map(
                        (item: any) => `'${item}'`
                      )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                  }

                  fieldFilters.relation.expr = `typeId in [${typeId.map(
                    (item: any) => {
                      return `'${item?._id || item?.key || item}'`;
                    }
                  )}] and dbConfig.source in [${dbConfigTypeArray
                    .filter((item: any) => item !== '')
                    .map(
                      (item: any) => `'${item}'`
                    )}] and key nin ['check','name','_id']`;

                  fieldFields.relation.expr = `typeId in [${typeId.map(
                    (item: any) => {
                      return `'${item?._id || item?.key || item}'`;
                    }
                  )}] and dbConfig.source eq '${reprtResSrc}' and key nin ['time','id'] and dbConfig.dbType eq 1`;
                } else {
                  //for resId
                  let callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  let sourceKey = matchingType12?.key;
                  if (matchingType12?.dbConfig?.collectionType) {
                    callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  } else {
                    let relationSource = matchingType12?.relation?.source;
                    sourceKey = relationSource;
                    callKey = relationSource?.slice(0, -1) + 'types_id';
                  }
                  fieldId.relation.source = `${sourceKey}`;
                  fieldId.relation.expr = ``;

                  if (matchingType12?.relation?.source) {
                    fieldExpr.relation.expr = `dbConfig.source in ['${matchingType12?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                  } else {
                    fieldExpr.relation.expr = `dbConfig.source in [${dbConfigTypeArray
                      .filter((item: any) => item !== '')
                      .map(
                        (item: any) => `'${item}'`
                      )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                  }

                  fieldFilters.relation.expr = `dbConfig.source in [${dbConfigTypeArray
                    .filter((item: any) => item !== '')
                    .map(
                      (item: any) => `'${item}'`
                    )}] and key nin ['check','name','_id']`;

                  fieldFields.relation.expr = `dbConfig.source eq '${reprtResSrc}' and key nin ['time','id'] and dbConfig.dbType eq 1`;
                }
              } else {
                //for resId
                let callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                let sourceKey = matchingType12?.key;
                if (matchingType12?.dbConfig?.collectionType) {
                  callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                } else {
                  let relationSource = matchingType12?.relation?.source;
                  sourceKey = relationSource;
                  callKey = relationSource?.slice(0, -1) + 'types_id';
                }
                fieldId.relation.source = `${sourceKey}`;
                fieldId.relation.expr = ``;

                fieldExpr.relation.expr = `dbConfig.source eq '${reprtResSrc}'and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;

                fieldFilters.relation.expr = `dbConfig.source eq '${reprtResSrc}' and key nin ['check','name','_id']`;

                fieldFields.relation.expr = `dbConfig.source eq '${reprtResSrc}' and key nin ['time','id'] and dbConfig.dbType eq 1`;
              }
            }

            if (element.changed == 'reprtResSrc' && element.type == 'matrix') {
              let resExpr1Fields = findObjectByKey(
                this.genericGridsterPolicy['body'],
                `isExpr1`
              );
              //THIS IS FOR FIELDDTYPE
              let fieldDType = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'dtType'
              );

              //THIS IS FOR FILTERS
              let fieldFilters = findObjectByKey(
                this.gridsterPolicy['body'],
                'filters'
              );

              //THIS IS FOR PARAMS
              let fieldParams = findObjectByKey(
                this.gridsterPolicy['body'],
                'paramVal'
              );

              //THIS IS FOR FIELDS
              let fieldFields = findObjectByKey(
                this.gridsterPolicy['body'],
                'fieldVal'
              );

              //THIS IS FOR ROWVALUES
              let fieldRowValues = findObjectByKey(
                this.gridsterPolicy['body'],
                'rowValues'
              );

              //THIS IS FOR COLUMNVALUES
              let fieldColumnValues = findObjectByKey(
                this.gridsterPolicy['body'],
                'columnValues'
              );

              //THIS IS FOR COLUMNVALUES
              let fieldOperation = findObjectByKey(
                this.gridsterPolicy['body'],
                'operation'
              );

              let fieldExpr = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resExpr1'
              );

              //THIS IS FOR DATATYPE
              let fieldId = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resId1'
              );

              //do this if it is onchange
              if (element.action == 'change') {
                fieldDType['1240'].fValue = [];
                fieldDType.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'dtType',
                });
                this.data['dtType'] = [];
                this.genericdata['dtType'] = [];

                fieldExpr['1240'].fValue = '';
                fieldExpr.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'resExpr1',
                });
                this.data['resExpr1'] = '';
                this.genericdata['resExpr1'] = '';

                fieldId['1240'].fValue = [];
                fieldId.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'resId1',
                });
                this.data['resId1'] = [];
                this.genericdata['resId1'] = [];
                fieldFilters['1240'].fValue = '';
                fieldFilters.fValue = '';
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'filters',
                });
                this.data['filters'] = '';

                fieldOperation['1240'].fValue = '';
                fieldOperation.fValue = '';
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'operation',
                });
                this.data['operation'] = '';

                fieldParams['1240'].fValue = [];
                fieldParams.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'paramVal',
                });
                this.data['paramVal'] = [];

                fieldFields['1240'].fValue = [];
                fieldFields.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'fieldVal',
                });
                this.data['fieldVal'] = [];

                resExpr1Fields['1240'].fValue = false;
                resExpr1Fields.fValue = false;
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: false,
                  key: 'isExpr1',
                });
                this.genericdata['isExpr1'] = false;

                fieldRowValues['1240'].fValue = [];
                fieldRowValues.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'rowValues',
                });
                this.data['rowValues'] = [];

                fieldColumnValues['1240'].fValue = [];
                fieldColumnValues.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'columnValues',
                });
                this.data['columnValues'] = [];

                //this is for resetting form values
                let getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'commonfilters'
                  ] || {};
                getNewFormValue['dtType'] = [];
                getNewFormValue['resExpr1'] = '';
                getNewFormValue['resId1'] = [];
                getNewFormValue['isExpr1'] = false;
                this.commonService.setGlobalFormNewValue(
                  'commonfilters',
                  getNewFormValue
                );

                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'filtersform123'
                  ] || {};
                getNewFormValue['filters'] = '';
                getNewFormValue['operation'] = '';
                this.commonService.setGlobalFormNewValue(
                  'filtersform123',
                  getNewFormValue
                );
                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'columns123'
                  ] || {};
                getNewFormValue['columnValues'] = [];
                this.commonService.setGlobalFormNewValue(
                  'columns123',
                  getNewFormValue
                );
                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue['rows123'] ||
                  {};
                getNewFormValue['rowValues'] = [];
                this.commonService.setGlobalFormNewValue(
                  'rows123',
                  getNewFormValue
                );
                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'values123'
                  ] || {};
                getNewFormValue['paramVal'] = [];
                getNewFormValue['fieldVal'] = [];
                this.commonService.setGlobalFormNewValue(
                  'values123',
                  getNewFormValue
                );
              }

              if (element.value) {
                fieldDType.edit.isEditable = true;
                // fieldFilters.edit.isEditable = true;
                // fieldFields.edit.isEditable = true;

                let matchingType12 = this.commonService
                  .getNavbarFieldsData()
                  .find((obj) => obj['_id'] == element.value);

                if (matchingType12) {
                  console.log(
                    '$HARDCODE AFFECTED matching type12',
                    matchingType12
                  );

                  //---------------get dtType
                  let dtTypeValue = [];
                  let formValue = this.commonService.getGlobalFormValue();
                  let newFormValue = formValue['newValue'].commonfilters.dtType;
                  let oldFormValue = formValue['oldValue'].commonfilters.dtType;

                  if (
                    formValue['newValue'].commonfilters?.hasOwnProperty(
                      'dtType'
                    )
                  ) {
                    dtTypeValue = newFormValue;
                    if (dtTypeValue.length > 0) dtTypeValue.push('00000000');
                  } else if (oldFormValue) {
                    if (oldFormValue.length > 0) dtTypeValue = ['00000000'];
                    for (let val of oldFormValue) {
                      if (val['_id']) {
                        dtTypeValue.push(val['_id']);
                      } else if (typeof val != 'object') {
                        dtTypeValue.push(val);
                      }
                    }
                  }
                  //------------------------------------------------

                  if (matchingType12.dbConfig?.collectionType) {
                    //for resource type
                    fieldDType.edit.isEditable = true;
                    // fieldFilters.edit.isEditable = true;
                    fieldDType.relation.source =
                      matchingType12.key?.slice(0, -1) + 'types';

                    let dbConfigSourceArray = [matchingType12.key];
                    for (let dType of dtTypeValue) {
                      dbConfigSourceArray.push(dType + '_pd');
                    }

                    if (dtTypeValue.length > 0) {
                      //for resId
                      let callKey =
                        matchingType12?.key?.slice(0, -1) + 'types_id';
                      fieldId.relation.source = `${matchingType12.key}`;
                      fieldId.relation.expr = `${callKey} in [${dtTypeValue.map(
                        (item: any) => {
                          return `'${item?._id || item?.key || item}'`;
                        }
                      )}]`;

                      //forExpr
                      fieldExpr.relation.expr = `dbConfig.source in [${dbConfigSourceArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id','resId','rId'] and create.canStore eq true and typeId in ['00000000']`;
                      //for filters
                      fieldFilters.relation.expr = `typeId in [${dtTypeValue.map(
                        (item: any) => {
                          return `'${item?._id || item?.key || item}'`;
                        }
                      )}] and dbConfig.source in [${dbConfigSourceArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id']`;

                      //for fields
                      fieldFields.relation.expr = `typeId in [${dtTypeValue.map(
                        (item: any) => {
                          return `'${item?._id || item?.key || item}'`;
                        }
                      )}] and dbConfig.source eq '${
                        matchingType12.key
                      }' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                    } else {
                      //for resId
                      let callKey =
                        matchingType12?.key?.slice(0, -1) + 'types_id';
                      fieldId.relation.source = `${matchingType12.key}`;
                      fieldId.relation.expr = ``;

                      fieldExpr.relation.expr = `dbConfig.source in [${dbConfigSourceArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                      //for filters
                      fieldFilters.relation.expr = `dbConfig.source in [${dbConfigSourceArray
                        .filter((item: any) => item !== '')
                        .map(
                          (item: any) => `'${item}'`
                        )}] and key nin ['check','name','_id']`;

                      //for fields
                      fieldFields.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                    }
                    console.log('$HARDCODE FIELDS FOUND MATCHING TYPE');
                  } else {
                    if (
                      matchingType12.relation != undefined &&
                      matchingType12.relation.source
                    ) {
                      let matchingRelationSource = this.commonService
                        .getNavbarFieldsData()
                        .find(
                          (obj) =>
                            obj['key'] == matchingType12?.relation?.source
                        );
                      console.log(
                        '$HARDCODE FIELDS FOUND MATCHING TYPE',
                        matchingRelationSource
                      );
                      if (
                        matchingRelationSource &&
                        matchingRelationSource.dbConfig?.collectionType
                      ) {
                        //for resource type
                        fieldDType.edit.isEditable = true;
                        // fieldFilters.edit.isEditable = true;
                        fieldDType.relation.source =
                          matchingRelationSource.key?.slice(0, -1) + 'types';

                        let dbConfigSourceArray = [matchingType12.key];
                        for (let dType of dtTypeValue) {
                          dbConfigSourceArray.push(dType + '_pd');
                        }

                        if (dtTypeValue.length > 0) {
                          //for resId
                          let callKey =
                            matchingRelationSource?.key?.slice(0, -1) +
                            'types_id';
                          fieldId.relation.source = `${matchingRelationSource.key}`;
                          fieldId.relation.expr = `${callKey} in [${dtTypeValue.map(
                            (item: any) => {
                              return `'${item?._id || item?.key || item}'`;
                            }
                          )}]`;

                          //for expr
                          fieldExpr.relation.expr = `dbConfig.source in ['${matchingRelationSource.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;

                          //for filters
                          fieldFilters.relation.expr = `typeId in [${dtTypeValue.map(
                            (item: any) => {
                              return `'${item?._id || item?.key || item}'`;
                            }
                          )}] and dbConfig.source in [${dbConfigSourceArray
                            .filter((item: any) => item !== '')
                            .map(
                              (item: any) => `'${item}'`
                            )}] and key nin ['check','name','_id']`;

                          //for fields
                          fieldFields.relation.expr = `typeId in [${dtTypeValue.map(
                            (item: any) => {
                              return `'${item?._id || item?.key || item}'`;
                            }
                          )}] and dbConfig.source eq '${
                            matchingType12.key
                          }' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                        } else {
                          //for resId
                          let callKey =
                            matchingRelationSource?.key?.slice(0, -1) +
                            'types_id';
                          fieldId.relation.source = `${matchingRelationSource.key}`;
                          fieldId.relation.expr = ``;

                          //for expr
                          fieldExpr.relation.expr = `dbConfig.source in ['${matchingRelationSource.key}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;

                          //for filters
                          fieldFilters.relation.expr = `dbConfig.source in [${dbConfigSourceArray
                            .filter((item: any) => item !== '')
                            .map(
                              (item: any) => `'${item}'`
                            )}] and key nin ['check','name','_id']`;

                          //for fields
                          fieldFields.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                        }
                      } else {
                        fieldDType.edit.isEditable = false;
                        fieldDType.relation.source = 'fields';
                        fieldId.relation.source = `devices`;
                        fieldId.relation.expr = '';

                        //for filters
                        fieldExpr.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;

                        fieldFilters.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id']`;

                        fieldFields.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['id','time'] and dbConfig.dbType eq 1`;
                      }
                    } else {
                      fieldDType.edit.isEditable = false;

                      fieldDType.relation.source = 'fields';
                      fieldId.relation.source = `devices`;
                      fieldId.relation.expr = '';

                      //for filters
                      fieldExpr.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                      fieldFilters.relation.expr = `dbConfig.source eq '${matchingType12.key}' and key nin ['check','name','_id']`;
                    }
                  }

                  //for paramVal
                  if (
                    matchingType12 &&
                    (matchingType12.key == 'devices' ||
                      matchingType12.key == 'consumptions')
                  ) {
                    fieldParams.edit.isEditable = true;
                  } else {
                    fieldParams.edit.isEditable = false;
                  }

                  if (matchingType12 && matchingType12.key == 'devices') {
                    fieldOperation.edit.isEditable = true;
                  } else {
                    fieldOperation.edit.isEditable = false;
                  }
                  //for rowValue and columnValue
                  if (matchingType12 && matchingType12.key == 'devices') {
                    if (dtTypeValue.length > 0) {
                      fieldRowValues.relation.expr = `typeId in [${dtTypeValue.map(
                        (item: any) => {
                          return `'${item?._id || item?.key || item}'`;
                        }
                      )}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`;

                      fieldColumnValues.relation.expr = `typeId in [${dtTypeValue.map(
                        (item: any) => {
                          return `'${item?._id || item?.key || item}'`;
                        }
                      )}] and key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`;
                    } else {
                      fieldRowValues.relation.expr = `key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`;

                      fieldColumnValues.relation.expr = `key nin ['name','time','id'] and dbConfig.dbType eq 1 and create.canStore eq true`;
                    }
                  } else {
                    fieldColumnValues.relation.expr = `dbConfig.source eq '${matchingType12.key}' and create.canStore eq true`;
                    fieldRowValues.relation.expr = `dbConfig.source eq '${matchingType12.key}' and create.canStore eq true`;
                  }
                }
              } else {
                fieldDType.edit.isEditable = false;
                // fieldFilters.edit.isEditable = false;
                fieldParams.edit.isEditable = false;
                // fieldFields.edit.isEditable = false;
                fieldDType.relation.source = 'fields';
                fieldId.relation.source = `devices`;
                fieldId.relation.expr = '';
              }
            }

            if (element.changed == 'dtType' && element.type == 'matrix') {
              //THIS IS FOR FILTERS
              let fieldFilters = findObjectByKey(
                this.gridsterPolicy['body'],
                'filters'
              );

              //THIS IS FOR FIELDS
              let fieldFields = findObjectByKey(
                this.gridsterPolicy['body'],
                'fieldVal'
              );

              let fieldParams = findObjectByKey(
                this.gridsterPolicy['body'],
                'paramVal'
              );

              //THIS IS FOR DATATYPE
              let fieldExpr = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resExpr1'
              );

              //THIS IS FOR DATATYPE
              let fieldId = findObjectByKey(
                this.genericGridsterPolicy['body'],
                'resId1'
              );
              //THIS IS FOR ROWVALUES
              let fieldRowValues = findObjectByKey(
                this.gridsterPolicy['body'],
                'rowValues'
              );

              //THIS IS FOR COLUMNVALUES
              let fieldColumnValues = findObjectByKey(
                this.gridsterPolicy['body'],
                'columnValues'
              );

              //do this if it is onchange
              if (element.action == 'change') {
                fieldFilters['1240'].fValue = '';
                fieldFilters.fValue = '';
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'filters',
                });
                this.data['filters'] = '';

                fieldExpr['1240'].fValue = '';
                fieldExpr.fValue = '';
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: '',
                  key: 'resExpr1',
                });
                this.data['resExpr1'] = '';
                this.genericdata['resExpr1'] = '';

                fieldId['1240'].fValue = [];
                fieldId.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'resId1',
                });
                this.data['resId1'] = [];
                this.genericdata['resId1'] = [];

                fieldFields['1240'].fValue = [];
                fieldFields.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'fieldVal',
                });
                this.data['fieldVal'] = [];

                fieldParams['1240'].fValue = [];
                fieldParams.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'paramVal',
                });
                this.data['paramVal'] = [];

                //change only if selected source is of not consumptions
                // fieldRowValues['1240'].fValue = [];
                // fieldRowValues.fValue = [];
                // this.commonService.setHardCodeAffected({
                //   type: 'valuechange',
                //   value: [],
                //   key: 'rowValues',
                // });
                // this.data['rowValues'] = [];

                // //change only if selected source is of not consumptions
                // fieldColumnValues['1240'].fValue = [];
                // fieldColumnValues.fValue = [];
                // this.commonService.setHardCodeAffected({
                //   type: 'valuechange',
                //   value: [],
                //   key: 'columnValues',
                // });
                // this.data['columnValues'] = [];

                let getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'filtersform123'
                  ] || {};
                getNewFormValue['filters'] = '';
                this.commonService.setGlobalFormNewValue(
                  'filtersform123',
                  getNewFormValue
                );

                // getNewFormValue =
                //   this.commonService.getGlobalFormValue().newValue[
                //     'columns123'
                //   ] || {};
                // getNewFormValue['columnValues'] = [];
                // this.commonService.setGlobalFormNewValue(
                //   'columns123',
                //   getNewFormValue
                // );
                // getNewFormValue =
                //   this.commonService.getGlobalFormValue().newValue['rows123'] ||
                //   {};
                // getNewFormValue['rowValues'] = [];
                // this.commonService.setGlobalFormNewValue(
                //   'rows123',
                //   getNewFormValue
                // );
                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'values123'
                  ] || {};
                getNewFormValue['fieldVal'] = [];
                getNewFormValue['paramVal'] = [];
                this.commonService.setGlobalFormNewValue(
                  'values123',
                  getNewFormValue
                );

                getNewFormValue =
                  this.commonService.getGlobalFormValue().newValue[
                    'commonfilters'
                  ] || {};
                getNewFormValue['resExpr1'] = '';
                getNewFormValue['resId1'] = [];
                this.commonService.setGlobalFormNewValue(
                  'commonfilters',
                  getNewFormValue
                );
              }
              //---------------get reprtResSrc
              let reprtResSrc: any = '';
              let matchingId = '';
              let formValue = this.commonService.getGlobalFormValue();
              let newFormValue =
                formValue['newValue'].commonfilters.reprtResSrc;
              let oldFormValue =
                formValue['oldValue'].commonfilters.reprtResSrc;
              if (
                formValue['newValue'].commonfilters?.hasOwnProperty(
                  'reprtResSrc'
                )
              ) {
                matchingId = newFormValue;
              } else {
                matchingId = oldFormValue;
              }

              let matchingType12 = this.commonService
                .getNavbarFieldsData()
                .find((obj) => obj['_id'] == matchingId);

              if (matchingType12) {
                reprtResSrc = matchingType12.key;
              }
              //------------------------------------------------

              if (element.value && Array.isArray(element.value)) {
                let typeId = structuredClone(element.value);
                if (typeId.length > 0) typeId.push('00000000');

                let dbConfigSourceArray = [reprtResSrc];

                if (reprtResSrc == 'devices')
                  for (let dType of typeId) {
                    if (typeof dType == 'object') {
                      dbConfigSourceArray.push(dType['_id'] + '_pd');
                    } else {
                      dbConfigSourceArray.push(dType + '_pd');
                    }
                  }

                if (typeId.length > 0) {
                  //for resId
                  let callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  let sourceKey = matchingType12?.key;
                  let clearRows = true;
                  if (matchingType12?.dbConfig?.collectionType) {
                    callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  } else {
                    let relationSource = matchingType12?.relation?.source;
                    sourceKey = relationSource;
                    callKey = relationSource?.slice(0, -1) + 'types_id';

                    clearRows = false;
                  }

                  //clear rows and columns
                  if (clearRows && element.action == 'change') {
                    //change only if selected source is of not consumptions
                    fieldRowValues['1240'].fValue = [];
                    fieldRowValues.fValue = [];
                    this.commonService.setHardCodeAffected({
                      type: 'valuechange',
                      value: [],
                      key: 'rowValues',
                    });
                    this.data['rowValues'] = [];

                    //change only if selected source is of not consumptions
                    fieldColumnValues['1240'].fValue = [];
                    fieldColumnValues.fValue = [];
                    this.commonService.setHardCodeAffected({
                      type: 'valuechange',
                      value: [],
                      key: 'columnValues',
                    });
                    this.data['columnValues'] = [];

                    let getNewFormValue =
                      this.commonService.getGlobalFormValue().newValue[
                        'columns123'
                      ] || {};
                    getNewFormValue['columnValues'] = [];
                    this.commonService.setGlobalFormNewValue(
                      'columns123',
                      getNewFormValue
                    );
                    getNewFormValue =
                      this.commonService.getGlobalFormValue().newValue[
                        'rows123'
                      ] || {};
                    getNewFormValue['rowValues'] = [];
                    this.commonService.setGlobalFormNewValue(
                      'rows123',
                      getNewFormValue
                    );
                  }

                  fieldId.relation.source = `${sourceKey}`;
                  fieldId.relation.expr = `${callKey} in [${typeId.map(
                    (item: any) => {
                      return `'${item?._id || item?.key || item}'`;
                    }
                  )}]`;

                  if (matchingType12?.relation?.source) {
                    fieldExpr.relation.expr = `dbConfig.source in ['${matchingType12?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                  } else {
                    fieldExpr.relation.expr = `dbConfig.source in [${dbConfigSourceArray
                      .filter((item: any) => item !== '')
                      .map(
                        (item: any) => `'${item}'`
                      )}] and key nin ['check','name','_id','rId','resId']  and create.canStore eq true and typeId in ['00000000']`;
                  }

                  fieldFilters.relation.expr = `typeId in [${typeId.map(
                    (item: any) => {
                      return `'${item?._id || item?.key || item}'`;
                    }
                  )}] and dbConfig.source in [${dbConfigSourceArray
                    .filter((item: any) => item !== '')
                    .map(
                      (item: any) => `'${item}'`
                    )}] and key nin ['check','name','_id']`;

                  fieldFields.relation.expr = `typeId in [${typeId.map(
                    (item: any) => {
                      return `'${item?._id || item?.key || item}'`;
                    }
                  )}] and dbConfig.source eq '${reprtResSrc}' and key nin ['time','id'] and dbConfig.dbType eq 1`;
                } else {
                  //for resId
                  let callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  let sourceKey = matchingType12?.key;
                  if (matchingType12?.dbConfig?.collectionType) {
                    callKey = matchingType12?.key?.slice(0, -1) + 'types_id';
                  } else {
                    let relationSource = matchingType12?.relation?.source;
                    sourceKey = relationSource;
                    callKey = relationSource?.slice(0, -1) + 'types_id';
                  }
                  fieldId.relation.source = `${sourceKey}`;
                  fieldId.relation.expr = ``;

                  if (matchingType12?.relation?.source) {
                    fieldExpr.relation.expr = `dbConfig.source in ['${matchingType12?.relation?.source}'] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                  } else {
                    fieldExpr.relation.expr = `dbConfig.source in [${dbConfigSourceArray
                      .filter((item: any) => item !== '')
                      .map(
                        (item: any) => `'${item}'`
                      )}] and key nin ['check','name','_id','rId','resId'] and create.canStore eq true and typeId in ['00000000']`;
                  }

                  fieldFilters.relation.expr = `dbConfig.source in [${dbConfigSourceArray
                    .filter((item: any) => item !== '')
                    .map(
                      (item: any) => `'${item}'`
                    )}] and key nin ['check','name','_id']`;

                  fieldFields.relation.expr = `dbConfig.source eq '${reprtResSrc}' and key nin ['time','id'] and dbConfig.dbType eq 1`;
                }
                if (reprtResSrc && reprtResSrc == 'devices') {
                  if (typeId.length > 0) {
                    fieldColumnValues.relation.expr = `typeId in [${typeId.map(
                      (item: any) => {
                        return `'${item?._id || item?.key || item}'`;
                      }
                    )}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`;

                    fieldRowValues.relation.expr = `typeId in [${typeId.map(
                      (item: any) => {
                        return `'${item?._id || item?.key || item}'`;
                      }
                    )}] and key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`;
                  } else {
                    fieldColumnValues.relation.expr = `key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`;

                    fieldRowValues.relation.expr = `key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`;
                  }
                } else {
                  fieldColumnValues.relation.expr = `dbConfig.source eq '${reprtResSrc}' and create.canStore eq true`;
                  fieldRowValues.relation.expr = `dbConfig.source eq '${reprtResSrc}' and create.canStore eq true`;
                }
              } else {
                fieldFilters.relation.expr = `dbConfig.source eq '${reprtResSrc}' and key nin ['check','name','_id']`;

                fieldFields.relation.expr = `dbConfig.source eq '${reprtResSrc}' and key nin ['time','id'] and dbConfig.dbType eq 1`;

                if (reprtResSrc && reprtResSrc == 'devices') {
                  fieldRowValues.relation.expr = `key nin ['name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`;
                  fieldColumnValues.relation.expr = `key nin ['time','id','name'] and dbConfig.dbType eq 1 and fType nin [12] and create.canStore eq true`;
                } else {
                  fieldColumnValues.relation.expr = `dbConfig.source eq '${reprtResSrc}' and create.canStore eq true`;
                  fieldRowValues.relation.expr = `dbConfig.source eq '${reprtResSrc}' and create.canStore eq true`;
                }
              }
            }

            //this is for params
            if (
              element.changed == 'paramVal' &&
              (element.type == 'matrix' || element.type == 'meterlog') &&
              element.action == 'change'
            ) {
              let fieldFields = findObjectByKey(
                this.gridsterPolicy['body'],
                `fieldVal`
              );

              if (fieldFields) {
                fieldFields['1240'].fValue = [];
                fieldFields.fValue = [];
                this.commonService.setHardCodeAffected({
                  type: 'valuechange',
                  value: [],
                  key: 'fieldVal',
                });
                this.data['fieldVal'] = [];

                if (element.type == 'matrix') {
                  let getNewFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      'values123'
                    ] || {};
                  getNewFormValue['fieldVal'] = [];
                  this.commonService.setGlobalFormNewValue(
                    'values123',
                    getNewFormValue
                  );
                } else if (element.type == 'meterlog') {
                  let getNewFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      'column'
                    ] || {};
                  getNewFormValue['fieldVal'] = [];
                  this.commonService.setGlobalFormNewValue(
                    'column',
                    getNewFormValue
                  );
                }
              }
            }

            if (
              element.changed == 'isExpr1' &&
              (element.type == 'matrix' || element.type == 'meterlog') &&
              element.action == 'change'
            ) {
              let resExpr1Fields = findObjectByKey(
                this.genericGridsterPolicy['body'],
                `resExpr1`
              );
              let resIdField = findObjectByKey(
                this.genericGridsterPolicy['body'],
                `resId1`
              );
              if (element.value == null || element.value == undefined) {
                element.value = false;
              }
              if (resExpr1Fields) {
                resExpr1Fields.edit.isEditable = element.value;
                resExpr1Fields['1240'].edit.isEditable = element.value;
                if (!element.value) {
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: '',
                    key: `resExpr1`,
                  });
                }

                if (element.value == false) {
                  resExpr1Fields['1240'].fValue = '';
                  resExpr1Fields.fValue = '';
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: '',
                    key: 'resExpr1',
                  });
                  this.data['resExpr1'] = '';
                  this.genericdata['resExpr1'] = '';

                  let getNewFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      'commonfilters'
                    ] || {};
                  getNewFormValue['resExpr1'] = '';
                  this.commonService.setGlobalFormNewValue(
                    'commonfilters',
                    getNewFormValue
                  );
                }
              }
              if (resIdField) {
                resIdField.edit.isEditable = !element.value;
                resIdField['1240'].edit.isEditable = !element.value;

                if (element.value) {
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: [],
                    key: `resId1`,
                  });
                }

                if (element.value) {
                  resIdField['1240'].fValue = [];
                  resIdField.fValue = [];
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: [],
                    key: 'resId1',
                  });
                  this.data['resId1'] = [];
                  this.genericdata['resId1'] = [];

                  let getNewFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      'commonfilters'
                    ] || {};
                  getNewFormValue['resId1'] = [];
                  this.commonService.setGlobalFormNewValue(
                    'commonfilters',
                    getNewFormValue
                  );
                }
              }
              // resExpr1Fields = structuredClone(resExpr1Fields);
              console.log('$toggle ResExpr1 ', resExpr1Fields);
            } else if (
              element.changed == 'isExpr1' &&
              (element.type == 'matrix' || element.type == 'meterlog') &&
              element.action == 'load'
            ) {
              let resExpr1Fields = findObjectByKey(
                this.genericGridsterPolicy['body'],
                `resExpr1`
              );
              let resIdField = findObjectByKey(
                this.genericGridsterPolicy['body'],
                `resId1`
              );
              if (element.value == null || element.value == undefined) {
                element.value = false;
              }
              if (resExpr1Fields) {
                resExpr1Fields.edit.isEditable = element.value;
                resExpr1Fields['1240'].edit.isEditable = element.value;
              }
              if (resIdField) {
                resIdField.edit.isEditable = !element.value;
                resIdField['1240'].edit.isEditable = !element.value;
              }
              // resExpr1Fields = structuredClone(resExpr1Fields);
              console.log('$toggle ResExpr1 ', resExpr1Fields);
            }



            if (
              element.changed == 'datatype' &&
              (element.type == 'meterlog') &&
              element.action == 'change'
            ) {
              let paramValField = findObjectByKey(
                this.gridsterPolicy['body'],
                `paramVal`
              );
              // let resIdField = findObjectByKey(
              //   this.gridsterPolicy['body'],
              //   `resId1`
              // );
              if (element.value == null || element.value == undefined) {
                element.value = false;
              }
              if (paramValField) {
                paramValField.edit.isEditable = element.value;
                paramValField['1240'].edit.isEditable = element.value;
                if (!element.value) {
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: [],
                    key: `paramVal`,
                  });
                }

                if (element.value == false) {
                  paramValField['1240'].fValue = [];
                  paramValField.fValue = [];
                  this.commonService.setHardCodeAffected({
                    type: 'valuechange',
                    value: [],
                    key: 'paramVal',
                  });
                  this.data['paramVal'] = [];
                  // this.genericdata['paramVal'] = '';

                  let getNewFormValue =
                    this.commonService.getGlobalFormValue().newValue[
                      'reportfilters23'
                    ] || {};
                  getNewFormValue['paramVal'] = [];
                  this.commonService.setGlobalFormNewValue(
                    'reportfilters23',
                    getNewFormValue
                  );
                }
              }
              // if (resIdField) {
              //   resIdField.edit.isEditable = !element.value;
              //   resIdField['1240'].edit.isEditable = !element.value;

              //   if (element.value) {
              //     this.commonService.setHardCodeAffected({
              //       type: 'valuechange',
              //       value: [],
              //       key: `resId1`,
              //     });
              //   }

              //   if (element.value) {
              //     resIdField['1240'].fValue = [];
              //     resIdField.fValue = [];
              //     this.commonService.setHardCodeAffected({
              //       type: 'valuechange',
              //       value: [],
              //       key: 'resId1',
              //     });
              //     this.data['resId1'] = [];
              //     this.genericdata['resId1'] = [];

              //     let getNewFormValue =
              //       this.commonService.getGlobalFormValue().newValue[
              //         'commonfilters'
              //       ] || {};
              //     getNewFormValue['resId1'] = [];
              //     this.commonService.setGlobalFormNewValue(
              //       'commonfilters',
              //       getNewFormValue
              //     );
              //   }
              // }
              // paramValField = structuredClone(paramValField);
              console.log('$toggle paramVal ', paramValField);
            } else if (
              element.changed == 'datatype' &&
              ( element.type == 'meterlog') &&
              element.action == 'load'
            ) {
              let paramValField = findObjectByKey(
                this.gridsterPolicy['body'],
                `paramVal`
              );
              // let resIdField = findObjectByKey(
              //   this.gridsterPolicy['body'],
              //   `resId1`
              // );
              if (element.value == null || element.value == undefined) {
                element.value = false;
              }
              if (paramValField) {
                paramValField.edit.isEditable = element.value;
                paramValField['1240'].edit.isEditable = element.value;
              }
              // if (resIdField) {
              //   resIdField.edit.isEditable = !element.value;
              //   resIdField['1240'].edit.isEditable = !element.value;
              // }
              // paramValField = structuredClone(paramValField);
              console.log('$toggle paramVal ', paramValField);
            }
            



            function findKeyInObject(
              obj: any,
              key: string,
              maxDepth = 2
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
                      maxDepth - 1
                    );
                    if (found) {
                      return [foundValue, true];
                    }
                  }
                }
              }

              return [undefined, false]; // Key not found
            }
            // let formKey = FORM_KEYS_FOR_WIDGET_AFFECTED[element.type];
            // if (
            //   /^src\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type)
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );

            //   let typeId = [];

            //   let formValue = this.commonService.getGlobalFormValue();
            //   //get resid
            //   let [newFormValue, foundNew] = findKeyInObject(
            //     formValue['newValue'],
            //     `srcTyp${index}`
            //   );
            //   let [oldFOrmValue, foundOld] = findKeyInObject(
            //     formValue['oldValue'],
            //     `srcTyp${index}`
            //   );
            //   if (foundNew) {
            //     typeId = newFormValue;
            //   } else if (oldFOrmValue) {
            //     for (let val of oldFOrmValue) {
            //       if (val['_id']) {
            //         typeId.push(val['_id']);
            //       } else if (typeof val != 'object') {
            //         typeId.push(val);
            //       }
            //     }
            //   }

            //   let formKey = FORM_KEYS_FOR_WIDGET_AFFECTED[element.type];

            //   if (element.action == 'change') {
            //     //THIS CODE IS FOR CLEARING OF VALUES
            //     const affectedField: any = {
            //       [`srcTyp${index}`]: { value: [] },
            //       [`resExpr${index}`]: { value: '' },
            //       [`resId${index}`]: { value: [] },
            //       [`params${index}`]: { value: '' },
            //       [`groupBy${index}`]: { value: '' },
            //       [`flds${index}`]: { value: '' },
            //       [`isExpr${index}`]: { value: false },
            //     };
            //     const affectedKeys = Object.keys(affectedField);
            //     affectedKeys.forEach((key: string) => {
            //       let resId1Fields = findObjectByKey(
            //         this.gridsterPolicy['body'],
            //         key
            //       );
            //       if (resId1Fields) {
            //         resId1Fields['1240']['fValue'] = affectedField[key].value;
            //         resId1Fields['fValue'] = affectedField[key].value;
            //         resId1Fields['relation']['expr'] = '';
            //       }
            //       // console.log('Res id affected', resId1Fields);
            //       this.data[key] = affectedField[key].value;
            //       let getNewFormValue =
            //         this.commonService.getGlobalFormValue().newValue[
            //           `${formKey[index]}`
            //         ] || {};

            //       getNewFormValue[key] = affectedField[key].value;

            //       this.commonService.setGlobalFormNewValue(
            //         `${formKey[index]}`,
            //         getNewFormValue
            //       );
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: affectedField[key].value,
            //         key: key,
            //       });
            //     });

            //     // THIS CODE IS FOR CHANGING RELATION SOURCE OF RESOURCES
            //     let key = `resId${index}`;
            //     let value = '';
            //     let resId1Fields = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     let matchingType12 = this.commonService
            //       .getNavbarFieldsData()
            //       .find((obj) => obj['_id'] == element.value);

            //     resId1Fields.relation.source =
            //       matchingType12?.key == 'consumptions'
            //         ? 'devices'
            //         : matchingType12?.key;
            //     // console.log('$resId1 ', resId1Fields, matchingType12);

            //     //THIS CODE IS FOR CHANGING THE EDITABILITY OF SOURCE TYPE BASED ON COLLECTIONTYPE OF THE SELECTED SOURCE
            //     key = `srcTyp${index}`;
            //     let srcTypeField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     console.log(
            //       'Src change detected',
            //       srcTypeField,
            //       matchingType12
            //     );
            //     if (
            //       srcTypeField != undefined &&
            //       matchingType12 != undefined &&
            //       matchingType12.key !== 'consumptions'
            //     ) {
            //       srcTypeField.edit.isEditable =
            //         matchingType12['dbConfig']?.['collectionType'];
            //       srcTypeField.relation.source =
            //         matchingType12?.key?.slice(0, -1) + 'types';
            //       // srcTypeField['1240'].edit.isEditable =
            //       //   matchingType12['dbConfig']?.['collectionType'];
            //     } else if (
            //       srcTypeField &&
            //       matchingType12 &&
            //       matchingType12.key == 'consumptions'
            //     ) {
            //       srcTypeField.edit.isEditable = true;
            //       srcTypeField.relation.source = 'devicetypes_id';
            //       // console.log("This is the editable value of source type dropdown", structuredClone(matchingType12),structuredClone(element),structuredClone(srcTypeField))
            //     } else if (element.value == null) {
            //       srcTypeField.edit.isEditable = false;
            //       srcTypeField['1240'].edit.isEditable = false;
            //     }
            //     let getNewFormValue =
            //       this.commonService.getGlobalFormValue().newValue[
            //         `${formKey[index]}`
            //       ] || {};
            //     getNewFormValue[`srcTyp${index}`] = [];

            //     this.commonService.setGlobalFormNewValue(
            //       `${formKey[index]}`,
            //       getNewFormValue
            //     );
            //     key = `resExpr${index}`;
            //     let resExprField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     // if (element.value) {
            //     // resExprField['dbConfig']['source'] = matchingType12?.key;

            //     if (typeId && Array.isArray(typeId) && typeId.length > 0) {
            //       console.log(
            //         'Adding relation expression',
            //         resExprField,
            //         matchingType12
            //       );
            //       resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
            //       if (
            //         matchingType12 &&
            //         matchingType12['dbConfig']?.['collectionType']
            //       ) {
            //         resExprField.relation.expr += ` and typeId in [${typeId?.map(
            //           (item: any) => {
            //             return `'${item?._id || item?.key || item}'`;
            //           }
            //         )}]`;
            //       }
            //     } else {
            //       resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
            //     }
            //     // }
            //   } else if (element.action == 'load') {
            //     const affectedField: any = {
            //       [`srcTyp${index}`]: { value: [] },
            //       [`resExpr${index}`]: { value: '' },
            //       [`resId${index}`]: { value: [] },
            //       [`params${index}`]: { value: '' },
            //       [`groupBy${index}`]: { value: '' },
            //       [`flds${index}`]: { value: '' },
            //       [`isExpr${index}`]: { value: false },
            //     };
            //     const affectedKeys = Object.keys(affectedField);
            //     affectedKeys.forEach((key: string) => {
            //       let resId1Fields = findObjectByKey(
            //         this.gridsterPolicy['body'],
            //         key
            //       );
            //       // if (element.value == undefined) {
            //       //   resId1Fields.edit.isEditable = false;
            //       //   resId1Fields['1240'].edit.isEditable = false;
            //       // }
            //     });
            //     let key = `srcTyp${index}`;
            //     let srcTypeField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     let matchingType12;
            //     // if(srcField){
            //     matchingType12 = this.commonService
            //       .getNavbarFieldsData()
            //       .find((obj) => obj['_id'] == element.value);

            //     // }
            //     if (srcTypeField && matchingType12 && element.value != null) {
            //       if (
            //         srcTypeField &&
            //         matchingType12 &&
            //         matchingType12.key !== 'consumptions'
            //       ) {
            //         srcTypeField.edit.isEditable =
            //           matchingType12['dbConfig']?.['collectionType'];
            //         srcTypeField['1240'].edit.isEditable =
            //           matchingType12['dbConfig']?.['collectionType'];
            //         srcTypeField.relation.source =
            //           matchingType12?.key?.slice(0, -1) + 'types';
            //         // srcTypeField['1240'].edit.isEditable =
            //         //   matchingType12['dbConfig']?.['collectionType'];
            //       } else if (
            //         srcTypeField &&
            //         matchingType12 &&
            //         matchingType12.key == 'consumptions'
            //       ) {
            //         srcTypeField.edit.isEditable = true;
            //         srcTypeField['1240'].edit.isEditable = true;
            //         srcTypeField.relation.source = 'devicetypes';
            //       }
            //       // srcTypeField.edit.isEditable =
            //       //   matchingType12['dbConfig']?.['collectionType'];
            //       // srcTypeField['1240'].edit.isEditable =
            //       //   matchingType12['dbConfig']?.['collectionType'];
            //     } else if (element.value == null) {
            //       srcTypeField.edit.isEditable = false;
            //       srcTypeField['1240'].edit.isEditable = false;
            //     }
            //     key = `resExpr${index}`;
            //     let resExprField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     // resExprField['dbConfig']['source'] = matchingType12?.key;
            //     key = `resId${index}`;
            //     let value = '';
            //     let resId1Fields = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     resId1Fields.relation.source =
            //       matchingType12?.key == 'consumptions'
            //         ? 'devices'
            //         : matchingType12?.key;

            //     if (typeId && Array.isArray(typeId) && typeId.length > 0) {
            //       resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
            //       if (
            //         matchingType12 &&
            //         matchingType12['dbConfig']?.['collectionType']
            //       ) {
            //         resExprField.relation.expr += ` and typeId in [${typeId?.map(
            //           (item: any) => {
            //             return `'${item?._id || item?.key || item}'`;
            //           }
            //         )}]`;
            //       }
            //     } else {
            //       resExprField.relation.expr = `dbConfig.source in ['${matchingType12?.key}'] and key nin ['check','name','_id']`;
            //     }
            //   }
            // } else if (
            //   /^srcTyp\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type) &&
            //   element.action == 'change'
            // ) {
            //   let src = '';
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );
            //   let formValue = this.commonService.getGlobalFormValue();
            //   //get resid
            //   let [newFormValue, foundNew] = findKeyInObject(
            //     formValue['newValue'],
            //     `src${index}`
            //   );
            //   let [oldFOrmValue, foundOld] = findKeyInObject(
            //     formValue['oldValue'],
            //     `src${index}`
            //   );
            //   if (foundNew) {
            //     src = newFormValue;
            //   } else if (oldFOrmValue) {
            //     src = oldFOrmValue;
            //   }
            //   let matchingType12 = this.commonService
            //     .getNavbarFieldsData()
            //     .find((obj) => obj['_id'] == src);

            //   let key = `resId${index}`;
            //   let value = '';
            //   let resId1Fields = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     key
            //   );
            //   this.commonService.setHardCodeAffected({
            //     type: 'valuechange',
            //     value: [],
            //     key: key,
            //   });
            //   let callKey =
            //     matchingType12?.key == 'consumptions'
            //       ? 'devicetypes_id'
            //       : matchingType12?.key?.slice(0, -1) + 'types_id';
            //   if (
            //     matchingType12 &&
            //     matchingType12.key &&
            //     matchingType12['dbConfig']?.['collectionType'] &&
            //     callKey != undefined
            //   ) {
            //     resId1Fields.relation.expr = `${callKey} in [${element.value.map(
            //       (item: any) => {
            //         return `'${item?._id || item?.key || item}'`;
            //       }
            //     )}]`;
            //   }
            //   key = `resExpr${index}`;
            //   let resExprField = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     key
            //   );
            //   if (resExprField) {
            //     const ids = element.value.map(
            //       (item: any) => `'${item?._id || item?.key || item}'`
            //     );

            //     const sourceList =
            //       matchingType12?.key === 'consumptions'
            //         ? `['devices', ${element.value
            //             .map(
            //               (item: any) =>
            //                 `'${(item?._id || item?.key || item) + '_pd'}'`
            //             )
            //             .join(', ')}]`
            //         : `['${matchingType12?.key}']`;

            //     resExprField.relation.expr = `typeId in ['00000000', ${ids.join(
            //       ', '
            //     )}] and dbConfig.source in ${sourceList} and key nin ['check','name','_id']`;
            //   }

            //   console.log('resId1 ', resId1Fields);
            // } else if (
            //   /^srcTyp\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type) &&
            //   element.action == 'load'
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );
            //   let src = '';
            //   let formValue = this.commonService.getGlobalFormValue();
            //   //get resid
            //   let [newFormValue, foundNew] = findKeyInObject(
            //     formValue['newValue'],
            //     `src${index}`
            //   );
            //   let [oldFOrmValue, foundOld] = findKeyInObject(
            //     formValue['oldValue'],
            //     `src${index}`
            //   );
            //   if (foundNew) {
            //     src = newFormValue;
            //   } else if (oldFOrmValue) {
            //     src = oldFOrmValue;
            //   }
            //   let matchingType12 = this.commonService
            //     .getNavbarFieldsData()
            //     .find((obj) => obj['_id'] == src);
            //   let key = `resExpr${index}`;
            //   let resExprField = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     key
            //   );
            //   if (resExprField) {
            //     const ids = element?.value?.map(
            //       (item: any) => `'${item?._id || item?.key || item}'`
            //     );

            //     const sourceList =
            //       matchingType12?.key === 'consumptions'
            //         ? `['devices', ${element?.value
            //             .map(
            //               (item: any) =>
            //                 `'${(item?._id || item?.key || item) + '_pd'}'`
            //             )
            //             .join(', ')}]`
            //         : `['${matchingType12?.key}']`;

            //     resExprField.relation.expr = `typeId in ['00000000', ${ids?.join(
            //       ', '
            //     )}] and dbConfig.source in ${sourceList} and key nin ['check','name','_id']`;
            //   }
            //   key = `resId${index}`;
            //   let value = '';
            //   let resId1Fields = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     key
            //   );
            //   let callKey =
            //     matchingType12?.key == 'consumptions'
            //       ? 'devicetypes_id'
            //       : matchingType12?.key?.slice(0, -1) + 'types_id';
            //   if (
            //     matchingType12 &&
            //     matchingType12.key &&
            //     matchingType12.dbConfig?.collectionType &&
            //     callKey != undefined
            //   ) {
            //     resId1Fields.relation.expr = `${callKey} in [${element?.value?.map(
            //       (item: any) => {
            //         return `'${item?._id || item?.key || item}'`;
            //       }
            //     )}]`;
            //   }
            // } else if (
            //   /^isExpr\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type) &&
            //   element.action == 'change'
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );
            //   let resExpr1Fields = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     `resExpr${index}`
            //   );
            //   let resIdField = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     `resId${index}`
            //   );
            //   if (resExpr1Fields) {
            //     resExpr1Fields.edit.isEditable = element.value;
            //     resExpr1Fields['1240'].edit.isEditable = element.value;
            //     if (element.value == false) {
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: '',
            //         key: `resExpr${index}`,
            //       });
            //     }
            //   }
            //   if (resIdField) {
            //     resIdField.edit.isEditable = !element.value;
            //     resIdField['1240'].edit.isEditable = !element.value;
            //     if (element.value == true) {
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: [],
            //         key: `resId${index}`,
            //       });
            //     }
            //   }
            //   // resExpr1Fields = structuredClone(resExpr1Fields);
            //   console.log('$toggle ResExpr1 ', resExpr1Fields);
            // } else if (
            //   /^isExpr\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type) &&
            //   element.action == 'load'
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );
            //   let resExpr1Fields = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     `resExpr${index}`
            //   );
            //   let resIdField = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     `resId${index}`
            //   );
            //   if (resExpr1Fields) {
            //     resExpr1Fields.edit.isEditable = element.value;
            //     resExpr1Fields['1240'].edit.isEditable = element.value;
            //   }
            //   if (resIdField) {
            //     resIdField.edit.isEditable = !element.value;
            //     resIdField['1240'].edit.isEditable = !element.value;
            //   }
            //   // resExpr1Fields = structuredClone(resExpr1Fields);
            //   console.log('$toggle ResExpr1 ', resExpr1Fields);
            // } else if (
            //   /^params\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type) &&
            //   element.action == 'change'
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );

            //   let key = `flds${index}`;
            //   let value = '';
            //   let resId1Fields = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     key
            //   );
            //   resId1Fields['1240'].fValue = value;
            //   resId1Fields.fValue = value;

            //   this.data[key] = value;
            //   let getNewFormValue =
            //     this.commonService.getGlobalFormValue().newValue[
            //       `${formKey[index]}`
            //     ] || {};
            //   getNewFormValue[key] = value;
            //   // console.log("GET FORM KEY",formKey[index]);
            //   this.commonService.setGlobalFormNewValue(
            //     `${formKey[index]}`,
            //     getNewFormValue
            //   );
            //   this.commonService.setHardCodeAffected({
            //     type: 'valuechange',
            //     value: value,
            //     key: key,
            //   });
            // } else if (
            //   element.changed == 'timeRange' &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type) &&
            //   element.action == 'change'
            // ) {
            //   const time = getStartStopTime(element.value, 0);
            //   console.log('$hardcoe timerange value ', element, time);
            //   let key = 'interval1';
            //   let value = '';
            //   let resId1Fields = findObjectByKey(
            //     this.gridsterPolicy['body'],
            //     key
            //   );
            //   const options = structuredClone(
            //     filterTimeOptions(
            //       time['start'],
            //       time['stop'],
            //       resId1Fields.valueOptions
            //     )
            //   );
            //   // resId1Fields.valueOptions = options;
            //   console.log(
            //     'hardcoded time ',
            //     options,
            //     resId1Fields
            //     // this.gridsterPolicy['body']
            //   );

            //   this.commonService.setHardCodeAffected({
            //     type: 'valuechange',
            //     value: value,
            //     // valueOptions: options,
            //     key: key,
            //   });
            // } else if (
            //   /^showBaseline\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type)
            // ) {
            //   if (element.action == 'load') {
            //     let index = parseInt(
            //       (element.changed.match(/\d+$/) || [])[0],
            //       10
            //     );
            //     let key = `baselineType${index}`;
            //     let baseLineTypeField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     let baseLineValueField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `baselineValue${index}`
            //     );
            //     let baselineTypeValue = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `baselineType${index}`
            //     ).fValue;
            //     if (element.value == false || element.value == null) {
            //       baseLineTypeField.edit.isEditable = false;
            //       baseLineTypeField['1240'].edit.isEditable = false;
            //       if (baselineTypeValue == 'fixedvalue') {
            //         console.log(
            //           'This is the value of baseline type ',
            //           baselineTypeValue
            //         );
            //         baseLineValueField.edit.isEditable = true;
            //         baseLineValueField['1240'].edit.isEditable = true;
            //       } else {
            //         baseLineValueField.edit.isEditable = false;
            //         baseLineValueField['1240'].edit.isEditable = false;
            //       }
            //     } else {
            //       baseLineTypeField.edit.isEditable = true;
            //       baseLineTypeField['1240'].edit.isEditable = true;
            //       if (baselineTypeValue == 'fixedvalue') {
            //         console.log(
            //           'This is the value of baseline type ',
            //           baselineTypeValue
            //         );
            //         baseLineValueField.edit.isEditable = true;
            //         baseLineValueField['1240'].edit.isEditable = true;
            //       } else {
            //         baseLineValueField.edit.isEditable = false;
            //         baseLineValueField['1240'].edit.isEditable = false;
            //       }
            //     }
            //   } else if (element.action == 'change') {
            //     let index = parseInt(
            //       (element.changed.match(/\d+$/) || [])[0],
            //       10
            //     );
            //     let key = `baselineType${index}`;
            //     let baseLineTypeField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     let baseLineValueField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `baselineValue${index}`
            //     );
            //     let baselineTypeValue = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `baselineType${index}`
            //     ).fValue;
            //     if (element.value == false) {
            //       baseLineTypeField.edit.isEditable = false;
            //       baseLineTypeField['1240'].edit.isEditable = false;
            //       baseLineValueField.edit.isEditable = false;
            //       baseLineValueField['1240'].edit.isEditable = false;
            //       baseLineValueField.fValue = '';
            //       baseLineValueField['1240'].fValue = '';
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: null,
            //         key: `baselineType${index}`,
            //       });
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: '',
            //         key: `baselineValue${index}`,
            //       });
            //     } else {
            //       baseLineTypeField.edit.isEditable = true;
            //       baseLineTypeField['1240'].edit.isEditable = true;
            //       baseLineValueField.edit.isEditable = false;
            //       baseLineValueField['1240'].edit.isEditable = false;
            //     }
            //     baseLineTypeField = structuredClone(baseLineTypeField);
            //   }
            // } else if (
            //   /^baselineType\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type)
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );
            //   if (element.action == 'load') {
            //     let baseLineValueField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `baselineValue${index}`
            //     );
            //     if (element.value == 'fixedvalue') {
            //       baseLineValueField.edit.isEditable = true;
            //       baseLineValueField['1240'].edit.isEditable = true;
            //     } else {
            //       baseLineValueField.edit.isEditable = false;
            //       baseLineValueField['1240'].edit.isEditable = false;
            //     }
            //   } else if (element.action == 'change') {
            //     let baseLineValueField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `baselineValue${index}`
            //     );
            //     if (element.value == 'fixedvalue') {
            //       baseLineValueField.edit.isEditable = true;
            //       baseLineValueField['1240'].edit.isEditable = true;
            //     } else {
            //       baseLineValueField.edit.isEditable = false;
            //       baseLineValueField['1240'].edit.isEditable = false;
            //     }
            //   }
            // } else if (
            //   element.changed == 'mOp1' &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type)
            // ) {
            //   if (element.action == 'load') {
            //     let mOp2Field = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       'mOpApp1'
            //     );
            //     if (
            //       element.value != undefined &&
            //       element.value != null &&
            //       mOp2Field != undefined
            //     ) {
            //       mOp2Field.edit.isEditable = true;
            //       mOp2Field['1240'].edit.isEditable = true;
            //     } else if (mOp2Field) {
            //       mOp2Field.edit.isEditable = false;
            //       mOp2Field['1240'].edit.isEditable = false;
            //     }
            //   } else if (element.action == 'change') {
            //     let mOp2Field = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       'mOpApp1'
            //     );
            //     if (element.value && element.value != null && mOp2Field) {
            //       mOp2Field.edit.isEditable = true;
            //       mOp2Field['1240'].edit.isEditable = true;
            //     } else if (mOp2Field) {
            //       mOp2Field.edit.isEditable = false;
            //       mOp2Field['1240'].edit.isEditable = false;
            //       mOp2Field.fValue = null;
            //       mOp2Field['1240'].fValue = null;
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: null,
            //         key: `mOpApp1`,
            //       });
            //       let getNewFormValue =
            //         this.commonService.getGlobalFormValue().newValue[
            //           `timeconfigurationpieone`
            //         ] || {};
            //       getNewFormValue['mOpApp1'] = null;
            //       this.commonService.setGlobalFormNewValue(
            //         `timeconfigurationpieone`,
            //         getNewFormValue
            //       );
            //       // let oldFormValue=this.commonService.getGlobalFormValue().oldValue['timeconfigurationsgauge']||{}
            //       console.log('This is the getNewFormValue ', getNewFormValue);
            //     }
            //   }
            // } else if (
            //   /^flds\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type)
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );
            //   if (element.action == 'change') {
            //     let key = `groupBy${index}`;
            //     let value = '';
            //     let groupByField = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       key
            //     );
            //     console.log(
            //       'Groupby fields and changedKey',
            //       `listTable groupBy '${element.changedKey}'`,
            //       groupByField,
            //       element,
            //       groupByField && element?.changedKey != null,
            //       element.value == null
            //     );
            //     if (groupByField && element?.changedKey != null) {
            //       groupByField.fValue = `listTable groupBy '${element.changedKey}'`;
            //       groupByField[
            //         '1240'
            //       ].fValue = `listTable groupBy '${element.changedKey}'`;
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: `listTable groupBy '${element.changedKey}'`,
            //         // valueOptions: options,
            //         key: key,
            //       });
            //       let getNewFormValue =
            //         this.commonService.getGlobalFormValue().newValue[
            //           `timeconfigurationpieone`
            //         ] || {};
            //       getNewFormValue['mOpApp1'] = null;
            //       this.commonService.setGlobalFormNewValue(
            //         `timeconfigurationpieone`,
            //         getNewFormValue
            //       );
            //     }
            //     if (element.value == null) {
            //       groupByField.fValue = '';
            //       groupByField['1240'].fValue = '';
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: '',
            //         // valueOptions: options,
            //         key: key,
            //       });
            //     }
            //   }
            // } else if (
            //   /^showLabel\d+$/.test(element.changed) &&
            //   WIDGET_AFFECTED_KEYS.includes(element.type)
            // ) {
            //   let index = parseInt(
            //     (element.changed.match(/\d+$/) || [])[0],
            //     10
            //   );
            //   if (element.action == 'change') {
            //     let labelName = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `labelName${index}`
            //     );
            //     if (element.value == false) {
            //       labelName.edit.isEditable = false;
            //       labelName['1240'].edit.isEditable = false;
            //       labelName.fValue = '';
            //       labelName['1240'].fValue = '';
            //       console.log('This is the labelname affected code', labelName);
            //       this.commonService.setHardCodeAffected({
            //         type: 'valuechange',
            //         value: '',
            //         key: `labelName${index}`,
            //       });
            //     } else if (element.value == true) {
            //       labelName.edit.isEditable = true;
            //       labelName['1240'].edit.isEditable = true;
            //     }
            //   } else if ((element.action = 'load')) {
            //     let labelName = findObjectByKey(
            //       this.gridsterPolicy['body'],
            //       `labelName${index}`
            //     );
            //     // console.log("This is the labelName object",labelName,element)
            //     if (element.value == false || element.value == null) {
            //       labelName.edit.isEditable = false;
            //       labelName['1240'].edit.isEditable = false;
            //     } else if (element.value == true) {
            //       labelName.edit.isEditable = true;
            //       labelName['1240'].edit.isEditable = true;
            //     }
            //   }
            // }
            processWidgetAffecteds(
              element,
              this.gridsterPolicy,
              this.commonService,
              this.data
            );
            // console.log('BEFORE', structuredClone(this.gridsterPolicy['body']));

            // setTimeout(() => {
            //   this.restoreLayoutOfTypePolicy();

            //   console.log('BEFORE', structuredClone(this.gridsterPolicy['body']));
            // }, 1000);
          }
        });
        // field['1240'].isVisible = false;
      });

    this.viewMapRecordSubscription = this.commonService
      .getViewmapModeSubscription()
      .subscribe((data: boolean) => {
        if (!data && this.viewMapMode) {
          console.log('$viewmapRecordSubscription url ', this.route.url);
          let url = this.route.url;
          url = url.replace('detail', 'list');
          this.route.navigateByUrl(url);
        }
        this.viewMapMode = data;
      });

    this.commonViewMapSubscription = this.commonService
      .getCommonViewMapSubscription()
      .subscribe((data: any) => {
        if (data.hasOwnProperty('isCommon')) {
          if (this.viewMapTypes == undefined) {
            this.viewMapTypes.push([]);
            this.viewMapTypes.push([]);
          }
          this.viewMapTypes[0] = { _id: '00000000' };
          this.isGenericSelected = data.isCommon;
        }
        if (data.hasOwnProperty('id') && data.id != undefined) {
          if (this.viewMapTypes == undefined) {
            this.viewMapTypes.push([]);
            this.viewMapTypes.push([]);
          }
          this.viewMapTypes[1] = { _id: data.id };

          //giving error in case of magic mode change viewMap
          if (this.collectionId) this.getViewMap(data.id, false, true);
        }
      });

    // this.resourceId = this.route.url.split('/').at(-1) as string;
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        // console.log("Init of detail view")
        console.log('Activated trigger in params ', params);
        this.commonService.resetGlobalFormValue();
        clearTimeout(this.timeOutId);
        if (params['resourceType'] != undefined) {
          this.resourceType = params['resourceType'];
        }
        if (params['resourceId'] != undefined) {
          if (this.resourceId) {
            this.socketService.leaveRoom(
              this.collection + '_' + this.resourceId,
              this.socketConnected
            );
          }
          this.resourceId = params['resourceId'];

          this.commonService.setResourceID(this.resourceId);
        } else if (params['magic'] != 'true') {
          const url = this.route.url.replace('detail', 'list');
          console.log('Reeplacing url here!!!!', url);
          this.route.navigateByUrl(url);
        }

        if (params['collection'] != undefined) {
          this.collection = params['collection'];

          //!HARDCODE FOR WORKFLOW DETAIL VIEW
          if (this.collection == 'workflows') {
            this.isWorkflow = true;
          }
        }
        if (params['collectionId'] != undefined) {
          this.collectionId = params['collectionId'];
        }

        if (params['typeId'] != undefined) {
          this.typeId = params['typeId'];
        }

        if (params['tabId'] != undefined) {
          this.commonService.setPreviousUrl(params['tabId']);
        }

        if (
          this.route.url.includes('magic=true') &&
          this.commonService.getMagicModeAccess() == true
        ) {
          this.isMagicModeEnabled = true;
        } else {
          this.isMagicModeEnabled = false;
        }

        if (!this.isMagicModeEnabled) {
          let collectionFields = this.commonService.getNavbarFieldsData();
          const matchedObject = collectionFields.find(
            (item) => item._id === this.collectionId
          );
          console.log(
            'collectionField data',
            collectionFields,
            this.collectionId,
            matchedObject
          );
          // if(matchedObject && Object.keys(matchedObject).length>0 && matchedObject.realTimeUpdate){
          // this.socketConnected = this.socketService.connect(
          //   this.commonService,
          //   this.collection,
          //   this.resourceId,
          //   {},{},{},matchedObject?.realTimeUpdate
          // );
          this.socketConnected = this.socketService.getSocket();
          if (
            matchedObject &&
            Object.keys(matchedObject).length > 0 &&
            matchedObject.realTimeUpdate &&
            !this.isMagicModeEnabled
          ) {
            this.socketService.joinRoom(
              this.collection + '_' + this.resourceId,
              this.socketConnected
            );
            this.socketConnected = this.socketService.connect(
              this.commonService,
              this.collection,
              this.resourceId,
              {},
              {},
              {},
              matchedObject?.realTimeUpdate
            );
          }
          // }else{
          //   this.snackBar.openFromComponent(ToasterComponent,showAPIStatus([],'RealTimeUpdate is false, cannot connect socket','fetch socket'))
          // }
        }

        // console.log("Params key in detail view while setting navigation key",params['key'])
        if (params['key'] !== undefined) {
          this.navigationKey = params['key'];
          this.commonService.setNavigationKey(params['key']);
        }

        if (
          this.resourceId != undefined &&
          this.resourceId != 'addResource' &&
          this.resourceId != 'addRecord'
        ) {
          //only call if viewMap was blank
          this.getViewMap();
        }
        const viewMapModeEnabled = this.commonService.getViewMapMode();
        if (!this.isMagicModeEnabled || this.resourceId != undefined) {
          if (this.resourceId == 'addRecord') {
            this.getViewMap('00000000', true, false);
          } else if (this.resourceId == 'addResource') {
            const selectedElementData =
              this.commonService.getselectElementForAddResource();
            if (selectedElementData != null) {
              this.getViewMap('00000000', true, false, true);
              this.getViewMap(this.resourceType, false, false, true);
            } else {
              const qParams = this.activatedRoute.snapshot.queryParams;
              let developerMode = this.commonService.getDeveloperMode();
              let developerAccess = this.commonService.getDeveloperAccess();
              if (developerMode == true && developerAccess == false) {
                developerMode = false;
                this.commonService.setDeveloperModeSubscription(developerMode);
              }
              // console.log("routing to list view",this.navigationKey,qParams, developerMode,this.route)
              setTimeout(() => {
                this.route.navigate(['list'], {
                  queryParams: {
                    key: this.navigationKey,
                    collection: qParams['collection'],
                    developer: developerMode,
                    collectionId: qParams['collectionId'],
                    tabId: qParams['tabId'],
                    magic: this.isMagicModeEnabled
                      ? this.isMagicModeEnabled
                      : null,
                  },
                });
                console.log(
                  'routing to list view',
                  structuredClone(this.isMagicModeEnabled)
                );
              }, 100);
            }
          }
        } else if (viewMapModeEnabled) {
          console.log('$viewMapModeEnabled');
          const isGeneric = this.typeId == '00000000';
          this.getViewMap(this.typeId, false);
        }
        const navbarPolicy = this.commonService.getNavbarPolicy();
        if (!!navbarPolicy && !!navbarPolicy['body']) {
          const navbarPolicyBody = navbarPolicy['body'];
          Object.keys(navbarPolicyBody).forEach((navPolicyBody) => {
            if (navbarPolicyBody[navPolicyBody].key == this.navigationKey) {
              this.collectionType = navbarPolicyBody[navPolicyBody].dbConfig
                ?.collectionType as boolean;
              if (
                this.collection == 'workflows' &&
                this.resourceId != 'addRecord'
              ) {
                this.collectionType = true;
              }
            }
          });
        }
      }
    );

    this.getTriggerGetViewMapSubscription = this.commonService
      .getTriggerGetViewMap()
      .subscribe((data: any) => {
        if (data.length > 0) {
          this.viewMapTypes = data;
          let currentDataArray: any = [];
          //this extra logic is to avoid unnecessary API calls
          data.forEach((dataPoint: any) => {
            currentDataArray.push(dataPoint._id);
          });

          if (
            JSON.stringify(currentDataArray) !=
            JSON.stringify(this.viewMapDataArray)
          ) {
            console.log('trigger getViewMap', data);
            this.viewMapDataArray = currentDataArray;
            let developerMode = this.commonService.getDeveloperMode();
            let developerAccess = this.commonService.getDeveloperAccess();
            if (developerMode == true && developerAccess == false) {
              developerMode = false;
              this.commonService.setDeveloperModeSubscription(developerMode);
            }
            const viewMapModeEnabled = this.commonService.getViewMapMode();
            if (this.resourceId == undefined && !viewMapModeEnabled) {
              if (!this.collection.includes('workflows'))
                this.getViewMap(data[0]._id, true);
              if (data[1] !== undefined) {
                this.getViewMap(data[1]._id, false);
              }
              if (data.length == 1 && this.collection != 'workflows') {
                // !DOING THIS FOR TIME BEING
                this.noViewMapFound = true;
              }
            } else {
              this.getViewMap(this.typeId, false);
            }
          } else {
          }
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
          let foundInGeneric = true;
          const unflattenData: any = unflattenObject(element.data);
          for (let field of this.genericFields) {
            if (field._id == element.data._id) {
              foundInGeneric = true;
              let dataKeys = Object.keys(unflattenData);
              for (let dataKey of dataKeys) {
                if (
                  typeof unflattenData[dataKey] === 'object' &&
                  !Array.isArray(unflattenData[dataKey])
                ) {
                  for (let objDataKey of Object.keys(unflattenData[dataKey])) {
                    field[dataKey][objDataKey] =
                      unflattenData[dataKey][objDataKey];
                  }
                } else {
                  field[dataKey] = unflattenData[dataKey];
                }
              }
            }
          }

          if (this.fields) {
            for (let field of this.fields) {
              if (field._id == element.data._id) {
                foundInGeneric = false;
                let dataKeys = Object.keys(unflattenData);
                for (let dataKey of dataKeys) {
                  if (
                    typeof unflattenData[dataKey] === 'object' &&
                    !Array.isArray(unflattenData[dataKey])
                  ) {
                    for (let objDataKey of Object.keys(
                      unflattenData[dataKey]
                    )) {
                      field[dataKey][objDataKey] =
                        unflattenData[dataKey][objDataKey];
                    }
                  } else {
                    field[dataKey] = unflattenData[dataKey];
                  }
                }
              }
            }
          }

          if (foundInGeneric) {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });

            //extra conditions to avoid tab overlap
            let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
            let currentY = 0;
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 104) {
                let layout =
                  this.genericGridsterPolicy['body'][key]?.[1240]?.layout?.rows;
                currentY += layout;
              }
            }
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 101) {
                let tab = this.genericGridsterPolicy['body'][key];
                tab['1240'].layout.y = currentY;
              }
            }
          } else {
            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
          }
        }

        if (
          element.type == 'fieldView' ||
          element.type == 'form_global_fieldviews' ||
          element.type == 'form_fieldviews'
        ) {
          let foundInGeneric = true;
          for (let fieldView of this.genericFieldViews) {
            if (fieldView._id == element.data._id) {
              foundInGeneric = true;
              if (fieldView.view) fieldView.view = element.data.view;
            }
          }

          if (this.fieldViews) {
            for (let fieldView of this.fieldViews) {
              if (fieldView._id == element.data._id) {
                foundInGeneric = false;
                if (fieldView.view) fieldView.view = element.data.view;
              }
            }
          }

          if (foundInGeneric) {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });
            //extra conditions to avoid tab overlap
            let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
            let currentY = 0;
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 104) {
                let layout =
                  this.genericGridsterPolicy['body'][key]?.[1240]?.layout?.rows;
                currentY += layout;
              }
            }
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 101) {
                let tab = this.genericGridsterPolicy['body'][key];
                tab['1240'].layout.y = currentY;
              }
            }
          } else {
            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
          }
        }

        if (element.type == 'reorder') {
          let foundInGeneric = undefined;
          for (let fieldView of this.genericFieldViews) {
            for (let fieldViewUpdated of element.data.update) {
              if (fieldView._id == fieldViewUpdated.data._id) {
                foundInGeneric = true;
                if (fieldView.view) {
                  fieldView.view = fieldViewUpdated.data.view;
                }
              }
            }
          }

          if (this.fieldViews) {
            for (let fieldView of this.fieldViews) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  foundInGeneric = false;
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          if (foundInGeneric == true) {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });

            //extra conditions to avoid tab overlap
            let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
            let currentY = 0;
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 104) {
                let layout =
                  this.genericGridsterPolicy['body'][key]?.[1240]?.layout?.rows;
                currentY += layout;
              }
            }
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 101) {
                let tab = this.genericGridsterPolicy['body'][key];
                tab['1240'].layout.y = currentY;
              }
            }
          } else if (foundInGeneric == false) {
            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
          } else {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );
            const isMagicEnabled = this.commonService.getMagicMode();
            const containerArrayGeneric = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            containerArrayGeneric.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });

            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
          }
        }

        if (element.type == 'create') {
          let viewMap = element.data.viewMap;

          if (viewMap._id == this.entireCommonViewMap._id) {
            this.genericGridsterPolicy['body'] = structuredClone(
              viewMap.view.body
            );
            //push field and fieldViews
            if (this.genericFields) {
              let createdFields = element.data.field;
              for (let fields of createdFields) {
                this.genericFields.push(fields.data);
              }
            }

            if (this.genericFieldViews) {
              let createdFieldViews = element.data.fieldViews;
              for (let fieldViews of createdFieldViews) {
                this.genericFieldViews.push(fieldViews.data);
              }
            }
          } else {
            this.gridsterPolicy['body'] = structuredClone(viewMap.view.body);
            //push field and fieldViews
            if (this.fields) {
              let createdFields = element.data.field;
              for (let fields of createdFields) {
                this.fields.push(fields.data);
              }
            }

            if (this.fieldViews) {
              let createdFieldViews = element.data.fieldViews;
              for (let fieldViews of createdFieldViews) {
                this.fieldViews.push(fieldViews.data);
              }
            }
          }
          let foundInGeneric = undefined;
          for (let fieldView of this.genericFieldViews) {
            for (let fieldViewUpdated of element.data.update) {
              if (fieldView._id == fieldViewUpdated.data._id) {
                foundInGeneric = true;
                if (fieldView.view) {
                  fieldView.view = fieldViewUpdated.data.view;
                }
              }
            }
          }

          if (this.fieldViews) {
            for (let fieldView of this.fieldViews) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  foundInGeneric = false;
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          console.log('found in generic', foundInGeneric);

          if (foundInGeneric == true) {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });

            //extra conditions to avoid tab overlap
            let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
            let currentY = 0;
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 104) {
                let layout =
                  this.genericGridsterPolicy['body'][key]?.[1240]?.layout?.rows;
                currentY += layout;
              }
            }
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 101) {
                let tab = this.genericGridsterPolicy['body'][key];
                tab['1240'].layout.y = currentY;
              }
            }
          } else if (foundInGeneric == false) {
            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;
            });
          } else {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );
            const isMagicEnabled = this.commonService.getMagicMode();
            const containerArrayGeneric = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            containerArrayGeneric.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });

            //extra conditions to avoid tab overlap
            let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
            let currentY = 0;
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 104) {
                let layout =
                  this.genericGridsterPolicy['body'][key]?.[1240]?.layout?.rows;
                currentY += layout;
              }
            }
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 101) {
                let tab = this.genericGridsterPolicy['body'][key];
                tab['1240'].layout.y = currentY;
              }
            }

            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
          }
        }

        if (element.type == 'delete') {
          let viewMap = element.data.viewMap;

          if (viewMap._id == this.entireCommonViewMap._id) {
            this.genericGridsterPolicy['body'] = structuredClone(
              viewMap.view.body
            );
          } else {
            this.gridsterPolicy['body'] = structuredClone(viewMap.view.body);
          }
          let foundInGeneric = undefined;
          for (let fieldView of this.genericFieldViews) {
            for (let fieldViewUpdated of element.data.fieldViews) {
              if (fieldView._id == fieldViewUpdated.data._id) {
                foundInGeneric = true;
                if (fieldView.view) {
                  fieldView.view = fieldViewUpdated.data.view;
                }
              }
            }
          }

          if (this.fieldViews) {
            for (let fieldView of this.fieldViews) {
              for (let fieldViewUpdated of element.data.fieldViews) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  foundInGeneric = false;
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          console.log('found in generic', foundInGeneric);

          if (foundInGeneric == true) {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });
            //extra conditions to avoid tab overlap
            let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
            let currentY = 0;
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 104) {
                let layout =
                  this.genericGridsterPolicy['body'][key]?.[1240]?.layout?.rows;
                currentY += layout;
              }
            }
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 101) {
                let tab = this.genericGridsterPolicy['body'][key];
                tab['1240'].layout.y = currentY;
              }
            }
          } else if (foundInGeneric == false) {
            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            const isMagicEnabled = this.commonService.getMagicMode();

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
          } else {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'],
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );
            const isMagicEnabled = this.commonService.getMagicMode();
            const containerArrayGeneric = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'],
              '1240',
              26,
              []
            );

            containerArrayGeneric.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 3;

              this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
            });

            //extra conditions to avoid tab overlap
            let policyKeys = Object.keys(this.genericGridsterPolicy['body']);
            let currentY = 0;
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 104) {
                let layout =
                  this.genericGridsterPolicy['body'][key]?.[1240]?.layout?.rows;
                currentY += layout;
              }
            }
            for (let key of policyKeys) {
              if (this.genericGridsterPolicy['body'][key].fType == 101) {
                let tab = this.genericGridsterPolicy['body'][key];
                tab['1240'].layout.y = currentY;
              }
            }
            makeGridsterPolicy(
              this.gridsterPolicy['body'],
              this.fields,
              this.fieldViews,
              this.data,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'],
              '1240',
              26,
              []
            );

            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
          }
        }
      });

    this.magicListener = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean') {
          this.isMagicModeEnabled = element['isMagicEnabled'];
        }
      });
  }

  ngOnDestroy() {
    //resetting resource id after destroying detailview
    this.commonService.setResourceID('');
    this.commonService.setWidgetInformation({});
    this.commonService.resetWidgetOptions();
    this.commonService.setOtherViewMaps({});
    this.commonService.setWidgetOptions({}, 'readResource');
    this.commonService.setViewInformation([], [], {}, false);
    this.commonService.setViewInformation([], [], {}, true);

    for (let obj in this.widgetsViewMapPerCardInCommon) {
      this.widgetsViewMapPerCardInCommon[obj] = undefined;
    }
    // this.commonService.setWidgetPolicies(this.widgetsViewMapPerCardInCommon)
    if (this.socketConnected)
      this.socketService.leaveRoom(
        this.collection + '_' + this.resourceId,
        this.socketConnected
      );

    if (this.updateDataInPolicySubscription)
      this.updateDataInPolicySubscription.unsubscribe();
    if (this.subscription) this.subscription.unsubscribe();
    if (this.widgetDeleteSubscription)
      this.widgetDeleteSubscription.unsubscribe();

    if (this.pageListener) this.pageListener.unsubscribe();
    if (this.gridInitSubscription) this.gridInitSubscription.unsubscribe();
    if (this.magicListener) this.magicListener.unsubscribe();
    if (this.getTriggerGetViewMapSubscription) {
      this.getTriggerGetViewMapSubscription.unsubscribe();
      this.commonService.setTriggerGetViewMap([]);
    }
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
    if (this.commonViewMapSubscription)
      this.commonViewMapSubscription.unsubscribe();
    this.commonService.resetGlobalFormValue();
    this.applyAffecteeSubscription &&
      this.applyAffecteeSubscription.unsubscribe();

    if (this.viewMapRecordSubscription) {
      this.viewMapRecordSubscription.unsubscribe();
    }

    if (this.hardcodeAffectedSubscription) {
      this.hardcodeAffectedSubscription.unsubscribe();
    }

    this.commonService.setSelectedElementKey({
      key: '',
      grid: '',
      gridKey: '',
    });
    clearTimeout(this.timeOutId);
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'addWidgetModalInDetail':
            this.addWidgetModal(element);
            break;
          case 'addResource':
            this.addResource(element);
            break;
          case 'addRecord':
            this.addRecord(element);
            break;
          case 'globalSubmit':
            this.globalSubmit(element);
            break;
          case 'globalFetch':
            this.globalFetch(element);
            break;
          case 'publishAsset':
            this.publishAsset(element);
            break;
          case 'updateAsset':
            this.updateAsset(element);
            break;
          case 'changePassword':
            this.changePassword(element);
            break;
          case 'navigateToDeviceDetailPage':
            this.navigateToDeviceDetailPage(element);
            break;
          case 'runTest':
            this.runTest(element);
            break;
          case 'showReport':
            this.showReport(element);
            break;
          case 'exportDetail':
            this.exportData(element);
            break;
          case 'sendCommand':
            this.sendCommand(element);
            break;
        }
      }
    }
  }
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    private route: Router,
    private activatedRoute: ActivatedRoute,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private socketService: SocketService
  ) {
    this.applyAffecteeSubscription = this.commonService
      .getApplyAffectee()
      .subscribe((data) => {
        if (data && data.field && !this.isMagicModeEnabled) {
          console.log('THIS IS THE DATA', data);

          applyAffectedv2(
            data,
            this.genericGridsterPolicy,
            this.commonService,
            true
          );
          // if (Object.keys(this.gridsterPolicy).length != 0) {
          //   applyAffectedv2(
          //     data,
          //     this.gridsterPolicy,
          //     true,
          //     this.commonService
          //   );
          // }
        }
      });
  }
  sendCommand(element: FieldInterface) {
    // return
    const value: any = { _id: this.resourceId };
    value[element.key + ''] = 1;
    if (element.fType == REV_TYPE_ENUM['STRING']) {
      value[element.key + ''] = '1';
    }
    const userCredentials = this.commonService.getUserCredentials();
    let updateData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [value],
      collection: this.collection,
      typeId: this.viewMapType,
      viewMapId: [this.genericViewMapId, this.viewMapId],
      action: 1,
      // query: [['_id', 'in', [this.resourceId]]],
    };
    this.backendService.updateAPI(updateData).subscribe(
      (result) => {
        let apiResponse = returnAPIStatus(result.data);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: `Command Sent Successfully`,
            // message: 'Org created successfully',
          },
        });
      },
      (error: any) => {
        //console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message)
        );
      }
    );
  }

  accumulateProperties(data: any): { [key: string]: any } {
    const accumulatedProperties: { [key: string]: any } = {};

    // Iterate over each parent object in the provided data
    for (const parent of Object.values(data)) {
      // Ensure that parent is not null or undefined and is an object
      if (parent && typeof parent === 'object') {
        // Iterate over each key-value pair in the parent object
        for (const [key, value] of Object.entries(parent)) {
          // Ensure that the value is not undefined or null
          // if (value !== undefined && value !== null) {
          accumulatedProperties[key] = value;
          // }
        }
      }
    }

    return accumulatedProperties;
  }

  exportData(element: any): void {
    const formValue = this.commonService.getGlobalFormValue();

    console.log('Export has been called ', formValue);

    let formValues = this.commonService.getGlobalFormValue();
    // const differingvalue = getNewValuesForDifferingKeys(
    //   formValues.oldValue,
    //   formValues.newValue,
    //   false
    // );

    let newVal = this.accumulateProperties(formValue.newValue);

    console.log('export new data', structuredClone(newVal));

    let value = newVal;
    // value = mergeOldandNewValue(formValue.oldValue, formValue.newValue);
    changeValueAccordingToValueType(this.genericGridsterPolicy['body'], value);
    changeValueAccordingToValueType(this.gridsterPolicy['body'], value);
    const userCredentials = this.commonService.getUserCredentials();

    value['_id'] = this.resourceId;

    console.log('Export has been called ', value);

    let updateData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      reporttypes_id: this.viewMapType,
      data: value,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      // collection: this.collection,
      // action: 1,
      // query: [['_id', 'in', [this.resourceId]]],
    };
    console.log('$reportData ', updateData, value, this.genericGridsterPolicy);
    // }

    this.snackBarRef = this.snackBar.openFromComponent(ToasterComponent, {
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isInfo: true,
        title: 'Exporting Report...',
      },
    });

    //add toaster later for showing data is being eported
    this.backendService.export(updateData).subscribe(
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

        if (this.snackBarRef) {
          this.snackBarRef.dismiss();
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
            title: `Data Exported Successfully`,
            // message: 'Org created successfully',
          },
        });
      },
      (err) => {
        console.log('error', err);
        this.extractErrorMessage(err.error);
        this.snackBarRef = this.snackBar.openFromComponent(ToasterComponent, {
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          duration: 5000,
          data: {
            isError: true,
            title: 'Error while Exporting Report',
          },
        });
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
            message: errorJson.message || 'Error',
          },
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
  updateAsset(field: FieldInterface) {
    const formValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      formValue.oldValue,
      formValue.newValue
    );
    const differingValueKeys = Object.keys(differingValue);
    const value = mergeOldandNewValue(formValue.oldValue, formValue.newValue);
    const navbarFieldsData = this.commonService.getNavbarFieldsData();
    const collectionField = navbarFieldsData.find((field) => {
      return field.key == this.collection;
    });
    const collectionName = collectionField?.name?.slice(0, -1);

    const updateDialog = this.dialog.open(SaveFilterModalComponent, {
      height: '10rem',
      width: '27rem',
      data: {
        header: 'Update ' + collectionName,
        bodyText: `Are you sure you want to update this ${collectionName}? This action is irreversible.`,
        footerBtn: {
          name: 'Update',
          key: 'saveCurrentFilter',
          edit: { isEditable: true },
          '1240': {
            name: 'Update',
            key: 'saveCurrentFilter',
            disabled: false,
            theme: {
              'font-family': 'poppins',
              '--btn-hover-color': '#F8F9FA',
              '--btn-click-color': '#E9ECEF',
              '--button-disabled-color': 'yellow  ',
            },
            fIcon: 'update',
            isVisible: true,
            valRepresentation: 2,
          },
        },
      },
    });
    updateDialog.afterClosed().subscribe((result) => {
      if (isNotPresent(result)) {
        return;
      } else {
        const userCredentials = this.commonService.getUserCredentials();

        let publishData: any = {
          orgs_id: userCredentials.orgId,
          // departments_id: '00000001',
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          // unique_id: value.uniqueCode,
          source: this.collection,
          resource_id: this.resourceId,
          // version: value.version,
        };
        console.log('calling import Api');
        this.isBodyLoading = true;
        this.bodyContainer.nativeElement.style.display = 'none';
        this.backendService.importResourceType(publishData).subscribe(
          (result: any) => {
            console.log('$Asset successfully Updated ', result);
            this.isBodyLoading = false;
            this.bodyContainer.nativeElement.style.opacity = '0';
            this.bodyContainer.nativeElement.style.display = 'block';

            setTimeout(() => {
              this.bodyContainer.nativeElement.style.transition =
                'opacity 0.3s ease-in-out';
              this.bodyContainer.nativeElement.style.opacity = '1';
            }, 10); // Small delay to ensure transition works
            if (result.status != 208) {
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isSuccess: true,
                  title: `${collectionName} Updated Successfully`,
                  // message: 'Org created successfully',
                },
              });
              this.globalFetch({});
            } else {
              this.snackBar.openFromComponent(ToasterComponent, {
                duration: 5000,
                horizontalPosition: 'start',
                verticalPosition: 'bottom',
                data: {
                  isInfo: true,
                  title: `${collectionName} is up to date`,
                  // message: 'Org created successfully',
                },
              });
            }
          },
          (err) => {
            this.isBodyLoading = false;
            this.bodyContainer.nativeElement.style.opacity = '0';
            this.bodyContainer.nativeElement.style.display = 'block';

            setTimeout(() => {
              this.bodyContainer.nativeElement.style.transition =
                'opacity 0.3s ease-in-out';
              this.bodyContainer.nativeElement.style.opacity = '1';
            }, 10); // Small delay to ensure transition works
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
  publishAsset(field: FieldInterface) {
    const formValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      formValue.oldValue,
      formValue.newValue
    );
    const differingValueKeys = Object.keys(differingValue);
    const value = mergeOldandNewValue(formValue.oldValue, formValue.newValue);

    const navbarFieldsData = this.commonService.getNavbarFieldsData();
    const collectionField = navbarFieldsData.find((field) => {
      return field.key == this.collection;
    });
    const collectionName = collectionField?.name?.slice(0, -1);
    console.log('publishing asset ', differingValue, value, formValue);
    if (differingValueKeys.length > 0) {
      const unsavedDialog = this.dialog.open(SaveFilterModalComponent, {
        height: '10rem',
        width: '27rem',
        data: {
          header: 'Data is not saved',
          bodyText:
            'You are trying to publish asset without saving the changes, Kindly save before publishing',
          footerBtn: {
            name: 'Publish Anyway',
            key: 'saveCurrentFilter',
            edit: { isEditable: true },
            disabled: false,
            theme: {
              'font-family': 'poppins',
              '--btn-hover-color': '#F8F9FA',
              '--btn-click-color': '#E9ECEF',
              border: '1px solid #326EE9 !important',
            },
            // fIcon: 'publish',
            valRepresentation: 2,
            '1240': {
              name: 'Publish Anyway',
              isVisible: true,
              key: 'saveCurrentFilter',
              disabled: false,
              theme: {
                'font-family': 'poppins',
                '--btn-hover-color': '#F8F9FA',
                '--btn-click-color': '#E9ECEF',
                border: '1px solid #326EE9 !important',
              },
              // fIcon: 'publish',
              valRepresentation: 2,
            },
          },
        },
      });
      // return
      unsavedDialog.afterClosed().subscribe((result) => {
        if (isNotPresent(result)) {
          return;
        } else {
          this.callExportApi(value);
        }
      });
    } else {
      const publishDialog = this.dialog.open(SaveFilterModalComponent, {
        height: '10rem',
        width: '27rem',
        data: {
          header: 'Publish Record',
          bodyText:
            'Are you sure you want to publish this asset? Once published, it will be accessible to users.',
          footerBtn: {
            name: 'Publish',
            key: 'saveCurrentFilter',
            edit: { isEditable: true },
            disabled: false,
            theme: {
              'font-family': 'poppins',
              '--btn-hover-color': '#F8F9FA',
              '--btn-click-color': '#E9ECEF',
              '--button-disabled-color': 'yellow  ',
            },
            fIcon: 'publish',
            valRepresentation: 2,
            1240: {
              name: 'Publish',
              key: 'saveCurrentFilter',
              disabled: false,
              isVisible: true,
              theme: {
                'font-family': 'poppins',
                '--btn-hover-color': '#F8F9FA',
                '--btn-click-color': '#E9ECEF',
                '--button-disabled-color': 'yellow  ',
              },
              fIcon: 'publish',
              valRepresentation: 2,
            },
          },
        },
      });
      publishDialog.afterClosed().subscribe((result) => {
        if (isNotPresent(result)) {
          return;
        } else {
          this.callExportApi(value);
        }
      });
    }
  }
  callExportApi(value: any) {
    console.log('$CALLEXPORT API ', value);
    const userCredentials = this.commonService.getUserCredentials();
    const navbarFieldsData = this.commonService.getNavbarFieldsData();
    const collectionField = navbarFieldsData.find((field) => {
      return field.key == this.collection;
    });
    const collectionName = collectionField?.name?.slice(0, -1);
    let publishData: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      // unique_id: value.uniqueCode,
      source: this.collection,
      resource_id: this.resourceId,
      // version: value.version,
    };
    this.bodyContainer.nativeElement.style.display = 'none';
    this.isBodyLoading = true;
    this.backendService.publishAsset(publishData).subscribe(
      (result: any) => {
        console.log('$Asset successfully published ', result);
        this.bodyContainer.nativeElement.style.opacity = '0';
        this.bodyContainer.nativeElement.style.display = 'block';

        setTimeout(() => {
          this.bodyContainer.nativeElement.style.transition =
            'opacity 0.3s ease-in-out';
          this.bodyContainer.nativeElement.style.opacity = '1';
        }, 10); // Small delay to ensure transition works
        this.isBodyLoading = false;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: `${collectionName} Published Successfully`,
            // message: 'Org created successfully',
          },
        });
        const qParams = this.activatedRoute.snapshot.queryParams;
        let developerMode = this.commonService.getDeveloperMode();

        this.route.navigate(['/list'], {
          queryParams: {
            collection: qParams['collection'],
            collectionId: qParams['collectionId'],
            tabId: qParams['tabId'],
            developer: developerMode,
            // key: qParams['key'],
          },
        });
      },
      (err) => {
        console.log('$Asset published error', err);

        this.bodyContainer.nativeElement.style.opacity = '0';
        this.bodyContainer.nativeElement.style.display = 'block';

        setTimeout(() => {
          this.bodyContainer.nativeElement.style.transition =
            'opacity 0.3s ease-in-out';
          this.bodyContainer.nativeElement.style.opacity = '1';
        }, 10); // Small delay to ensure transition works
        this.isBodyLoading = false;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], err.error?.message || 'An Error occurred ')
        );
      }
    );
  }
  navigateToDeviceDetailPage(field: FieldInterface) {
    let developerMode = this.commonService.getDeveloperMode();
    let developerAccess = this.commonService.getDeveloperAccess();
    if (developerMode == true && developerAccess == false) {
      developerMode = false;
      this.commonService.setDeveloperModeSubscription(developerMode);
    }
    // detail?collection=devices&magic=true&tabId=00013212&collectionId=00013212&developer=false
    const modalFields = this.commonService.getNavbarFields();
    const deviceFieldId = modalFields['devices'];
    let url = `detail?collection=devices&magic=true&tabId=${deviceFieldId}&collectionId=${deviceFieldId}&developer=${developerMode}&typeId=${this.resourceId}`;
    this.commonService.setDbConfig({ collectionType: true });
    const magic = { isMagicEnabled: true };
    this.commonService.setMagicModeToggle(magic);
    this.route
      .navigateByUrl('/loader', { skipLocationChange: false })
      .then(() => {
        this.route.navigateByUrl(url);
      });
  }

  getViewMap(
    type?: string,
    isGeneric?: boolean,
    getViewMapFromToggle?: boolean,
    addResource?: boolean
  ) {
    const userCredentials = this.commonService.getUserCredentials();

    let data: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      source: this.collectionId,
      viewType: 2,
    };
    if (
      getViewMapFromToggle == undefined ||
      (this.collection == 'workflows' && this.resourceId != 'addRecord')
    ) {
      if (this.collection == 'workflows' && this.resourceId != 'addRecord') {
        data['resourceId'] =
          this.resourceId != undefined ? this.resourceId : type;
      } else {
        data['resourceId'] = this.resourceId;
      }
    }

    if (
      type != undefined &&
      type.length > 0 &&
      this.collection != 'workflows'
    ) {
      data['type'] = type;
    }

    //this loader should only be there in user mode
    if (isGeneric != false && getViewMapFromToggle != true) {
      this.isLoading = true;
      this.isBodyLoading = true;
      this.gridInits = 0;
      if (this.bodyContainer) {
        this.bodyContainer.nativeElement.style.display = 'none';
      }
    }

    if (this.timeOutId == undefined) this.loaderFallBackCondition();
    this.noViewMapFound = false;
    this.isapiLoaded = false;
    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        this.getViewMapResult = result;
        this.isapiLoaded = true;

        this.processViewMapResponse(result, addResource, isGeneric);
        this.noViewMapFound = false;
      },
      (error) => {
        this.isLoading = false;

        this.noViewMapFound = true;
      }
    );
  }

  processViewMapResponse(
    result: any,
    addResource?: boolean,
    isGeneric?: boolean,
    element?: FieldInterface
  ): void {
    this.isLoading = false;
    let completeViewMap!: any;
    // = result.data[0];
    if (this.viewMapTypes == undefined) {
      this.viewMapTypes.push([]);
      this.viewMapTypes.push([]);
    }

    //this if handles no data condition where there is no type specific viewmap
    let numberOfDetailViewMaps = 0;
    let genericData: any = {};
    let fetchGenericViewMap = false;
    //!THIS WILL CHANGE FOR VIEW INHERITANCE
    result.result.viewmaps.forEach((data: any) => {
      if (data.viewType == 2) {
        numberOfDetailViewMaps += 1;
      }
    });

    //! commenting this for now need to come with better logic this is interfering in magic Mode.
    if (
      !this.isMagicModeEnabled &&
      this.collection != 'workflows' &&
      numberOfDetailViewMaps == 1 &&
      addResource == undefined
    ) {
      this.noViewMapFound = true;
    } else {
      this.noViewMapFound = false;
    }

    result.result.viewmaps.forEach((data: any) => {
      //include only common viewMaps and in case of workflows include viewMap with resourceId 00000000
      if (
        data.vType !== '00000000' &&
        data.viewType == 2 &&
        data.resourceId == undefined
      ) {
        completeViewMap = data;
        this.viewMapId = data._id;
        this.viewMapType = data.vType;
        this.entireTypeViewMap = structuredClone(data);
        this.commonService.setResourceType(data.vType);
        this.typeReadSource = data.readSource;
        this.viewMapTypes[1] = { _id: data.vType };
      } else if (
        data.vType == '00000000' &&
        data.viewType == 2 &&
        (data.resourceId == undefined ||
          (data.resourceId && data.resourceId == '00000000'))
      ) {
        // completeViewMap = data;

        this.viewMapTypes[0] = { _id: '00000000' };
        genericData = data;
        fetchGenericViewMap = true;
        this.commonReadSource = data.readSource;
        this.entireCommonViewMap = structuredClone(data);
      } else if (data.viewType == 4) {
        this.widgetViewMaps.push(structuredClone(data));
      } else if (
        data.viewType == 2 &&
        data.resourceId &&
        data.resourceId != '00000000'
      ) {
        completeViewMap = data;
        this.viewMapId = data._id;
        this.entireTypeViewMap = structuredClone(data);
        this.viewMapType = data.resourceId;
        this.viewMapTypes[1] = {
          _id: data.resourceId,
        };
        this.commonService.setResourceType(data.vType);
      } else {
        this.otherViewMaps.push(data);
      }
    });

    if (completeViewMap != undefined) {
      if (this.widgetViewMaps.length > 0) {
        let viewMapIds: any = [];
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.body,
          viewMapIds
        );
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.header,
          viewMapIds
        );
        viewMapIds.forEach((id: any) => {
          let matchingView = this.widgetViewMaps.find(
            (map: any) => map._id == id
          );
          this.widgetViewMapsInType.push(structuredClone(matchingView));
        });
        this.widgetViewMapsInType.forEach((viewMap: any) => {
          if (canvasKeys !== undefined) {
            const [
              fieldKeys,
              fieldViewIDs,
              tableKeys,
              tableViewIDs,
              canvasKey,
            ] = getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
            fieldviews_id.push(...fieldViewIDs);
          }

          projection = { ...projection, ...fieldKeys };
          this.canvasKeysInType = canvasKeys;
        });
      }

      this.commonService.setCompleteViewMap(completeViewMap);
      this.viewMap = structuredClone(completeViewMap.view);
      this.commonService.setViewDetails(this.viewMap, this.viewMapId);

      const [
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        canvasKeys,
        tabKeys,
      ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {}, [], {});

      console.log('These are the tab Keys', tabKeys);

      let query: any = '';
      //  [['_id', 'eq', this.resourceId]];
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];

      if (this.otherViewMaps.length > 0) {
        mapViewMaps(
          completeViewMap.view.body,
          this.otherViewMaps,
          this.otherViewMapsMappedAgainstFieldId
        );
        this.commonService.setOtherViewMaps(
          this.otherViewMapsMappedAgainstFieldId
        );
      }

      this.getViewData(
        query,
        projection,
        fieldviews_id,
        isGeneric,
        element,
        tabKeys
      );
    }
    if (fetchGenericViewMap) {
      this.getGenericViewMap(genericData, element);
    }
  }

  getGenericViewMap(type?: string, element?: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      source: this.collection,
      viewType: 2,
      resourceId: this.resourceId,
    };

    let completeViewMap: any = type;

    if (completeViewMap != undefined) {
      //process for canvas viewmaps
      if (this.widgetViewMaps.length > 0) {
        let viewMapIds: any = [];
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.body,
          viewMapIds
        );
        findAndInsertWidgetViewMaps(
          this.widgetViewMaps,
          completeViewMap.view.header,
          viewMapIds
        );

        viewMapIds.forEach((id: any) => {
          let matchingView = this.widgetViewMaps.find(
            (map: any) => map._id == id
          );

          if (matchingView)
            this.widgetViewMapsInCommon.push(structuredClone(matchingView));
        });

        this.widgetViewMapsInCommon.forEach((viewMap: any) => {
          this.getFieldViewIds = [];

          if (canvasKeys !== undefined) {
            const [
              fieldKeys,
              fieldViewIDs,
              tableKeys,
              tableViewIDs,
              canvasKeys,
            ] = getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);
            fieldviews_id.push(...fieldViewIDs);
          }

          projection = { ...projection, ...fieldKeys };
          this.canvasKeysInCommon = canvasKeys;
        });
      }

      this.genericViewMapId = completeViewMap._id;
      this.commonService.setCompleteViewMap(completeViewMap);
      this.genericViewMap = structuredClone(completeViewMap.view);
      this.commonService.setViewDetails(
        this.genericViewMap,
        this.genericViewMapId
      );

      const [
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        canvasKeys,
        tabKeys,
      ] = getKeysFromViewMap(this.genericViewMap, {}, [], [], [], {}, [], {});

      let query: any = '';
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];

      if (this.otherViewMaps.length > 0) {
        mapViewMaps(
          completeViewMap.view.body,
          this.otherViewMaps,
          this.otherViewMapsMappedAgainstFieldId
        );
        this.commonService.setOtherViewMaps(
          this.otherViewMapsMappedAgainstFieldId
        );
      }

      this.getViewData(
        query,
        projection,
        fieldviews_id,
        true,
        element,
        tabKeys
      );
    }
  }

  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    isGeneric?: boolean,
    element?: FieldInterface,
    tabKeys?: any
  ) {
    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
    const userCredentials = this.commonService.getUserCredentials();
    const readSource = isNotPresent(element?.readSource)
      ? 0
      : element?.readSource;

    if (Object.keys(newFieldFormat).length > 1) {
      if (this.resourceId) {
        newFieldFormat = {
          ...newFieldFormat,
          query: `_id eq '${this.resourceId}' `,
        };
      } else {
        newFieldFormat = {
          ...newFieldFormat,
          query: `_id eq 'readResource' `,
        };
      }
      // const getSource =
      const data = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        fields: newFieldFormat,
        fieldViews: fieldviews_id.filter((fv_id) => fv_id != null),
        conditionSource: `getSource eq ${
          isGeneric && this.commonReadSource != undefined
            ? this.commonReadSource
            : this.typeReadSource != undefined
            ? this.typeReadSource
            : readSource
        }`,
        collection: this.collection,
      };
      //this loader should only come in user mode
      //-----------remove loader here
      // if (!this.isMagicModeEnabled) {
      //   this.isLoading = true;
      //   this.isBodyLoading = true;
      //   if (this.bodyContainer) {
      //     this.bodyContainer.nativeElement.style.display = 'none';
      //   }
      // }
      this.backendService.readv4(data).subscribe(
        (result: any) => {
          this.isLoading = false;
          console.log('This is the result of read api from detail', result);
          if (result.result.data.inpr != undefined) {
            this.commonService.setDbInprStatus(result.result.data.inpr);
          }

          // //this is to count number of containers for loaders
          // let fieldData = result.result.fields;
          // result.result.fieldView.forEach((fieldViewObject: any) => {
          //   if (
          //     fieldViewObject.view['1240'].valRepresentation ==
          //     REV_VAL_REPRESENTATION['CONTAINER']
          //   ) {
          //     //this add is for common container
          //     this.numberOfGridsForLoaderInit += 1;
          //     console.log('THIS IS THE FIELDVIEW bla bla', fieldViewObject);
          //   }
          // });

          if (this.resourceId === 'addResource') {
            const selectedElementData =
              this.commonService.getselectElementForAddResource();
            if (
              selectedElementData != null &&
              result.result.data[`${this.collection.slice(0, -1)}types_id`] ==
                null
            ) {
              result.result.data[`${this.collection.slice(0, -1)}types_id`] =
                selectedElementData;
            }
            if (
              selectedElementData != null &&
              result.result.data['uniquecode'] == null
            ) {
              result.result.data['uniquecode'] = selectedElementData.uniquecode;
            }
          }
          //
          if (isGeneric) {
            this.genericFields = result.result.fields;
            this.genericFieldViews = result.result.fieldView;
            this.genericdata = result.result.data || {};
            this.commonService.setViewInformation(
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              true
            );
          } else {
            this.fields = result.result.fields;
            this.fieldViews = result.result.fieldView;
            this.data = result.result.data || {};
            this.commonService.setViewInformation(
              this.fields,
              this.fieldViews,
              this.data,
              false
            );
          }
          // makeGridsterPolicy()
          // ! softCode this later
          if (isGeneric) {
            this.genericGridsterPolicy['header'] = structuredClone(
              this.genericViewMap.header
            ) as any;
          } else {
            this.gridsterPolicy['header'] = structuredClone(
              this.viewMap.header
            ) as any;
          }

          if (isGeneric) {
            this.genericGridsterPolicy['body'] = structuredClone(
              this.genericViewMap.body
            ) as any;
          } else {
            this.gridsterPolicy['body'] = structuredClone(
              this.viewMap.body
            ) as any;
          }
          //This calculates the height of common container
          if (this.viewMap) {
            this.gridsterPolicy['footer'] = structuredClone(
              this.viewMap['footer']
            );
          }
          if (isGeneric) {
            if (this.resourceId == 'addRecord') {
              const navbarPolicyBody =
                this.commonService.getNavbarPolicy()['body'];
              const field = findObjectByKey(
                navbarPolicyBody,
                this.navigationKey
              );
              // this.genericdata['name'] = 'Add ' + field.name;
              // this.genericdata['name'] = 'Add ' + field.name;
              // this.genericdata['name'] = 'Add Record';
              // this.genericdata['name'] = 'Add Record ';
            }
            this.makeGenericPolicy();
            this.commonService.emitGenericGridster(this.genericGridsterPolicy);

            if (!this.viewMapType) {
              this.commonService.emitGridster(this.genericGridsterPolicy);

              this.commonService.setMagicModeLoaderListener(false);
            }
          } else {
            this.makePolicy();
            this.commonService.emitGridster(this.gridsterPolicy);

            this.commonService.setMagicModeLoaderListener(false);
          }
          addAffectee(this.commonService);
          //!THIS IS NOW FOR WIDGETS AND CANVAS
          if (isGeneric) {
            //! ASSUMING WIDGET TYPE 109
            this.widgetFieldsInCommon = result.result.fields.filter(
              (obj: any) => obj.fType == 109
            );

            this.widgetCardFieldsInCommon = result.result.fields.filter(
              (obj: any) => obj.fType == 15
            );

            //!THIS SHOULD BE OPTIMIZED LATER

            if (
              this.canvasKeysInCommon !== undefined &&
              this.canvasKeysInCommon.length > 0
            ) {
              let canvasChilds = this.getCanvasChilds(
                this.genericGridsterPolicy['body'],
                this.canvasKeysInCommon[0]
              );
              //get all canvas keys and store their data
              this.canvasKeysInCommon.forEach((key: string) => {
                this.widgetDataPerCanvasKeyInCommon[key] = {};
                this.widgetDataPerCanvasKeyInCommon[key] =
                  result.result.data[key];
              });
              //get all widget cards and save their viewMap
              let canvasChildKeys = Object.keys(canvasChilds || {});
              canvasChildKeys.forEach((widgetCardKey: string) => {
                let widgetViewMapIds = Object.keys(this.widgetViewMapsInCommon);

                widgetViewMapIds.forEach((viewMapId: string) => {
                  if (
                    this.widgetViewMapsInCommon[viewMapId]._id ==
                    canvasChilds[widgetCardKey].viewMapId
                  ) {
                    this.widgetsViewMapPerCardInCommon[widgetCardKey] =
                      structuredClone(this.widgetViewMapsInCommon[viewMapId]);
                  }
                });
              });
            }

            let viewMapIds = Object.keys(this.widgetsViewMapPerCardInCommon);
            let widgetInsideFields: any = [];
            result.result.fields.forEach((field: any) => {
              if (field.dbConfig.source == 'widgets') {
                widgetInsideFields.push(field);
              }
            });

            //construct viewMap of widgets according to data
            viewMapIds.forEach((widgetCardId: any, index: number) => {
              let widgetCardField = this.widgetCardFieldsInCommon.filter(
                (obj: any) => obj._id == widgetCardId
              )[0];

              let widgetCardWidgetId = widgetCardField.value;
              let widgetCardViewMap =
                this.widgetsViewMapPerCardInCommon[widgetCardId];
              let widgetData: any = result.result.data[
                this.canvasKeysInCommon[0]
              ].filter((obj: any) => obj._id == widgetCardWidgetId)[0];

              this.widgetDataPerIdInCommon[widgetCardId] = widgetData;

              makeGridsterPolicy(
                widgetCardViewMap.view.header,
                structuredClone(widgetInsideFields),
                result.result.fieldView,
                structuredClone(widgetData)
              );
              // makeGridsterPolicy(
              //   widgetCardViewMap.view.body,
              //   structuredClone(widgetInsideFields),
              //   result.result.fieldView,
              //   widgetData
              // );
            });

            this.commonService.setWidgetData(this.widgetDataPerIdInCommon);
            //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
            // this.commonService.setWidgetPolicies(
            //   this.widgetsViewMapPerCardInCommon
            // );
            // this.widgetReadInCommon(result.result.data);
          } else {
            //! ASSUMING WIDGET TYPE 109
            this.widgetFieldsInType = result.result.fields.filter(
              (obj: any) => obj.fType == 109
            );

            this.widgetCardFieldsInType = result.result.fields.filter(
              (obj: any) => obj.fType == 15
            );

            //!THIS SHOULD BE OPTIMIZED LATER
            console.log('Canvas Keys in type ', this.canvasKeysInType);
            if (this.canvasKeysInType && this.canvasKeysInType.length > 0) {
              let canvasChilds: any = {};
              for (let key of this.canvasKeysInType) {
                let individualCanvasChilds = this.getCanvasChilds(
                  this.gridsterPolicy['body'],
                  key
                );
                canvasChilds = { ...canvasChilds, ...individualCanvasChilds };
              }

              //get all widget cards and save their viewMap
              let canvasChildKeys = Object.keys(canvasChilds || {});
              canvasChildKeys.forEach((widgetCardKey: string) => {
                let widgetViewMapIds = Object.keys(this.widgetViewMapsInType);

                widgetViewMapIds.forEach((viewMapId: string) => {
                  if (
                    this.widgetViewMapsInType[viewMapId]._id ==
                    canvasChilds[widgetCardKey].viewMapId
                  ) {
                    this.widgetsViewMapPerCardInType[widgetCardKey] =
                      structuredClone(this.widgetViewMapsInType[viewMapId]);
                  }
                });
              });

              //get all canvas keys and store their data
              this.canvasKeysInType.forEach((key: string) => {
                this.widgetDataPerCanvasKeyInType[key] = {};
                this.widgetDataPerCanvasKeyInType[key] =
                  result.result.data[key];
              });
            }
            let viewMapIds = Object.keys(this.widgetsViewMapPerCardInType);
            let widgetInsideFields: any = [];
            result.result.fields.forEach((field: any) => {
              if (field.dbConfig.source == 'widgets') {
                widgetInsideFields.push(field);
              }
            });

            //construct viewMap of widgets according to data
            viewMapIds.forEach((widgetCardId: any, index: number) => {
              let widgetCardField = this.widgetCardFieldsInType.filter(
                (obj: any) => obj._id == widgetCardId
              )[0];

              let widgetCardWidgetId = widgetCardField.value;
              if (Array.isArray(widgetCardWidgetId)) {
                widgetCardWidgetId = widgetCardWidgetId[0];
              }
              let widgetCardViewMap =
                this.widgetsViewMapPerCardInType[widgetCardId];

              let widgetData = {};
              this.canvasKeysInType.forEach((canvasKey: string) => {
                let canvasData = result.result.data[canvasKey];
                canvasData.forEach((data: any) => {
                  if (data._id == widgetCardWidgetId) {
                    widgetData = structuredClone(data);
                  }
                });
              });

              this.widgetDataPerIdInType[widgetCardId] =
                structuredClone(widgetData);

              makeGridsterPolicy(
                widgetCardViewMap.view.header,
                structuredClone(widgetInsideFields),
                structuredClone(result.result.fieldView),
                structuredClone(widgetData)
              );
              // makeGridsterPolicy(
              //   widgetCardViewMap.view.body,
              //   structuredClone(widgetInsideFields),
              //   structuredClone(result.result.fieldView),
              //   structuredClone(widgetData)
              // );
            });
            //

            this.commonService.setWidgetData(this.widgetDataPerIdInType);
            //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
            // this.commonService.setWidgetPolicies(
            //   this.widgetsViewMapPerCardInType
            // );
            this.widgetReadInType(result.result.data);
          }

          if (isGeneric) {
            this.restoreLayoutOfGenericPolicy();
          } else {
            this.restoreLayoutOfTypePolicy();
          }
          //call read API to fetch tab fields and fieldViews
          if (tabKeys && Object.keys(tabKeys).length > 0) {
            this.fetchTabData(tabKeys, result.result.fieldView);
          }
          if (this.genericGridsterPolicy) {
            this.foundValueTypeField = findObjectByKey(
              this.genericGridsterPolicy['body'],
              'valueType'
            );
            this.commonService.setLabelButtonValueType(
              this.foundValueTypeField?.fValue
            );
            console.log(
              'foundValues',
              this.genericGridsterPolicy['body'],
              this.foundValueTypeField
            );
          }
        },
        (error) => {
          console.log('!! error from read');
          this.commonService.setMagicModeLoaderListener(false);
          this.isLoading = false;
        }
      );
    } else {
      this.isLoading = false;
      if (isGeneric) {
        this.genericGridsterPolicy['header'] = {};
        this.genericGridsterPolicy['body'] = {};
      } else {
        this.gridsterPolicy['header'] = {};
        this.gridsterPolicy['body'] = {};
      }
    }
  }

  fetchTabData(tabKeys: any, fieldViews: any) {
    let arrayOfTabKeys = Object.keys(tabKeys);
    let fieldViewsAsHashMap: any = {};

    for (let fieldView of fieldViews) {
      fieldViewsAsHashMap[fieldView._id] = {
        x: fieldView.view['1240']?.layout?.x,
        field_id: fieldView.fields_id,
      };
    }

    for (let key of arrayOfTabKeys) {
      // console.log('These are the keys', key, fieldViews);

      let fieldViewIdsInTab = tabKeys[key];

      //find the tab with minimum x
      let minTabId = '';
      let minTabLength = Infinity;
      for (let fieldViewId of fieldViewIdsInTab) {
        if (fieldViewsAsHashMap[fieldViewId] != undefined) {
          if (fieldViewsAsHashMap[fieldViewId].x < minTabLength) {
            minTabId = fieldViewsAsHashMap[fieldViewId].field_id;
            minTabLength = fieldViewsAsHashMap[fieldViewId].x;
          }
        }
      }

      let data = {
        tabKey: minTabId,
        viewMapId: '00000058',
        tabContainerId: key,
      };

      if (data.tabKey && data.viewMapId && data.tabContainerId) {
        let viewMap: any = {};
        let isGeneric = false;
        if (
          this.entireTypeViewMap &&
          this.entireTypeViewMap._id == data.viewMapId
        ) {
          viewMap = structuredClone(this.entireTypeViewMap);
        } else if (
          this.entireCommonViewMap &&
          this.entireCommonViewMap._id == data.viewMapId
        ) {
          isGeneric = true;
          viewMap = structuredClone(this.entireCommonViewMap);
        }
        let tabChilds = viewMap.view?.body[data.tabContainerId]?.childs;
        if (tabChilds) {
          let tabViewMap = tabChilds[data.tabKey].childs;
          console.log('This is the viewMap', tabViewMap);

          //canvas wont work directly, table also might not
          if (tabViewMap) {
            let keys = {};
            let fieldViewsIds: any = [];
            getKeysFromObject(tabViewMap, keys, fieldViewsIds, '', [], []);

            this.getTabData('', keys, fieldViewsIds, data, isGeneric);
            console.log('These are the keys', keys, fieldViewsIds, tabViewMap);
          }
        }
      }
    }
  }

  widgetReadInType(data: any) {
    this.widgetCardFieldsInType.forEach((widgetCard: any) => {
      //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
      let widgetCardViewMap = this.widgetsViewMapPerCardInType[widgetCard._id];
      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(widgetCardViewMap.view, {}, []);
      let fieldKeyInCurrentViewMap = Object.keys(fieldKeys);

      this.widgetFieldsInType.forEach((field: any) => {
        if (fieldKeyInCurrentViewMap.includes(field.key)) {
          let widgetValueInField = widgetCard.value;
          if (Array.isArray(widgetValueInField)) {
            widgetValueInField = widgetValueInField[0];
          }
          //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
          let matchingWidgetInData: any = [];
          this.canvasKeysInType.forEach((key: string) => {
            let matchingCanvas = data[key];
            matchingCanvas.forEach((widgetData: any) => {
              if (widgetData._id == widgetValueInField) {
                matchingWidgetInData = widgetData;
              }
            });
          });

          let matchingWidget = matchingWidgetInData;

          const userCredentials = this.commonService.getUserCredentials();
          const readData: any = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            resourceId: matchingWidget?._id,
            fields: {},
          };

          readData.fields[field.key] = 1;

          let parameter = `[${matchingWidget?.parameters
            ?.map((item: any) => `'${item}'`)
            .join(',')}]`;
          let resourceId = `[${matchingWidget?.resourceId
            .map((item: any) => `'${item}'`)
            .join(',')}]`;
          //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
          readData.fields[
            'query'
          ] = `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}'`;

          this.backendService.readWidget(readData).subscribe((read) => {
            let options = matchingWidget.options;
            options.series.data = read.body.result.data[field.key];
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              options
            );

            this.commonService.setWidgetDataListener(widgetCard._id);
          });
        }
      });
    });
  }

  widgetReadInCommon(data: any) {
    this.widgetCardFieldsInCommon.forEach((widgetCard: any) => {
      //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
      let widgetCardViewMap =
        this.widgetsViewMapPerCardInCommon[widgetCard._id];
      console.log('widgetCardViewMap ', widgetCardViewMap);
      const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
        getKeysFromViewMap(widgetCardViewMap?.view, {}, []);
      let fieldKeyInCurrentViewMap = Object.keys(fieldKeys);

      this.widgetFieldsInCommon.forEach((field: any) => {
        if (fieldKeyInCurrentViewMap.includes(field.key)) {
          console.log('This is the viewMap');
          let widgetValueInField = widgetCard.value;
          //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
          let matchingWidgetInData: any = [];
          this.canvasKeysInCommon.forEach((key: string) => {
            matchingWidgetInData = data[key].filter(
              (obj: any) => obj._id == widgetValueInField
            );
          });
          let matchingWidget = matchingWidgetInData[0];

          const userCredentials = this.commonService.getUserCredentials();
          const readData: any = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            resourceId: matchingWidget?._id,
            fields: {},
          };

          readData.fields[field.key] = 1;

          let parameter = `[${matchingWidget?.parameters
            ?.map((item: any) => `'${item}'`)
            .join(',')}]`;
          let resourceId = `[${matchingWidget?.resourceId
            .map((item: any) => `'${item}'`)
            .join(',')}]`;
          //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
          readData.fields[
            'query'
          ] = `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}'`;

          this.backendService.readWidget(readData).subscribe((read) => {
            let options = matchingWidget.options;
            options.series.data = read.body.result.data[field.key];
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              options
            );

            this.commonService.setWidgetDataListener(widgetCard._id);
          });
        }
      });
    });
  }

  getCanvasChilds(viewMap: any, canvasKey: string): any {
    if (viewMap !== undefined) {
      for (let obj in viewMap) {
        if (viewMap[obj].key == canvasKey) {
          if (
            !isNotPresent(viewMap[obj].childs) &&
            viewMap[obj].childs !== undefined
          ) {
            return viewMap[obj].childs;
          }
        }
        if (
          !isNotPresent(viewMap[obj].childs) &&
          viewMap[obj].childs !== undefined
        ) {
          let result = this.getCanvasChilds(viewMap[obj].childs, canvasKey);
          if (result) {
            return result;
          }
        }
      }
    }
    return undefined; // explicit return if nothing is found
  }

  makePolicy() {
    this.gridsterPolicy['header'] = structuredClone(this.viewMap.header) as any;
    makeGridsterPolicy(
      this.gridsterPolicy['header'],
      this.fields,
      this.fieldViews,
      this.data,
      0,
      0,
      0,
      this.commonService
    );

    this.gridsterPolicy['body'] = structuredClone(this.viewMap.body) as any;

    if (this.gridsterPolicy['body']) {
      makeGridsterPolicy(
        this.gridsterPolicy['body'],
        this.fields,
        this.fieldViews,
        this.data,
        0,
        0,
        0,
        this.commonService,
        null,
        null,
        null,
        'body'
      );
    }
    //
  }

  returnChilds(elemet: any) {
    return Object.keys(elemet || {});
  }

  restoreLayoutOfGenericPolicy() {
    const containerArray = findObjectWithValRepresentation(
      this.genericGridsterPolicy['body'],
      '1240',
      26,
      []
    );

    const isMagicEnabled = this.isMagicModeEnabled;

    containerArray.forEach((containerObject: any) => {
      const output = fixLayoutWithScreenSize(
        containerObject['1240'].childs,
        rowsBasedOnValRepresentation,
        '1240',
        isMagicEnabled,
        this.commonService
      );
      const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
      containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 3;

      this.genericContainerHeight = maxHeight * 1.5 * 16 + 48;
    });
  }

  restoreLayoutOfTypePolicy() {
    if (this.gridsterPolicy['body']) {
      const containerArray = findObjectWithValRepresentation(
        this.gridsterPolicy['body'],
        '1240',
        26,
        []
      );
      const isMagicEnabled = this.isMagicModeEnabled;

      // containerKeys.forEach((key) => {
      containerArray.forEach((containerObject: any) => {
        const output = fixLayoutWithScreenSize(
          containerObject['1240'].childs,
          rowsBasedOnValRepresentation,
          '1240',
          isMagicEnabled,
          this.commonService
        );
        const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
        containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 5;
      });
    }
  }

  makeGenericPolicy() {
    this.genericGridsterPolicy['header'] = structuredClone(
      this.genericViewMap.header
    ) as any;
    // makeGridsterPolicy(//
    //   this.genericGridsterPolicy['header'],
    //   this.genericFields,
    //   this.genericFieldViews,
    //   this.genericdata,
    //   0,
    //   0,
    //   0,
    //   this.commonService
    // );
    makeHeaderPolicy(
      this.genericGridsterPolicy['header'],
      DETAIL_FIELDVIEW,
      this.genericdata,
      0, //pass deviceCount here
      0, //pass items per page hardcode 50
      0,
      { name: this.collection, id: this.collectionId },
      this.genericGridsterPolicy['body'],
      2
    );

    /**
     * While adding record or resource we are adding title and hiding fetch button
     */
    // if (this.resourceId === 'addRecord' || this.resourceId === 'addResource') {
    Object.keys(this.genericGridsterPolicy['header']).forEach((gheader) => {
      if (
        this.genericGridsterPolicy['header'][gheader] &&
        this.genericGridsterPolicy['header'][gheader].key === 'name'
      ) {
        if (this.resourceId === 'addRecord') {
          this.genericGridsterPolicy['header'][gheader].fValue = 'Add Record';
          this.genericGridsterPolicy['header'][gheader]['1240'].fValue =
            'Add Record';
        } else if (this.resourceId === 'addResource') {
          const selectTypeElement =
            this.commonService.getselectElementForAddResource();
          if (this.genericGridsterPolicy['header'][gheader]) {
            this.genericGridsterPolicy['header'][
              gheader
            ].fValue = `Add ${selectTypeElement?.name}`;
          }

          if (this.genericGridsterPolicy['header'][gheader]['1240']) {
            this.genericGridsterPolicy['header'][gheader][
              '1240'
            ].fValue = `Add ${selectTypeElement?.name}`;
          }
        }
        this.nameField = this.genericGridsterPolicy['header'][gheader];
      } else if (
        this.genericGridsterPolicy['header'][gheader] &&
        this.genericGridsterPolicy['header'][gheader].key === 'fetch' &&
        (this.resourceId === 'addRecord' || this.resourceId === 'addResource')
      ) {
        if (this.genericGridsterPolicy['header'][gheader]['1240']) {
          // this.genericGridsterPolicy['header'][gheader][
          //   '1240'
          // ].visible.isVisible = false;
          this.genericGridsterPolicy['header'][gheader]['1240'].isVisible =
            false;
        }
        // if (this.genericGridsterPolicy['header'][gheader]) {
        //   this.genericGridsterPolicy['header'][gheader].visible.isVisible =
        //     false;
        //   this.genericGridsterPolicy['header'][gheader].isVisible = false;
        // }
      }
    });
    // }

    console.log('Detail component.ts nameField ', this.nameField);
    if (this.nameField != null && !this.isMagicModeEnabled) {
      this.setBreadCrumb(
        { name: this.nameField.fValue },
        this.route.url.slice(
          this.route.url.indexOf('/') + 1,
          this.route.url.indexOf('?')
        ),
        this.activatedRoute.snapshot.queryParams
      );
    }

    this.genericGridsterPolicy['body'] = structuredClone(
      this.genericViewMap.body
    ) as any;
    makeGridsterPolicy(
      this.genericGridsterPolicy['body'],
      this.genericFields,
      this.genericFieldViews,
      this.genericdata,
      0,
      0,
      0,
      this.commonService,
      null,
      null,
      null,
      'genericBody'
    );
  }

  addRecord(element: FieldInterface) {
    if (this.resourceId == 'addRecord') {
      let updateFields: any = {};

      let formValues = this.commonService.getGlobalFormValue();
      const differingValue = getNewValuesForDifferingKeys(
        formValues.oldValue,
        formValues.newValue,
        false
      );

      let keys = Object.keys(differingValue);
      let matchingFields = this.findMatchingFields(
        this.genericGridsterPolicy['body'],
        keys
      );
      if (keys.length > 0) {
        matchingFields = matchingFields.concat(
          this.findMatchingFields(this.gridsterPolicy['body'], keys)
        );
      }
      let errorMsg = FAILURE;
      const diffKeys = Object.keys(differingValue);
      // if (keys.length > 0) {
      for (let key of diffKeys) {
        // let unflattenObj = unflattenObject(differingValue[key]);
        // console.log
        // updateFields = deepMerge(unflattenObj, updateFields);
        const foundField = matchingFields.find((item: any) => item[key]);
        if (foundField) {
          let policyItem = foundField[key];
          errorMsg = fieldValidationAccordingToValueType(
            policyItem,
            differingValue,
            key,
            this.snackBar
          );
          if (errorMsg === FAILURE) return;
        }
      }
      // }
      if (errorMsg === SUCCESS) {
        const userCredentials = this.commonService.getUserCredentials();
        const updateData = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: [differingValue],
          collection: this.collection,
          viewMapId: this.genericViewMapId,
          action: 1,
          // query: [['_id', 'in', [this.resourceId]]],
        };

        if (Object.keys(differingValue).length > 0) {
          this.isBodyLoading = true;
          if (this.bodyContainer) {
            this.gridInits = 0;
            this.bodyContainer.nativeElement.style.display = 'none';
          }
          if (this.timeOutId == undefined) this.loaderFallBackCondition();

          this.backendService.write(updateData).subscribe(
            (result: any) => {
              let apiResponse = returnAPIStatus(result.data);
              if (apiResponse.success) {
                let error = false;

                result.data.forEach((d: any) => {
                  if (!API_SUCCESS.includes(d.status)) {
                    error = true;
                    this.snackBar.openFromComponent(
                      ToasterComponent,
                      showAPIStatus([], d.message, 'write')
                    );
                  }
                });
                if (!error) {
                  this.commonService.resetGlobalFormValue();
                  const qParams = this.activatedRoute.snapshot.queryParams;
                  let developerMode = this.commonService.getDeveloperMode();
                  let developerAccess = this.commonService.getDeveloperAccess();
                  if (developerMode == true && developerAccess == false) {
                    developerMode = false;
                    this.commonService.setDeveloperModeSubscription(
                      developerMode
                    );
                  }
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(result.data, result.message)
                  );

                  this.route.navigate(['/list'], {
                    queryParams: {
                      collection: qParams['collection'],
                      collectionId: qParams['collectionId'],
                      tabId: qParams['tabId'],
                      developer: developerMode,
                      // key: qParams['key'],
                    },
                  });
                }
              } else {
                this.isBodyLoading = false;
                if (this.bodyContainer) {
                  this.bodyContainer.nativeElement.style.opacity = '0';
                  this.bodyContainer.nativeElement.style.display = 'block';

                  setTimeout(() => {
                    this.bodyContainer.nativeElement.style.transition =
                      'opacity 0.3s ease-in-out';
                    this.bodyContainer.nativeElement.style.opacity = '1';
                  }, 10); // Small delay to ensure transition works
                }
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    [],
                    result.data[apiResponse.failedIndex || 0].message,
                    'write'
                  )
                );
              }
            },
            (error) => {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus([], error.error.message)
              );
            }
          );
        }
        console.log('Add Record has been called');
      } else {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], 'No data to save', 'write')
        );
      }
    } else {
      this.globalSubmit(element);
    }
  }

  addResource(element: FieldInterface) {
    console.log('THESE ARE THE VALUES FROM FORM ', element, this.resourceId);
    if (this.resourceId == 'addResource' || this.resourceId == 'addRecord') {
      let updateFields: any = {};

      let formValues = this.commonService.getGlobalFormValue();
      const differingValue = getNewValuesForDifferingKeys(
        formValues.oldValue,
        formValues.newValue,
        false
      );
      console.log(
        'THESE ARE THE VALUES FROM FORM',
        formValues.oldValue,
        formValues.newValue,
        differingValue
      );

      //THIS IS HARDCODE FIX TEMPRRARY
      if (
        differingValue?.uniquecode &&
        differingValue.uniquecode != 'UT_PIE 2861'
      ) {
        if (isPresent(differingValue.groupBy1)) delete differingValue.groupBy1;
      }
      if (differingValue.hasOwnProperty('ostatus')) {
        differingValue['ostatus'] = 0;
      }
      if (this.collection == 'reports' || this.collection == 'widgets') {
        if (differingValue.hasOwnProperty('uniquecode')) {
          delete differingValue['uniquecode'];
        }
      }

      let keys = Object.keys(differingValue);
      let matchingFields = this.findMatchingFields(
        this.genericGridsterPolicy['body'],
        keys
      );
      if (keys.length > 0) {
        matchingFields = matchingFields.concat(
          this.findMatchingFields(this.gridsterPolicy['body'], keys)
        );
      }
      let errorMsg = FAILURE;
      const diffKeys = Object.keys(differingValue);
      for (let key of diffKeys) {
        // let unflattenObj = unflattenObject(formValues[key]);
        // updateFields = deepMerge(unflattenObj, updateFields);
        // console.log('Add resource has been called', unflattenObj);
        const foundField = matchingFields.find((item: any) => item[key]);
        if (foundField) {
          let policyItem = foundField[key];
          errorMsg = fieldValidationAccordingToValueType(
            policyItem,
            differingValue,
            key,
            this.snackBar
          );
          if (errorMsg === FAILURE) return;
        }
      }
      if (errorMsg === SUCCESS) {
        let typeCollection =
          this.collection.substring(0, this.collection.length - 1) + 'types_id';
        differingValue[typeCollection] = this.resourceType;

        if (this.collection == 'widgets') {
          const valueKeys = Object.keys(differingValue);
          let keyToBeRemoved = '';
          valueKeys.forEach((key) => {
            if (
              key.includes('groupBy') &&
              this.data['uniquecode'] != 'UT_PIE 2861'
            ) {
              // keyToBeRemoved=key
              delete differingValue[key];
            }
          });
        }

        const userCredentials = this.commonService.getUserCredentials();
        const updateData = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: [differingValue],
          collection: this.collection,
          viewMapId: [this.genericViewMapId],
          action: 1,
          typeId: this.resourceType,
          // query: [['_id', 'in', [this.resourceId]]],
        };
        if (this.viewMapId) updateData.viewMapId.push(this.viewMapId);

        if (Object.keys(differingValue).length > 0) {
          console.log('updated data in global save', updateData);
          this.isBodyLoading = true;
          if (this.bodyContainer) {
            this.gridInits = 0;
            this.bodyContainer.nativeElement.style.display = 'none';
          }
          if (this.timeOutId == undefined) this.loaderFallBackCondition();
          this.backendService.write(updateData).subscribe(
            (result: any) => {
              let apiResponse = returnAPIStatus(result.data);
              if (apiResponse.success) {
                let error = false;

                let developerMode = this.commonService.getDeveloperMode();
                let developerAccess = this.commonService.getDeveloperAccess();
                if (developerMode == true && developerAccess == false) {
                  developerMode = false;
                  this.commonService.setDeveloperModeSubscription(
                    developerMode
                  );
                }

                result.data.forEach((d: any) => {
                  if (!API_SUCCESS.includes(d.status)) {
                    error = true;
                    this.snackBar.openFromComponent(
                      ToasterComponent,
                      showAPIStatus([], d.message, 'write')
                    );
                  }
                });
                if (!error) {
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(result.data, result.message)
                  );
                  const qParams = this.activatedRoute.snapshot.queryParams;
                  this.route.navigate(['/list'], {
                    queryParams: {
                      collection: qParams['collection'],
                      collectionId: qParams['collectionId'],
                      tabId: qParams['tabId'],
                      developer: developerMode,
                    },
                  });
                  if (!error) {
                    const qParams = this.activatedRoute.snapshot.queryParams;
                    this.route.navigate(['/list'], {
                      queryParams: {
                        collection: qParams['collection'],
                        collectionId: qParams['collectionId'],
                        tabId: qParams['tabId'],
                        developer: developerMode,
                      },
                    });
                  }
                } else {
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus([], result.data[0].message, 'write')
                  );
                }
              } else {
                this.isBodyLoading = false;
                if (this.bodyContainer) {
                  this.bodyContainer.nativeElement.style.opacity = '0';
                  this.bodyContainer.nativeElement.style.display = 'block';

                  setTimeout(() => {
                    this.bodyContainer.nativeElement.style.transition =
                      'opacity 0.3s ease-in-out';
                    this.bodyContainer.nativeElement.style.opacity = '1';
                  }, 10); // Small delay to ensure transition works
                }
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(
                    [],
                    result.data[apiResponse.failedIndex || 0].message,
                    'write'
                  )
                );
              }
            },
            (error) => {
              console.log('!! error from updateAPI');

              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus([], error.error.message)
              );
            }
          );
        }
      } else {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], 'No data to save', 'write')
        );
      }
    } else {
      this.globalSubmit(element);
    }
  }

  addWidgetModal(element: any) {
    if (!this.isMagicModeEnabled) {
      let canvasFoundInCommon: any = undefined;
      let canvasFoundInType: any = undefined;

      let modalData = {};
      //Check where the clicked canvas is present-------------
      if (this.genericGridsterPolicy !== undefined) {
        //This function checks if that canvas is present in given viewMap
        let foundInCommon = returnFieldPresentInViewMap(
          element.resourceId,
          this.genericGridsterPolicy['body']
        );
        if (foundInCommon !== undefined) {
          canvasFoundInCommon = foundInCommon;
        }
      }

      if (this.gridsterPolicy !== undefined && !this.noViewMapFound) {
        let foundInType = returnFieldPresentInViewMap(
          element.resourceId,
          this.gridsterPolicy['body']
        );
        if (foundInType !== undefined) {
          canvasFoundInType = foundInType;
        }
      }

      if (canvasFoundInCommon !== undefined && canvasFoundInType == undefined) {
        let widgetDimensions: any = [];

        let canvasChilds = Object.keys(canvasFoundInCommon.childs);
        canvasChilds.forEach((key: string) => {
          widgetDimensions.push(canvasFoundInCommon.childs[key]['1240'].layout);
        });
        modalData = {
          widgets: structuredClone(Object.values(canvasFoundInCommon.childs)),
          dashboard: {
            _id: this.resourceId,
            canvasKey: canvasFoundInCommon.key,
            viewMapId: this.entireCommonViewMap['_id'],
            viewMap: this.entireCommonViewMap,
          },
          collection: this.collection,
          typeId: this.viewMapType,
          existingWidgetDimension: widgetDimensions,
        };
      } else if (
        canvasFoundInCommon == undefined &&
        canvasFoundInType !== undefined
      ) {
        let widgetDimensions: any = [];

        let canvasChilds = Object.keys(canvasFoundInType.childs);
        canvasChilds.forEach((key: string) => {
          widgetDimensions.push(canvasFoundInType.childs[key]['1240'].layout);
        });

        modalData = {
          widgets: structuredClone(Object.values(canvasFoundInType.childs)),
          dashboard: {
            _id: this.resourceId,
            canvasKey: canvasFoundInType.key,
            viewMapId: this.entireTypeViewMap['_id'],
            viewMap: this.entireTypeViewMap,
          },
          collection: this.collection,
          typeId: this.viewMapType,
          existingWidgetDimension: widgetDimensions,
        };
      } else {
        console.error('No Canvas Found');
      }
      //-------------------------------------------------------

      const addWidgetDialog = this.dialog.open(AddWidgetModalComponent, {
        height: '80vh',
        width: '60vw',
        data: modalData,
      });
    }
  }
  changePassword(element: FieldInterface) {
    console.log('change password called in detail view');
    const changePasswordDialog = this.dialog.open(
      ChangePasswordModalComponent,
      { height: '29vh', width: '24vw' }
    );
  }
  globalFetch(element: FieldInterface) {
    // this.getViewMap();
    this.isBodyLoading = true;
    if (this.bodyContainer) {
      this.gridInits = 0;
      this.bodyContainer.nativeElement.style.display = 'none';
    }
    if (this.timeOutId == undefined) this.loaderFallBackCondition();
    this.processViewMapResponse(this.getViewMapResult, false, false, element);
  }

  globalSubmit(element: FieldInterface) {
    const formValue = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      formValue.oldValue,
      formValue.newValue
    );

    //make array of keys to match
    let keysArray = Object.keys(differingValue);
    //make an array of objects that will store the object matchedof matching keys
    //traverse through generic gridster policy first and then type specific policy if keysArray is empty
    //pop the item in keys array if matched and store in saveObjects
    //now we have a savObjects array that contains the key as well as the valueType
    //do validations and only then update
    let matchingFields = this.findMatchingFields(
      this.genericGridsterPolicy['body'],
      keysArray
    );
    if (keysArray.length > 0) {
      matchingFields = matchingFields.concat(
        this.findMatchingFields(this.gridsterPolicy['body'], keysArray)
      );
    }

    let errorMsg = SUCCESS;
    if (!this.isMagicModeEnabled) {
      // item = structuredClone(item);

      const diffKeys = Object.keys(differingValue);
      for (let key of diffKeys) {
        const foundField = matchingFields.find((item: any) => item[key]);
        if (foundField) {
          let policyItem = foundField[key];
          console.log(
            'Global Submit has been called',
            formValue,
            structuredClone(policyItem),
            structuredClone(differingValue)
          );
          errorMsg = fieldValidationAccordingToValueType(
            policyItem,
            differingValue,
            key,
            this.snackBar
          );
          console.log(
            'Global Submit has been called',
            formValue,
            structuredClone(policyItem),
            structuredClone(differingValue)
          );
          if (errorMsg === FAILURE) return;
        }
      }
    }

    // return;
    if (Object.keys(differingValue).length == 0) {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 2000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isInfo: true,
          title: 'No changes to save',
        },
      });
      return;
    }
    let value: any = {};
    if (isNotPresent(element.partialEdit) || element.partialEdit) {
      value = differingValue;
    } else {
      value = mergeOldandNewValue(formValue.oldValue, formValue.newValue);
    }
    console.log(
      'This is the value while saving detail view ',
      value,
      formValue.oldValue
    );
    if (
      formValue?.oldValue?.['commonForm1']?.uniquecode &&
      formValue?.oldValue?.['commonForm1']?.uniquecode != 'UT_PIE 2861'
    ) {
      if (isPresent(value?.groupBy1)) delete value.groupBy1;
    }
    if (errorMsg === SUCCESS) {
      if (this.collection == 'widgets') {
        const valueKeys = Object.keys(value);
        let keyToBeRemoved = '';
        valueKeys.forEach((key) => {
          if (
            key.includes('groupBy') &&
            this.genericdata['uniqueCode'] != 'UT_PIE 2861'
          ) {
            // keyToBeRemoved=key
            delete value[key];
          }
        });
      }
      const userCredentials = this.commonService.getUserCredentials();

      differingValue['_id'] = this.resourceId;
      let updateData: any = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        data: [value],
        collection: this.collection,
        typeId: this.viewMapType,
        viewMapId: [this.genericViewMapId],
        action: 1,
        // query: [['_id', 'in', [this.resourceId]]],
      };

      // if (this.collection == 'workflows') delete updateData['typeId'];
      if (this.viewMapId) updateData.viewMapId.push(this.viewMapId);

      console.log(
        'updated data in global save',
        updateData,
        this.genericdata,
        this.data
      );
      this.isBodyLoading = true;
      if (this.bodyContainer) {
        this.gridInits = 0;
        this.bodyContainer.nativeElement.style.display = 'none';
      }

      if (this.timeOutId == undefined) this.loaderFallBackCondition();
      this.backendService.updateAPI(updateData).subscribe(
        (result: any) => {
          let apiResponse = returnAPIStatus(result.data);
          if (apiResponse.success) {
            // console.log('UPDATE API RESULTS ', result);
            //!------THERE WAS FLATTEN HERE, WHICH WAS INCORRECT
            const updatedData = result.data[0].data;
            this.data = { ...this.data, ...updatedData };
            this.genericdata = { ...this.genericdata, ...updatedData };
            if (this.viewMap) {
              this.makePolicy(); //!Need to check
              this.restoreLayoutOfTypePolicy();
            }
            this.makeGenericPolicy();

            this.restoreLayoutOfGenericPolicy();
            this.commonService.resetGlobalFormValue();
            //to show updated data in widget
            if (this.collection == 'widgets') {
              // const { _id, ...withoutId } = value;
              // let oldOpts = this.commonService.getWidgetOptions(value['_id']);
              // let updatedOpts = {...oldOpts,...value}
              // this.commonService.setWidgetOptions(updatedOpts,value['_id'])
              // console.log('trying to fix widgets',this.commonService.getWidgetOptions((value as any)['_id']),value,updatedOpts)
              console.log('trying to fix widgets', value);
              this.commonService.triggerPreviewWidget(value);
            }
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus(result.data, result.message)
            );
          } else {
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus(
                [],
                result.data[apiResponse.failedIndex || 0].message
              )
            );
          }
        },
        (error) => {
          console.log('!! error from updateAPI');
          this.isBodyLoading = false;
          if (this.bodyContainer) {
            this.bodyContainer.nativeElement.style.opacity = '0';
            this.bodyContainer.nativeElement.style.display = 'block';

            setTimeout(() => {
              this.bodyContainer.nativeElement.style.transition =
                'opacity 0.3s ease-in-out';
              this.bodyContainer.nativeElement.style.opacity = '1';
            }, 10); // Small delay to ensure transition works
          }
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], '')
          );
        }
      );
    }
    return;
  }

  findMatchingFields(
    policy: { [key: string]: FieldInterface },
    keys: string[]
  ): { [key: string]: FieldInterface }[] {
    let result: { [key: string]: FieldInterface }[] = []; // Result is now an array of objects

    for (const fieldid in policy) {
      const currentField = policy[fieldid];
      let keyIndex;
      // Check if the key matches

      if (currentField.key) {
        keyIndex = keys.indexOf(currentField.key);
        if (keyIndex !== -1) {
          // Push the entire fieldid element (as an object) into the result array
          result.push({ [currentField.key]: currentField });

          // Pop the matched key from the keys array
          keys.splice(keyIndex, 1);
        }
      }

      // Recursively check childs if they exist
      if (currentField.childs) {
        const childResult = this.findMatchingFields(currentField.childs, keys);
        // Concatenate the child results into the main result array
        result = result.concat(childResult);
      }

      // Stop traversing if no keys are left to match
      if (keys.length === 0) {
        break;
      }
    }

    return result;
  }

  deleteWidgetField(policy: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: 'fields',
      // query: [
      //   ['_id', 'in', [policy._id]],
      //   // more array can be added
      // ],
      resourceIds: [policy._id],
    };
    this.isBodyLoading = true;
    if (this.bodyContainer) {
      this.gridInits = 0;
      this.bodyContainer.nativeElement.style.display = 'none';
    }
    if (this.timeOutId == undefined) this.loaderFallBackCondition();
    this.backendService.delete(data).subscribe(
      (result) => {
        console.log('!! response from delete');
        this.deleteWidgetFieldView(policy);
      },
      (error: any) => {
        console.log('!! error from delete');
      }
    );
  }

  deleteWidgetFieldView(policy: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: 'fieldviews',
      // query: [
      //   ['_id', 'in', [policy.fieldviews_id]],
      //   // more array can be added
      // ],
      resourceIds: [policy.fieldviews_id],
    };

    this.backendService.delete(data).subscribe(
      (result) => {
        this.removeWidgetFromViewMap(policy);
      },
      (error: any) => {}
    );
  }

  removeWidgetFromViewMap(policy: FieldInterface) {
    let removedFieldViewId = false;
    let updatedViewMap: any = undefined;
    if (policy.fieldviews_id) {
      let presentInCommon = this.checkIfFieldViewIsPresentInViewMap(
        this.entireCommonViewMap.view.body,
        policy.fieldviews_id
      );

      let presentInType = this.checkIfFieldViewIsPresentInViewMap(
        this.entireTypeViewMap.view.body,
        policy.fieldviews_id
      );

      //field view could be present in either of the viewMaps
      if (presentInCommon && !presentInType) {
        removedFieldViewId = removeFromViewMap(
          this.entireCommonViewMap.view['body'],
          policy.fieldviews_id
        );
        updatedViewMap = this.entireCommonViewMap;
      } else if (!presentInCommon && presentInType) {
        removedFieldViewId = removeFromViewMap(
          this.entireTypeViewMap.view['body'],
          policy.fieldviews_id
        );
        updatedViewMap = this.entireTypeViewMap;
      }

      if (removedFieldViewId) {
        const userCredentials = this.commonService.getUserCredentials();
        let data = {
          _id: updatedViewMap._id,
          view: updatedViewMap.view,
        };
        const viewMapToBeUpdated = {
          orgs_id: userCredentials.orgId,
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: [data],
          action: 1,
          collection: 'viewmaps',
        };
        // update viewMap
        this.backendService.updateAPI(viewMapToBeUpdated).subscribe(
          (result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
              this.updateResource(
                policy,
                updatedViewMap,
                presentInCommon,
                presentInType
              );
            } else {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  [],
                  result.data[apiResponse.failedIndex || 0].message
                )
              );
            }
          },
          (error: any) => {}
        );
      }
    }
  }

  updateResource(
    policy: any,
    viewMap: any,
    presentInCommon: boolean,
    presentInType: boolean
  ) {
    let widgetIds: any = [];
    let widgetCardFields: any = [];
    let widgetData: any;
    if (presentInCommon && !presentInType) {
      widgetCardFields = structuredClone(this.widgetCardFieldsInCommon);
      widgetData = this.widgetDataPerCanvasKeyInCommon;
    } else if (!presentInCommon && presentInType) {
      widgetCardFields = structuredClone(this.widgetCardFieldsInType);
      widgetData = this.widgetDataPerCanvasKeyInType;
    }

    let data: any = {};

    if (widgetData[policy.canvasId] !== undefined) {
      widgetData[policy.canvasId].forEach((widgets: any) => {
        if (widgets._id !== policy.resourceId) {
          widgetIds.push(widgets._id);
        }
      });
    }

    data['_id'] = this.resourceId;
    data[policy.canvasId] = widgetIds;
    const userCredentials = this.commonService.getUserCredentials();
    const updateData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      collection: this.collection,
      viewMapId: viewMap._id,
      action: 1,
    };

    if (this.viewMapType !== undefined) {
      updateData['typeId'] = this.viewMapType;
    }
    this.backendService.updateAPI(updateData).subscribe(
      (result) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], result.data[apiResponse.failedIndex || 0].message)
          );
        }
        // this.mockGetViewMap();
      },
      (error) => {}
    );
  }

  checkIfFieldViewIsPresentInViewMap(
    viewMap: any,
    fieldviews_id: string
  ): boolean {
    for (let key in viewMap) {
      if (viewMap.hasOwnProperty(key)) {
        // Check if the object has the 'fieldviews_id'
        if (viewMap[key].fieldviews_id === fieldviews_id) {
          return true;
        }

        // Recursively search in 'childs' if it exists
        if (viewMap[key].childs) {
          const result = this.checkIfFieldViewIsPresentInViewMap(
            viewMap[key].childs,
            fieldviews_id
          );
          if (result) {
            return true; // Return true if found in recursion
          }
        }
      }
    }

    // Return false if no match is found at any level
    return false;
  }

  //calls read API for just the tabs
  getTabData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    tabInfo: any,
    isGeneric?: boolean,
    element?: FieldInterface
  ) {
    console.log(
      '$getting generic view map',
      isGeneric,
      structuredClone(element),
      tabInfo
    );
    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');
    const userCredentials = this.commonService.getUserCredentials();
    const readSource = isNotPresent(element?.readSource)
      ? 0
      : element?.readSource;

    if (Object.keys(newFieldFormat).length > 1) {
      const data = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        fields: { ...newFieldFormat, query: `_id eq '${this.resourceId}' ` },
        fieldViews: fieldviews_id.filter((fv_id) => fv_id != null),
        conditionSource: `getSource eq ${readSource}`,
        collection: this.collection,
      };
      //this loader should only come in user mode
      // if (!this.isMagicModeEnabled) {
      //   this.isLoading = true;
      //   this.isBodyLoading = true;
      // }
      this.backendService.readv4(data).subscribe(
        (result: any) => {
          //
          if (isGeneric) {
            this.genericFields.concat(result.result.fields);
            this.genericFieldViews.concat(result.result.fieldView);
            this.genericdata = { ...this.genericdata, ...result.result.data };
            this.commonService.setViewInformation(
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              true
            );
          } else {
            this.fields.concat(result.result.fields);
            this.fieldViews.concat(result.result.fieldView);
            this.data = { ...this.data, ...result.result.data };
            this.commonService.setViewInformation(
              this.fields,
              this.fieldViews,
              this.data,
              false
            );
          }
          // makeGridsterPolicy()
          // ! softCode this later

          if (isGeneric) {
            makeGridsterPolicy(
              this.genericGridsterPolicy['body'][tabInfo.tabContainerId][
                '1240'
              ]['childs'][tabInfo.tabKey].childs,
              result.result.fields,
              result.result.fieldView,
              this.genericdata,
              0,
              0,
              0,
              this.commonService
            );

            const containerArray = findObjectWithValRepresentation(
              this.genericGridsterPolicy['body'][tabInfo.tabContainerId][
                '1240'
              ]['childs'][tabInfo.tabKey].childs,
              '1240',
              26,
              []
            );
            const isMagicEnabled = this.commonService.getMagicMode();
            // containerKeys.forEach((key) => {
            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
            tabInfo['type'] = 'policy';
            this.commonService.setTabPolicy(tabInfo);
            this.commonService.emitGenericGridster(this.genericGridsterPolicy);
            if (!this.viewMapType) {
              this.commonService.emitGridster(this.genericGridsterPolicy);
              //
              this.commonService.setMagicModeLoaderListener(false);
            }
          } else {
            makeGridsterPolicy(
              this.gridsterPolicy['body'][tabInfo.tabContainerId]['1240'][
                'childs'
              ][tabInfo.tabKey].childs,
              result.result.fields,
              result.result.fieldView,
              this.data,
              0,
              0,
              0,
              this.commonService,
              null,
              null,
              null,
              'body'
            );
            const containerArray = findObjectWithValRepresentation(
              this.gridsterPolicy['body'][tabInfo.tabContainerId]['1240'][
                'childs'
              ][tabInfo.tabKey].childs,
              '1240',
              26,
              []
            );
            const isMagicEnabled = this.commonService.getMagicMode();
            // containerKeys.forEach((key) => {
            containerArray.forEach((containerObject: any) => {
              const output = fixLayoutWithScreenSize(
                containerObject['1240'].childs,
                rowsBasedOnValRepresentation,
                '1240',
                isMagicEnabled,
                this.commonService
              );
              const maxHeight = Math.max(
                output.maxHeight[0],
                output.maxHeight[1]
              );
              containerObject['1240'].layout.rows =
                Math.ceil(maxHeight * 1.5) + 5;
            });
            tabInfo['type'] = 'policy';
            console.log('SETTING TAB POLICY', tabInfo);
            this.commonService.setTabPolicy(tabInfo);

            this.commonService.emitGridster(this.gridsterPolicy);
            //
            this.commonService.setMagicModeLoaderListener(false);
          }
          console.log('ADDINGAFECTE');
          addAffectee(this.commonService);
        },
        (error) => {
          console.log('!! error from read', error);
          this.commonService.setMagicModeLoaderListener(false);

          this.isLoading = false;
        }
      );
    } else {
      this.isLoading = false;
      if (isGeneric) {
        this.genericGridsterPolicy['header'] = {};
        this.genericGridsterPolicy['body'] = {};
      } else {
        this.gridsterPolicy['header'] = {};
        this.gridsterPolicy['body'] = {};
      }
    }
  }

  utcToEpoch(datestring: Date) {
    const date = new Date(datestring);
    return Math.floor(date.getTime() / 1000);
  }
  throwError(message: string) {
    this.snackBar.openFromComponent(
      ToasterComponent,
      showAPIStatus([], message)
    );
  }
  isNumeric(str: string) {
    // Regular expression to check if the string contains only digits
    const regex = /^\d+$/;
    return regex.test(str);
  }

  isPolicyPresent(policy: any): boolean {
    const childKeys = Object.keys(policy);
    let length = childKeys.length;

    return length > 0;
  }

  loaderFallBackCondition() {
    //fallback condition if loading not stopped
    this.timeOutId = setTimeout(() => {
      let style = this.bodyContainer.nativeElement.style.display;

      if (this.isBodyLoading && style != 'block') {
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
                'padding-top': '0.5rem',
              },
            },
          },
        });
        this.isBodyLoading = false;
        if (this.bodyContainer) {
          this.bodyContainer.nativeElement.style.opacity = '0';
          this.bodyContainer.nativeElement.style.display = 'block';

          setTimeout(() => {
            this.bodyContainer.nativeElement.style.transition =
              'opacity 0.3s ease-in-out';
            this.bodyContainer.nativeElement.style.opacity = '1';
          }, 10); // Small delay to ensure transition works
        }
      }
    }, LOADER_FALLBACK_TIMEOUT);
  }

  setBreadCrumb(
    element: any,
    url: any,
    queryParams: any,
    popped?: BreadcrumbInterface[]
  ) {
    const crumb = { name: element.name, url: url, params: queryParams };

    this.breadcrumb = this.commonService.breadcrumb;
    console.log(
      'Main component.ts common setBreadCrumb ',
      this.breadcrumb,
      ' crumb ',
      crumb
    );
    if (
      compareUrlAndObject(
        this.route.url,
        this.breadcrumb[this.breadcrumb.length - 2]
      )
    ) {
      console.log('Detail component common if condition');
      popped = JSON.parse(sessionStorage.getItem('poppedItem') as string) || [];
      popped?.push(this.breadcrumb[this.breadcrumb.length - 1]);
      this.breadcrumb = this.breadcrumb.splice(0, this.breadcrumb.length - 1);
    } else {
      const lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
      const secondLastCrumb = this.breadcrumb[this.breadcrumb.length - 2];
      // let poppedItems : BreadcrumbInterface [] = []
      console.log('Detail component else common is here', lastCrumb);
      // crumb.url != lastCrumb.url ||
      if (
        !this.breadcrumb.length ||
        (lastCrumb &&
          crumb &&
          lastCrumb.params.collectionId != crumb.params.collectionId) ||
        lastCrumb.params.tabId != crumb.params.tabId ||
        (secondLastCrumb &&
          secondLastCrumb.url == 'graphical' &&
          crumb.url == lastCrumb.url) ||
        (crumb.url != lastCrumb.url &&
          crumb.params.collectionId == lastCrumb.params.collectionId)
      ) {
        console.log('Detail component.ts common else inside if stasified');
        if (
          (secondLastCrumb &&
            secondLastCrumb.url == 'graphical' &&
            crumb.url == lastCrumb.url) ||
          (lastCrumb.params.collectionId != crumb.params.collectionId &&
            lastCrumb.params.tabId != crumb.params.tabId)
        ) {
          this.breadcrumb.pop();
        }
        console.log('Detail component.ts common breadcrumb ', this.breadcrumb);
        this.breadcrumb.push(crumb);
      }
    }
    this.commonService.setBreadcrumb(this.breadcrumb, popped);
  }

  runTest = async (element: FieldInterface) => {
    let result: any;
    // element.name = 'Loading...'
    // const testName = 'MMListDragDrop';
    // const subTestName = 'type 1 Integer field at random column';

    const formValue = this.commonService.getGlobalFormValue();

    const testName = formValue.oldValue.commonForm1.name;
    const subTestName = formValue.newValue.commonForm1.subtestnametwo
      ? formValue.newValue.commonForm1.subtestnametwo
      : formValue.oldValue.commonForm1.subtestnametwo;

    console.log('runTest for:', testName, subTestName, formValue);

    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 30000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isSuccess: true,
        title: `Loading...`,
        message: `${testName}: ${subTestName}`,
      },
    });

    try {
      const response = await fetch(
        window.location.protocol +
          '//' +
          window.location.hostname +
          '/api/runPlaywrightTests',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ testName, subTestName }),
        }
      );

      if (response.ok) {
        // Parse the JSON response
        const responseData = await response.json();
        this.reportHtml = responseData.report;
        result = responseData.result;
        console.log('Test started successfully', response, this.reportHtml);

        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: result.includes('passed'),
            isError: result.includes('failed'),
            title: `${result}`,
            message:
              subTestName && subTestName.length > 0 && subTestName != 'none'
                ? `${testName}: ${subTestName}`
                : `${testName}`,
          },
        });
      } else {
        const error = await response.json();
        console.error('Error:', error);
        alert('Test failed: ' + error.details || 'Unknown error');
      }
    } catch (err) {
      console.error('Request failed:', err);
    }
    // element.name = result
  };

  showReport(element: FieldInterface) {
    if (this.reportHtml) {
      // Create a Blob URL for the HTML content
      const blob = new Blob([this.reportHtml], { type: 'text/html' });
      const url = URL.createObjectURL(blob);

      // Open the report in a new tab
      window.open(url, '_blank');
    } else {
      // alert('No report available, Run a test first.');
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: `No report available`,
          message: `Run a test first.`,
        },
      });
    }
  }
}
