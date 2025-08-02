import { query } from '@angular/animations';
import {
  Component,
  ElementRef,
  Inject,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GridStackOptions } from 'gridstack';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  API_SUCCESS,
  DEFAULT_WIDGET_DIMENSIONS,
  FAILURE,
  FORM_KEYS_FOR_WIDGET_AFFECTED,
  LOADER_FALLBACK_TIMEOUT,
  rowsBasedOnValRepresentation,
  SUCCESS,
  WIDGET_AFFECTED_KEYS,
} from 'src/app/utilities/constants/constants';
import {
  addAffectee,
  fieldValidationAccordingToValueType,
  filterTimeOptions,
  findObjectByKey,
  findObjectWithValRepresentation,
  fixLayoutWithScreenSize,
  getKeysFromViewMap,
  getNewValuesForDifferingKeys,
  getStartStopTime,
  insertRectangles,
  isNotPresent,
  makeGridsterPolicy,
  processWidgetAffecteds,
  newGETFormat,
  returnAPIStatus,
  showAPIStatus,
  isPresent,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-detail-view-modal',
  templateUrl: './detail-view-modal.component.html',
  styleUrls: ['./detail-view-modal.component.scss'],
})
export class DetailViewModalComponent implements OnInit, OnDestroy {
  modalName: string = '';
  isBodyLoading!: boolean;
  genericGridsterPolicy: any = { header: {}, body: {}, footer: {} };
  gridsterPolicy: any = { header: {}, body: {}, footer: {} };
  noViewMapFound: any = true;
  isMagicModeEnabled: any;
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
  viewMap!: ViewMapInterface;
  genericViewMapId!: string;
  genericViewMap!: ViewMapInterface;
  sfgData!: any;
  tableData!: { [key: string]: any };
  viewMapType!: string;
  genericContainerHeight: any;
  collectionType: any = true;
  viewMapId: any;
  otherViewMapsMappedAgainstFieldId!: {};
  collection: string = '';
  resourceId: string = 'addResource';
  route: any;
  pageListener: any;
  typeId!: string;
  entireTypeViewMap!: any;
  entireCommonViewMap!: any;
  gridInitSubscription: any;
  numberOfGridsForLoaderInit: number = 0;
  gridInits: number = 0;
  @ViewChild('bodyContainer') bodyContainer!: ElementRef;
  subscription: any;
  viewMapRecordSubscription: any;
  hardcodeAffectedSubscription!: Subscription;
  viewMapMode!: boolean;
  commonViewMapSubscription: any;
  isGenericSelected: any;
  collectionId: any = '00056390';
  activatedRouteSubscription: any;
  activatedRoute: any;
  resourceType: any;
  socketService: any;
  isWorkflow!: boolean;
  navigationKey: any;
  getTriggerGetViewMapSubscription: any;
  updateDataInPolicySubscription: any;
  genericFields: any;
  genericFieldViews: any;
  genericdata: any;
  fields: any;
  fieldViews: any;
  data: any;
  magicListener: any;
  isLoading!: boolean;
  closeButtonPolicy: { [key: string]: any } = {
    edit: { isEditable: true },
    '1240': {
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
      isVisible: true,
      edit: { isEditable: true },
      stroke: false,
      white: true,
      elementType: 11,
    },
  };
  addBtn = {
    valRepresentation: 2,
    fIcon: '',
    theme: {
      border: '#326EE9 1px solid !important',
      'margin-left': '24px',
      // width: '61px !important',
      height: '32px !important',
      'border-radius': '4px !important',
      color: '#326EE9',
      'font-family': 'Poppins',
      stroke: '#326EE9 !important',
      display: 'flex',
      'align-items': 'center',
      cursor: 'pointer',
      background: '#fff',
    },
    name: 'Create Widget',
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
  isApiCalled!: boolean;
  alreadyAddedWidgetsInArray: any = [];
  alreadyAddedWidgets: string = '';
  selectedWidgets: any = [];
  dataToBeUpdated: any = {
    resource: {},
    widgetViewMaps: [],
    resourceViewMapView: {},
    fields: [],
    fieldViews: [],
  };
  timeOutId!: ReturnType<typeof setTimeout>;
  readCalled: boolean = true;

  constructor(
    private commonService: CommonService,
    public dialogRef: MatDialogRef<DetailViewModalComponent>,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
  ) {}

  ngOnDestroy(): void {
    this.commonService.setDetailViewModal(false);
    this.gridInitSubscription?.unsubscribe();
    this.hardcodeAffectedSubscription?.unsubscribe();
    this.commonService.setPreviewOpenedStatus(true);
    this.commonService.setWidgetOptions({}, 'readResource');
    this.commonService.resetGlobalFormValue();
    this.commonService.setViewInformation([], [], {}, false);
    this.commonService.setViewInformation([], [], {}, true);
    this.commonService.resetTabIndexes();
  }
  ngOnInit(): void {
    let modelFields = this.commonService.getNavbarFieldsData();
    this.commonService.setPreviewOpenedStatus(false);
    let matchingType: any = modelFields.find((obj) => obj.key == 'widgets');
    console.log(' dialogData', this.dialogData, matchingType);

    if (matchingType) {
      this.collectionId = matchingType['_id'];
    }
    this.commonService.setDetailViewModal(true);
    this.collection = this.dialogData.collection;
    this.typeId = this.dialogData.element._id;
    this.viewMapType = this.typeId;

    this.modalName = this.dialogData.element.name;
    this.resourceId = this.dialogData.resourceId;
    this.commonService.setResourceID(this.resourceId);
    this.isLoading = true;
    this.isBodyLoading = true;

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
              case 'UT_PICT3655':
                element.type = 'pictorialWidget';
                break;
              default:
                element.type = undefined;
                break;
            }
          }
          // your code here
          if (element.type != 'valuechange') {
            console.log(
              'affected triggered hardcode',
              structuredClone(element),
              /^src\d+$/.test(element.changed),
              WIDGET_AFFECTED_KEYS.includes(element.type),
            );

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
            if (!this.isMagicModeEnabled)
              processWidgetAffecteds(
                element,
                this.gridsterPolicy,
                this.commonService,
                this.data,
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

    this.gridInitSubscription = this.commonService
      .getGridInitialized()
      .pipe(
        filter((element: string) => {
          return element != undefined && element.includes('container');
        }),
      )
      .subscribe((element: string) => {
        console.log(
          '$GRIDINIT ',
          element,
          this.gridInits,
          this.numberOfGridsForLoaderInit,
        );
        if (element == 'containerInit') {
          this.numberOfGridsForLoaderInit += 1;
        } else if (element == 'containerDestroy') {
          this.numberOfGridsForLoaderInit -= 1;
        } else if (element == 'container') {
          this.gridInits += 1;
          // this.isBodyLoading = true;
          if (
            this.bodyContainer &&
            this.gridInits == this.numberOfGridsForLoaderInit
          ) {
            console.log('Stop the loader now', this.timeOutId);
            if (this.collectionType == true) {
              let genericGrids = Object.keys(
                this.entireCommonViewMap?.view?.body,
              ).length;

              let typeSpecificGrids = 0;
              if (this.entireTypeViewMap) {
                typeSpecificGrids = Object.keys(
                  this.entireTypeViewMap?.view?.body,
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
                console.log('GRIDINIT DONE');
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
    this.getViewMap(this.typeId);
    this.getViewMap('00000000', true);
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
  findMatchingFields(
    policy: { [key: string]: FieldInterface },
    keys: string[],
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
  addRecord(element: FieldInterface) {
    let updateFields: any = {};

    let formValues = this.commonService.getGlobalFormValue();
    const differingValue = getNewValuesForDifferingKeys(
      formValues.oldValue,
      formValues.newValue,
      false,
    );
    console.log('This is the widget type id', differingValue);
    const resourceType = this.commonService.getResourceType();
    if (
      differingValue['widgettypes_id'] &&
      differingValue['widgettypes_id'] != resourceType
    ) {
      differingValue['widgettypes_id'] = resourceType;
    }
    if (
      differingValue?.uniquecode &&
      differingValue.uniquecode != 'UT_PIE 2861'
    ) {
      if (isPresent(differingValue.groupBy1)) delete differingValue.groupBy1;
    }
    let keys = Object.keys(differingValue);
    let matchingFields = this.findMatchingFields(
      this.genericGridsterPolicy['body'],
      keys,
    );
    if (keys.length > 0) {
      matchingFields = matchingFields.concat(
        this.findMatchingFields(this.gridsterPolicy['body'], keys),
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
          this.snackBar,
        );
        if (errorMsg === FAILURE) return;
      }
    }
    // }
    if (errorMsg === SUCCESS) {
      if (this.collection == 'widgets') {
        const valueKeys = Object.keys(differingValue);
        let keyToBeRemoved = '';
        console.log(
          'DLEELLELELE ',
          this.genericdata['uniqueCode'],
          this.data['uniquecode'],
        );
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
        viewMapId: [this.genericViewMapId, this.viewMapId],
        action: 1,
        typeId: this.typeId,
        // query: [['_id', 'in', [this.resourceId]]],
      };

      if (Object.keys(differingValue).length > 0) {
        this.isBodyLoading = true;
        if (this.bodyContainer) {
          this.gridInits = 0;
          this.bodyContainer.nativeElement.style.display = 'none';
        }
        // if (this.timeOutId == undefined) this.loaderFallBackCondition();

        this.backendService.write(updateData).subscribe(
          (result: any) => {
            // this.commonService.setViewInformation([],[],{},true)

            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
              let error = false;

              result.data.forEach((d: any) => {
                if (!API_SUCCESS.includes(d.status)) {
                  error = true;
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus([], d.message, 'write'),
                  );
                }
              });
              if (!error) {
                this.commonService.resetGlobalFormValue();
                // const qParams = this.activatedRoute.snapshot.queryParams;
                let developerMode = this.commonService.getDeveloperMode();
                let developerAccess = this.commonService.getDeveloperAccess();
                if (developerMode == true && developerAccess == false) {
                  developerMode = false;
                  this.commonService.setDeveloperModeSubscription(
                    developerMode,
                  );
                }
                this.snackBar.openFromComponent(
                  ToasterComponent,
                  showAPIStatus(result.data, result.message),
                );
                console.log('result.data ', result);
                this.selectedWidgets.push(result?.data[0]?.data?._id);
                this.updateDashboard();
                // this.route.navigate(['/list'], {
                //   queryParams: {
                //     collection: qParams['collection'],
                //     collectionId: qParams['collectionId'],
                //     tabId: qParams['tabId'],
                //     developer: developerMode,
                //     // key: qParams['key'],
                //   },
                // });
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
                  'write',
                ),
              );
            }
            setTimeout(() => {
              this.isApiCalled = false;
            }, 1000);
          },
          (error) => {
            this.isApiCalled = false;
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus([], error.error.message),
            );
          },
        );
      }
      console.log('Add Record has been called');
    } else {
      this.isApiCalled = false;
      this.snackBar.openFromComponent(
        ToasterComponent,
        showAPIStatus([], 'No data to save', 'write'),
      );
    }
  }

  viewMapTypes(arg0: string, data: any, viewMapTypes: any) {
    throw new Error('Method not implemented.');
  }
  close() {
    this.dialogRef.close();
  }

  updateDashboard() {
    let dashboardData = this.dialogData.addWidgetData.dashboard;
    this.dialogData.addWidgetData.widgets.forEach((widget: any) => {
      if (Array.isArray(widget.value)) {
        this.alreadyAddedWidgets += "'" + widget.value + "', ";
        this.alreadyAddedWidgetsInArray.push(...widget.value);
      }
    });
    let data: any = {};

    data[dashboardData.canvasKey] = this.alreadyAddedWidgetsInArray.concat(
      this.selectedWidgets,
    );

    //!TEMPORARY FIX OF ARRAY OF ARRAY INSERTING IN CANVAS KEY IN DASHBOARD
    let widgetIds: any = [];

    data[dashboardData.canvasKey].forEach((element: any) => {
      if (typeof element == 'string') {
        widgetIds.push(element);
      } else if (Array.isArray(element)) {
        element.forEach((id: string) => {
          widgetIds.push(id);
        });
      }
    });

    data[dashboardData.canvasKey] = widgetIds;
    data['_id'] = dashboardData['_id'];
    this.dataToBeUpdated['resource'] = data;

    const userCredentials = this.commonService.getUserCredentials();
    const viewMapData: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      collection: 'dashboards',
      viewMapId: dashboardData.viewMapId,
      action: 1,
    };

    if (
      this.dialogData.addWidgetData.typeId !== undefined &&
      this.dialogData.addWidgetData.typeId !== ''
    ) {
      viewMapData['typeId'] = this.dialogData.addWidgetData.typeId;
    }

    this.backendService.updateAPI(viewMapData).subscribe(
      (result) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          this.callGetViewMaps(this.selectedWidgets);
        } else {
          this.showToaster(
            { isError: true },
            result.data[apiResponse.failedIndex || 0].message,
          );
        }
      },
      (error) => {
        if (error.status == 401) {
          this.dialogRef.close();
        }
        this.showToaster(
          { isError: true },
          'Failed to add widget. Please try again.',
        );
      },
    );
  }

  callGetViewMaps(selectedWidgets: any) {
    let viewMaps: any = {};
    let fetchedViewMaps = -1;
    this.commonService.setGraphicData({ isLoading: true, data: null });
    const widgetField = this.commonService.getNavbarFields();
    const selectedModal = this.commonService.getClickedNavbarField();
    console.log(
      'These are selected widgets',
      selectedWidgets,
      this.collection,
      selectedModal,
      widgetField,
    );
    let source = '';
    for (const obj in widgetField) {
      if (obj == 'widgets') {
        source = widgetField[obj];
      }
    }

    this.dialogRef.close();
    selectedWidgets.forEach((widgetId: string, index: number) => {
      const userCredentials = this.commonService.getUserCredentials();
      const viewMapData = {
        orgs_id: userCredentials.orgId,
        // departments_id: '00000001',
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        source: source,
        resourceId: widgetId,
        viewType: 4,
      };

      this.backendService.getViewMap(viewMapData).subscribe(
        (result: any) => {
          fetchedViewMaps++;
          viewMaps[widgetId] = result.result.viewmaps[0];
          this.dataToBeUpdated['widgetViewMaps'].push(viewMaps[widgetId]);

          if (fetchedViewMaps == selectedWidgets.length - 1) {
            this.createFields(viewMaps);
          }
        },
        (err) => {
          this.isLoading = false;
          this.showToaster(
            { isError: true },
            'Failed to add widget. Please try again.',
          );
        },
      );
    });
  }

  createFields(viewMaps: any) {
    const userCredentials = this.commonService.getUserCredentials();

    let fieldData = {
      fType: 15,
      dbConfig: {
        source: 'dashboards',
        idex: false,
        dbType: 0,
        primaryKey: '_id',
      },
    };
    const data: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [],
      collection: 'fields',
      action: 1,
    };

    let widgetKeys = Object.keys(viewMaps);

    widgetKeys.forEach((key: string) => {
      let fData: any = structuredClone(fieldData);
      fData['value'] = [key];
      data.data.push(fData);
    });

    let fieldToViewMapMapping: any = {};

    this.backendService.write(data).subscribe(
      (result: any) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          let isError = false;
          result.data.forEach((field: any) => {
            if (viewMaps[field.data.value]) {
              fieldToViewMapMapping[field.data._id] =
                viewMaps[field.data.value];
            }
            const canvasState = this.commonService.getCanvasState('canvas');
            this.commonService.setCanvasState(field.data.key, canvasState);
            this.dataToBeUpdated['fields'].push(field.data);
          });

          // if (isError) {
          //   this.showToaster(
          //     { isError: true },
          //     'Failed to add widget. Please try again.',
          //   );
          //   this.commonService.setGraphicData({
          //     isLoading: false,
          //     data: null,
          //   });
          // } else {
          this.createFieldViews(viewMaps, result.data, fieldToViewMapMapping);
          // }
        } else {
          this.showToaster({ isError: true }, result.data[0].message);
          this.commonService.setGraphicData({
            isLoading: false,
            data: null,
          });
        }
      },
      (error) => {
        this.showToaster(
          { isError: true },
          'Failed to add widget. Please try again.',
        );
        this.commonService.setGraphicData({
          isLoading: false,
          data: null,
        });
      },
    );
  }

  createFieldViews(viewMaps: any, fields: any, fieldToViewMapMapping: any) {
    const userCredentials = this.commonService.getUserCredentials();

    let fieldViewData: any = {
      name: '',
      fields_id: '',
      view: {
        '1240': {
          valRepresentation: 35,
          layout: {
            rows: 1,
            cols: 1,
            x: 0,
            y: 0,
          },
          isVisible: true,
        },
      },
    };
    let data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [],
      collection: 'fieldviews',
      action: 1,
    };

    let fieldViewsData: any = [];

    let objectKeys = Object.keys(viewMaps);
    let newWidgets: any = [];
    let viewMapObjects: any = {};
    let occupiedWidgets = this.dialogData.addWidgetData.existingWidgetDimension;
    objectKeys.forEach((key: string) => {
      let defaultDimensions = DEFAULT_WIDGET_DIMENSIONS['default'];
      newWidgets.push(defaultDimensions);
    });
    console.log('$newWIDGETS ', occupiedWidgets, newWidgets);
    let newPositions = insertRectangles(12, 100, occupiedWidgets, newWidgets);

    objectKeys.forEach((key: string, index: number) => {
      if (fields[index] && newPositions[index]) {
        let currentField = fields[index].data;
        let currentPosition = newPositions[index];

        let insertFieldView = structuredClone(fieldViewData);
        insertFieldView.name = currentField._id;
        insertFieldView.fields_id = currentField._id;

        insertFieldView.view['1240'].layout = currentPosition;

        fieldViewsData.push(insertFieldView);

        //construct the object to be inserted in viewMap
        viewMapObjects[currentField._id] = {
          key: currentField.key,
        };
      }
    });

    data.data = fieldViewsData;
    this.backendService.write(data).subscribe(
      (result: any) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          result.data.forEach((fieldView: any) => {
            this.dataToBeUpdated['fieldViews'].push(fieldView.data);
            if (viewMapObjects[fieldView.data.fields_id]) {
              viewMapObjects[fieldView.data.fields_id]['fieldviews_id'] =
                fieldView.data._id;

              if (fieldToViewMapMapping[fieldView.data.fields_id])
                viewMapObjects[fieldView.data.fields_id]['viewMapId'] =
                  fieldToViewMapMapping[fieldView.data.fields_id]._id;
            }
          });

          this.insertWidgetsIntoViewMap(viewMapObjects);
        } else {
          this.showToaster(
            { isError: true },
            result.data[apiResponse.failedIndex || 0].message,
          );
        }
      },
      (error) => {
        this.showToaster(
          { isError: true },
          'Failed to add widget. Please try again.',
        );
        this.commonService.setGraphicData({
          isLoading: false,
          data: null,
        });
        console.log('!! error from write', error);
      },
    );
  }

  viewMapHelperFunction(viewMap: any, canvasKey: string, viewObj: any) {
    if (viewMap !== undefined) {
      for (let obj in viewMap) {
        if (viewMap[obj].key == canvasKey) {
          if (
            !isNotPresent(viewMap[obj].childs) &&
            viewMap[obj].childs !== undefined
          ) {
            let objKeys = Object.keys(viewObj);
            objKeys.forEach((key: any) => {
              viewMap[obj].childs[key] = viewObj[key];
            });
          } else {
            viewMap[obj]['childs'] = {};
            let objKeys = Object.keys(viewObj);
            objKeys.forEach((key: any) => {
              viewMap[obj].childs[key] = viewObj[key];
            });
          }
        }
        if (
          !isNotPresent(viewMap[obj].childs) &&
          viewMap[obj].childs !== undefined
        ) {
          this.viewMapHelperFunction(viewMap[obj].childs, canvasKey, viewObj);
        }
      }
    }
  }
  insertWidgetsIntoViewMap(viewMapObjects: any) {
    let viewMapUpdated = structuredClone(
      this.dialogData.addWidgetData.dashboard.viewMap.view,
    );
    this.viewMapHelperFunction(
      viewMapUpdated.body,
      this.dialogData.addWidgetData.dashboard.canvasKey,
      viewMapObjects,
    );

    const userCredentials = this.commonService.getUserCredentials();
    const viewMapData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [
        {
          view: viewMapUpdated,
          _id: this.dialogData.addWidgetData.dashboard.viewMap['_id'],
        },
      ],
      collection: 'viewmaps',
      viewMapId: this.dialogData.addWidgetData.dashboard.viewMap['_id'],
      action: 1,
    };

    this.backendService.updateAPI(viewMapData).subscribe(
      (result) => {
        // this.dialogRef.close();
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          this.dataToBeUpdated['resourceViewMapView'] = viewMapUpdated;
          this.commonService.setGraphicData({
            isLoading: false,
            data: this.dataToBeUpdated,
          });
          this.showToaster({ isSuccess: true }, 'Widget added successfully!');
        } else {
          this.showToaster(
            { isError: true },
            result.data[apiResponse.failedIndex || 0].message,
          );
        }
      },
      (error) => {
        this.showToaster(
          { isError: true },
          'Failed to add widget. Please try again.',
        );
      },
    );
  }
  showToaster(toasterData: any, title: string) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        title: title,
        ...toasterData,
      },
    });
  }

  getViewMap(type: string, isGeneric?: boolean) {
    const userCredentials = this.commonService.getUserCredentials();

    let data: any = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      type: type,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      source: this.collectionId,
      viewType: 2,
    };

    // data['resourceId'] = this.resourceId;

    //this loader should only be there in user mode

    // if (this.timeOutId == undefined) this.loaderFallBackCondition();
    this.noViewMapFound = false;
    if (this.bodyContainer) {
      this.bodyContainer.nativeElement.style.display = 'none';
    }
    this.readCalled = false;
    this.backendService.getViewMap(data).subscribe((result: any) => {
      if (isGeneric) {
        this.genericViewMap = result.result.viewmaps[0].view;
        this.entireCommonViewMap = result.result.viewmaps[0];
        this.genericViewMapId = result.result.viewmaps[0]._id;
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
        this.getViewData(query, projection, fieldviews_id, true);
      } else {
        this.viewMap = result.result.viewmaps[0].view;
        this.entireTypeViewMap = result.result.viewmaps[0];
        this.viewMapId = result.result.viewmaps[0]._id;

        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          canvasKeys,
          tabKeys,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {}, [], {});

        let query: any = '';
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];
        this.getViewData(query, projection, fieldviews_id, false);
      }
    });
  }
  // getViewData() {}
  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    isGeneric?: boolean,
    element?: FieldInterface,
    tabKeys?: any,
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
        fieldViews: fieldviews_id.filter(
          (fv_id) => fv_id != null && fv_id != '',
        ),

        conditionSource: 'getSource eq 0',
        collection: this.collection,
      };

      this.backendService.readv4(data).subscribe(
        (result: any) => {
          // this.isLoading = false;
          // this.isBodyLoading = false;
          console.log('$MAKEPOLICY ', result.result);
          //
          this.readCalled = true;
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
          if (isGeneric) {
            this.genericFields = result.result.fields;
            this.genericFieldViews = result.result.fieldView;
            this.genericdata = result.result.data || {};
            this.genericGridsterPolicy = structuredClone(
              this.genericViewMap,
            ) as any;

            this.makePolicy(
              this.genericGridsterPolicy,
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
            );
            this.commonService.setViewInformation(
              this.genericFields,
              this.genericFieldViews,
              this.genericdata,
              true,
            );
            console.log(
              '$POLICY G',
              this.genericGridsterPolicy,
              this.genericdata,
              this.data,
            );
            this.restoreLayoutOfGenericPolicy();
          } else {
            this.fields = result.result.fields;
            this.fieldViews = result.result.fieldView;
            this.data = result.result.data || {};
            this.gridsterPolicy = structuredClone(this.viewMap) as any;
            this.commonService.setViewInformation(
              this.fields,
              this.fieldViews,
              this.data,
              false,
            );
            if (
              this.data != null &&
              result.result.data['uniquecode'] == 'UT_LINE9007'
            ) {
              this.data['mOp1'] = -1;
              this.data['mOp2'] = -1;
              this.data['mOp3'] = -1;
              this.data['mOp4'] = -1;
              this.data['mOp5'] = -1;
              this.data['mOp6'] = -1;
            }
            this.makePolicy(
              this.gridsterPolicy,
              this.fields,
              this.fieldViews,
              this.data,
            );
            this.restoreLayoutOfTypePolicy();
          }
          addAffectee(this.commonService);
        },
        (error) => {
          console.log('!! error from read');
          this.commonService.setMagicModeLoaderListener(false);

          this.isLoading = false;
        },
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
  addBtnClicked(addBtn: any) {
    if (!this.isApiCalled) this.addRecord({});

    this.isApiCalled = true;
  }

  makePolicy(policy: any, fields: any, fieldViews: any, data: any) {
    //  policy['header'] = structuredClone(this.viewMap.header) as any;
    makeGridsterPolicy(
      policy['header'],
      fields,
      fieldViews,
      data,
      0,
      0,
      0,
      this.commonService,
    );

    //  policy['body'] = structuredClone(this.viewMap.body) as any;

    makeGridsterPolicy(
      policy['body'],
      fields,
      fieldViews,
      data,
      0,
      0,
      0,
      this.commonService,
      null,
      null,
      null,
      'body',
    );
    //
  }

  isPolicyPresent(policy: any): boolean {
    const childKeys = Object.keys(policy || {});
    let length = childKeys.length;

    return length > 0;
  }
  restoreLayoutOfGenericPolicy() {
    const containerArray = findObjectWithValRepresentation(
      this.genericGridsterPolicy['body'],
      '1240',
      26,
      [],
    );

    const isMagicEnabled = this.isMagicModeEnabled;

    containerArray.forEach((containerObject: any) => {
      const output = fixLayoutWithScreenSize(
        containerObject['1240'].childs,
        rowsBasedOnValRepresentation,
        '1240',
        isMagicEnabled,
        this.commonService,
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
        [],
      );
      const isMagicEnabled = this.isMagicModeEnabled;

      // containerKeys.forEach((key) => {
      containerArray.forEach((containerObject: any) => {
        const output = fixLayoutWithScreenSize(
          containerObject['1240'].childs,
          rowsBasedOnValRepresentation,
          '1240',
          isMagicEnabled,
          this.commonService,
        );
        const maxHeight = Math.max(output.maxHeight[0], output.maxHeight[1]);
        containerObject['1240'].layout.rows = Math.ceil(maxHeight * 1.5) + 5;
      });
    }
  }
}
