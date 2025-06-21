import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { PREVIEW_FIELDS } from 'src/app/utilities/constants/constants';
import {
  addAffectee,
  findObjectByKey,
  getKeysFromViewMap,
  isNotPresent,
  makeGridsterPolicy,
  newGETFormat,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-preview-window',
  templateUrl: './preview-window.component.html',
  styleUrls: ['./preview-window.component.scss'],
})
export class PreviewWindowComponent {
  fields: any;
  fieldviews: any;
  data: any;
  constructor(
    private router: Router,
    private commonService: CommonService,
    private backendService: BackendService,
  ) {}
  widgetPolicy: any = {};
  widgetInfo!: any;
  viewmapId: any;
  @Input() widgetTypeId!: any;
  resourceId!: string;
  isLoading: boolean = true;
  element: any;
  isDetailViewModal!: boolean;
  // resourceId:any
  ngOnInit() {
    this.commonService.setPreviewOpenedStatus(false);
    this.isDetailViewModal = this.commonService.getDetailViewModal();
    if (this.isDetailViewModal) {
      this.resourceId = 'readResource';
    } else if (this.router.url.includes('resourceId')) {
      const params = new URLSearchParams(this.router.url.split('?')[1]);
      this.resourceId = params.get('resourceId') as string;
    }

    this.commonService.getPreviewWidgetListener().subscribe((value) => {
      const valueKeys = Object.keys(value);
      valueKeys.forEach((key) => {
        console.log('triggeredp', value);
        if (PREVIEW_FIELDS.FE.includes(key)) {
          this.data = { ...this.data, ...value };
          console.log('$$ UPDATED DATA ', this.data, this.element['body']);
          makeGridsterPolicy(
            this.element['header'],
            this.fields,
            this.fieldviews,
            this.data,
            0,
            0,
            0,
            this.commonService,
          );
          if (key == 'cardIconV2') {
            // this.widgetInfo = this.commonService.getWidgetInformation();
            // // this.widgetInfo = { ...this.widgetInfo, ...value };
            // this.isLoading = true;

            // let element = findObjectByKey(this.element['body'], 'cardIconV2');
            // console.log('trying to fine', element, value, this.widgetInfo);

            // // this.widgetInfo.cardIconV2 = null;

            // element.fValue = value[key];
            // element['1240'].fValue = value[key];
            // // makeGridsterPolicy(
            // //   this.element['body'],
            // //   this.fields,
            // //   this.fieldviews,
            // //   this.data,
            // //   0,
            // //   0,
            // //   0,
            // //   this.commonService,
            // //   null,
            // //   null,
            // //   null,
            // //   'widgetBody',
            // // );
            // setTimeout(() => {
            //   this.isLoading = false;
            // }, 0);
            // this.element = structuredClone(this.element);
          }
        }
      });
    });
    const userCredentails = this.commonService.getUserCredentials();
    // {
    //     "orgs_id": "00000040",
    //     "users_id": "00000090",
    //     "roles_id": "00000144",
    //     "source": "00057635",
    //     "viewType": 4,
    //     "type": "00000074"
    // }
    const navbarFields = this.commonService.getNavbarFields();
    console.log('preview init', navbarFields);
    let data = {
      orgs_id: userCredentails.orgId,
      users_id: userCredentails.userId,
      roles_id: userCredentails.roleId,
      viewType: 4,
      type: this.widgetTypeId,
      source: navbarFields['widgets'],
    };
    this.backendService.getViewMap(data).subscribe((result: any) => {
      this.viewmapId = result.result.viewmaps[0]['_id'];
      this.element = result.result.viewmaps[0]['view'];
      console.log(
        'This is the data from getview',
        result,
        this.viewmapId,
        this.element,
      );
      const [
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        canvasKeys,
        tabKeys,
      ] = getKeysFromViewMap(this.element, {}, [], [], [], {}, [], {});

      // delete fieldKeys.lineChartV2;
      this.getViewData('', fieldKeys, fieldViewIDs);
    });
  }
  ngOnDestroy() {
    this.commonService.setPreviewOpenedStatus(true);
  }
  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    isGeneric?: boolean,
    element?: FieldInterface,
    tabKeys?: any,
  ) {
    console.log('projection ', projection);
    projection = { ...projection, key: 1 };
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

        collection: 'widgets',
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
          console.log('$preview ', result.result.data);
          this.fields = result.result.fields;
          this.fieldviews = result.result.fieldView;
          this.data = result.result.data;
          makeGridsterPolicy(
            this.element['header'],
            result.result.fields,
            result.result.fieldView,
            result.result.data,
            0,
            0,
            0,
            this.commonService,
          );

          makeGridsterPolicy(
            this.element['body'],
            result.result.fields,
            result.result.fieldView,
            result.result.data,
            0,
            0,
            0,
            this.commonService,
            null,
            null,
            null,
            'widgetBody',
          );
          let widgetFieldKey = '';
          result.result.fields.forEach((field: FieldInterface) => {
            if (field.fType == 109) {
              widgetFieldKey = field.key as string;
            }
          });
          // setTimeout(() => {
            
          
          let getViewInformation = this.commonService.getAllViewInformation();
          let genericData = getViewInformation['generic'].data || {};
          let typeSpecificData = getViewInformation['typeSpecific'].data || {};

          console.log('beforecallingapi', typeSpecificData, genericData);

          // typeSpecificData.forEach((field:FieldInterface) =>{

          // })
          let typeResult: any = this.formatReadData(typeSpecificData);
          let genericResult: any = this.formatReadData(genericData);
          
          this.widgetInfo = {
            _id: this.resourceId,
            // ...typeSpecificData,
            // ...genericData,
            ...typeResult,
            ...genericResult,
            ...result.result.data,
            fieldviews: this.fieldviews,
            type: this.widgetTypeId,
          };
          console.log(
            'beforecallingapi final',
            typeSpecificData,
            genericData,
            typeResult,
            // structuredClone(this.widgetInfo),
            genericResult,
          );
          if(genericResult&&genericResult['name']!=undefined){
            this.widgetInfo['name'] = genericResult['name']
          }
          this.isLoading = false;
        // }, 100);
        },
        (error) => {
          this.isLoading = false;

          console.log('!! error from read');
          this.commonService.setMagicModeLoaderListener(false);
        },
      );
    }
  }

  formatReadData(inputData: any) {
    let result: any = {};
    if (typeof inputData === 'object' && inputData !== null) {
      for (let key of Object.keys(inputData)) {
        //ignore timeRange
        if (key == 'timeRange') {
          result[key] = inputData[key];
        } else {
          const value = inputData[key];

          // Case 1: value is an object with an _id
          if (
            value &&
            typeof value === 'object' &&
            !Array.isArray(value) &&
            '_id' in value
          ) {
            result[key] = value._id;
          }

          // Case 2: value is an array of objects with _id
          else if (Array.isArray(value)) {
            const ids = value
              .filter(
                (item) => item && typeof item === 'object' && '_id' in item,
              )
              .map((item) => item._id);

            if (ids.length > 0) {
              result[key] = ids;
            }
          }

          // Case 3: value is any other non-null primitive
          else if (value !== null) {
            result[key] = value;
          }
        }
      }
      return result;
    }
  }
}
