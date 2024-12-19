import { removeFromViewMap, showAPIStatus } from './../../../utilities/helpers';
import viewMapInterface, {
  viewMapHelperInterface,
} from './../../../utilities/interfaces/viewMap.interface';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { DisplayGrid } from 'angular-gridster2';
import * as echarts from 'echarts';
import { Subject, Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { AddWidgetModalComponent } from 'src/app/shared/atomicComponents/addWidgetModal/add-widget-modal.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  getFieldViewsOfCanvas,
  getKeysFromViewMap,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  makeGridsterPolicy,
  mergeArrayOfObjects,
  mergeArrayToObject,
  mergeArraysToArray,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
@Component({
  selector: 'app-graphical-view-component',
  templateUrl: './graphical-view.component.html',
  styleUrls: ['./graphical-view.component.scss'],
})
export class GraphicalViewComponent implements OnInit, OnDestroy {
  ctaListener!: Subscription;
  widgetDeleteSubscription!: Subscription;
  collection: string = '';
  collectionId: string = '';
  resourceId: string = '';
  firstReadFieldViews!: string[];
  firstReadProjection!: any;

  //this viewMap eventually changes to policy
  dashBoardViewMap!: any;
  canvasChildsCount!: number;
  readWidgetCount: number = 0;
  viewMap!: any;
  isHeaderLoading: boolean = true;
  isBodyLoading: boolean = true;
  isMagicModeEnabled: boolean = false;
  getFieldViewIds: any;
  getWidgetDimensions: any = [];
  widgetsViewMap: any = {};
  widgetsViewMapPerCard: any = {};
  widgetFields: any;
  widgetCardFields: any;
  widgetValuesAgainstCard: any = {};
  widgetDataPerId: any = {};
  canvasKeys: any = [];
  gridOptions = {
    animate: true,
    handle: '.drag',
    disableDrag: true,
    disableResize: true,
    staicGrid: false,
    cellHeight: 16,
    margin: 0,
    float: true,
    minRow: 1,
    maxRow: 1000,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  gridstackPolicy: any = {};
  allViewmaps: any[] = [];
  widgetDataFetched: string[] = [];
  widgetData: any = {};

  viewMapListener: Subject<any> = new Subject<any>();
  graphicDataListener!: any;
  allFields: any;
  allFieldViews: any;
  graphicData: any;
  isEmpty: boolean = false;

  constructor(
    private commonService: CommonService,
    private _backendService: BackendService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {}
  ngOnInit() {
    this.widgetDeleteSubscription = this.commonService
      .getWidgetDeleteListener()
      .subscribe((policy: any) => {
        console.log('Delete this widget ', policy);
        this.deleteWidgetField(policy);
      });

    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        console.log('CTA DATA ', ctaData);
        if (ctaData.cta) {
          if (ctaData.cta['click']?.type == 0) {
            this.ctaFunctionCaller(ctaData);
          }
        }
      });

    this.graphicDataListener = this.commonService
      .getGraphicData()
      .subscribe((data: any) => {
        console.log('GET GRAPHICDATA ', structuredClone(data));

        if (data.data) {
          this.widgetsViewMapPerCard = {};
          // let isNewWidgetViewMapLenght = this.allViewmaps.length;
          this.allViewmaps.forEach((view) => {
            if (isNotPresent(view.resourceId)) {
            } else {
              view.view.body = data.data.resourceViewMapView.body;
            }
          });
          this.allViewmaps.push(...data.data['widgetViewMaps']);
          console.log(
            'CALLING API ',
            data.data,
            structuredClone(this.allViewmaps),
          );
          this.isHeaderLoading = true;
          this.isBodyLoading = true;
          this.processViewmaps(this.allViewmaps);
          // this.mockFirstRead(readData);
        } else {
          this.isBodyLoading = data.isLoading;
        }
      });
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
        this.resourceId = params['resourceId'];
      }
      if (params['collectionId'] != undefined) {
        this.collectionId = params['collectionId'];
      }

      //re-init flag when route params are changed
      if (params['magic'] != undefined) {
        this.isMagicModeEnabled = params['magic'];
      }
    });
    this.mockGetViewMap();
  }
  ngOnDestroy(): void {
    // console.log("Widgets viewmap per card in common while destroying graphical view",this.widgetsViewMapPerCard )
    // for(let obj in this.widgetsViewMapPerCard){
    //   this.widgetsViewMapPerCard[obj]=undefined;
    // }
    // this.commonService.setWidgetPolicies(this.widgetsViewMapPerCard)
    this._backendService.stopallPeriodicCalls();
    this.commonService?.resetCanvasState();
    this.ctaListener?.unsubscribe();
    this.widgetDeleteSubscription?.unsubscribe();
    this.graphicDataListener?.unsubscribe();
    this.commonService.resetWidgetData();
    this.commonService.setWidgetInformation([]);
    this.commonService.resetWidgetOptions();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        console.log('FUNCTION: ', functionName);
        switch (functionName) {
          case 'addWidgetModal':
            this.addWidgetModal(element);
            break;
          case 'fetchWidgets':
            this.fetchWidget();
            break;
        }
      }
    }
  }
  fetchWidget() {
    const userCredentials = this.commonService.getUserCredentials();

    const readData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: this.collection,
      fieldViews: this.firstReadFieldViews,
      fields: {
        ...this.firstReadProjection,
        query: `_id eq '${this.resourceId}'`,
      },
    };

    this.isBodyLoading = true;
    this.widgetDataFetched = [];
    this.mockFirstRead(readData);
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

    this._backendService.delete(data).subscribe(
      (result) => {
        console.log('!! response from delete', result);
        this.deleteWidgetFieldView(policy);
      },
      (error: any) => {
        this.showToaster(
          { isError: true },
          'Failed to remove widget. Please try again.',
        );
        console.log('!! error from delete', error);
      },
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

    this._backendService.delete(data).subscribe(
      (result) => {
        console.log('!! response from delete', result);
        this.removeWidgetFromViewMap(policy);
      },
      (error: any) => {
        this.showToaster(
          { isError: true },
          'Failed to remove widget. Please try again.',
        );
        console.log('!! error from delete', error);
      },
    );
  }

  removeWidgetFromViewMap(policy: FieldInterface) {
    let removedFieldViewId = false;
    if (this.viewMap != undefined) {
      removedFieldViewId = removeFromViewMap(
        this.viewMap.view['body'],
        policy.fieldviews_id,
      );
    }

    if (removedFieldViewId) {
      const userCredentials = this.commonService.getUserCredentials();
      let data = {
        _id: this.viewMap._id,
        view: this.viewMap.view,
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
      this._backendService.updateAPI(viewMapToBeUpdated).subscribe(
        (result) => {
          console.log('!! response from updateAPI', result);
          this.updateDashboard(policy);
        },
        (error: any) => {
          this.showToaster(
            { isError: true },
            'Failed to remove widget. Please try again.',
          );
          console.log('!! error from updateAPI', error);
        },
      );
    }
  }

  updateDashboard(policy: any) {
    let widgetIds: any = [];
    this.widgetCardFields.forEach((widgets: any) => {
      console.log('Widgets Deleting', widgets.value, widgetIds);
      widgets.value.forEach((widgetId: any) => {
        this._backendService.stopOnePeriodicCall(widgetId);
      });
      if (widgets.value !== policy.value) {
        if (Array.isArray(widgets.value)) {
          widgets.value.forEach((id: string) => {
            if (id) widgetIds.push(id);
          });
        } else {
          if (widgets.value) widgetIds.push(widgets.value);
        }
      }
    });

    let data: any = {};
    data[this.canvasKeys[0]] = widgetIds;
    console.log('Widgets Deleting', data, widgetIds);
    data['_id'] = this.resourceId;

    const userCredentials = this.commonService.getUserCredentials();
    const updateData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [data],
      collection: 'dashboards',
      viewMapId: this.dashBoardViewMap['_id'],
      action: 1,
    };

    this.widgetsViewMapPerCard = {};

    this._backendService.updateAPI(updateData).subscribe(
      (result) => {
        console.log('!! response from updateAPI', result);
        // this.mockGetViewMap();
        this.widgetCardFields = this.widgetCardFields.filter((card: any) => {
          return card._id != policy._id;
        });
        console.log('$AFTER DELETE ', this.widgetCardFields, policy);
        let dashboardsFields: any = [];
        this.allFields.forEach((field: any) => {
          if (field.dbConfig.source != 'widgets') {
            dashboardsFields.push(field);
          }
        });
        this.dashBoardViewMap = structuredClone(this.viewMap);
        makeGridsterPolicy(
          this.dashBoardViewMap.view.header,
          dashboardsFields,
          this.allFieldViews,
          this.graphicData,
        );
        makeGridsterPolicy(
          this.dashBoardViewMap.view.body,
          dashboardsFields,
          this.allFieldViews,
          this.graphicData,
        );
        this.isBodyLoading = false;
        this.showToaster({ isSuccess: true }, 'Widget removed successfully.');
        //
      },
      (error) => {
        this.showToaster(
          { isError: true },
          'Failed to remove widget. Please try again.',
        );

        console.log('!! error from updateAPI', error);
      },
    );
  }
  showToaster(toasterData: any, title: string) {
    if (toasterData.isSuccess) {
      this.snackBar.openFromComponent(
        ToasterComponent,
        showAPIStatus([toasterData], title),
      );
    } else if (toasterData.isError) {
      this.snackBar.openFromComponent(
        ToasterComponent,
        showAPIStatus([], title),
      );
    } else {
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
  }
  addWidgetModal(element: any) {
    if (!this.isMagicModeEnabled) {
      let modalData = {
        widgets: this.widgetCardFields,
        dashboard: {
          _id: this.resourceId,
          canvasKey: this.canvasKeys[0],
          viewMapId: this.dashBoardViewMap['_id'],
          viewMap: this.viewMap,
        },
        collection: this.collection,
        existingWidgetDimension: this.getWidgetDimensions,
      };
      const addWidgetDialog = this.dialog.open(AddWidgetModalComponent, {
        height: '75vh',
        width: '60vw',
        data: modalData,
      });
    }
  }

  mockGetViewMap() {
    const userCredentials = this.commonService.getUserCredentials();

    let data: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      source: this.collectionId,
      resourceId: this.resourceId,
      viewType: 4,
    };
    this.isHeaderLoading = true;
    this.isBodyLoading = true;

    this._backendService.getViewMap(data).subscribe((getView) => {
      this.allViewmaps = getView.result.viewmaps;
      this.processViewmaps(getView.result.viewmaps);
    });
  }
  processViewmaps(viewMap: any) {
    let fieldViews: any = [];
    let projection = {};
    viewMap.forEach((viewMap: any) => {
      if (isNotPresent(viewMap.resourceId)) {
        //remember all viewmaps that we received
        this.widgetsViewMap[viewMap._id] = viewMap;
        const [fieldKeys, fieldViewIDs] = getKeysFromViewMap(
          viewMap.view,
          {},
          [],
          [],
          [],
          {},
          [],
        );
        fieldViews.push(...fieldViewIDs);
      } else {
        const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
          getKeysFromViewMap(viewMap.view, {}, [], [], [], {}, []);

        this.getFieldViewIds = [];
        getFieldViewsOfCanvas(
          viewMap.view.body,
          canvasKeys[0],
          this.getFieldViewIds,
        );

        console.log(
          'These are fieldViews inside canvas',
          viewMap,
          this.getFieldViewIds,
        );

        projection = fieldKeys;
        projection={...projection,_id:1}
        this.canvasKeys = canvasKeys;
        fieldViews.push(...fieldViewIDs);
        console.log('These are the canvas keys', canvasKeys, viewMap);
        if (this.widgetDataFetched.length == 0) {
          this.dashBoardViewMap = structuredClone(viewMap);
        } else {
          this.dashBoardViewMap.view.body = structuredClone(viewMap.view.body);
        }
        this.viewMap = structuredClone(viewMap);
        console.log('These are the canvas keys', canvasKeys, viewMap);
      }

      // this.getViewData(query, projection, fieldviews_id, isGeneric);
    });

    console.log('These are the projection', projection, fieldViews);

    const userCredentials = this.commonService.getUserCredentials();
    const readData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      collection: this.collection,
      fieldViews: fieldViews,
      fields: { ...projection, query: `_id eq '${this.resourceId}'` },
    };
    this.firstReadFieldViews = fieldViews;
    this.firstReadProjection = projection;
    this.mockFirstRead(readData);
    console.log('This is the read of second mock', readData);
  }
  mockFirstRead(apiData: any) {
    this._backendService.readv3(apiData).subscribe((read) => {
      console.log('This is the result of first read', structuredClone(read));
      this.allFields = read.result.fields;
      this.allFieldViews = read.result.fieldView;
      this.graphicData = read.result.data;
      let data = read.result.data;
      let fields = read.result.fields;

      // fields = fields.concat(this.hardcodedWidgetsFields);
      let fieldViews = read.result.fieldView;

      //!GET DIMENSIONS OF CURRENT WIDGETS
      this.getFieldViewIds.forEach((id: string) => {
        let fieldView = fieldViews.filter((obj: any) => obj._id == id)[0];
        console.log('This is the required fieldView', fieldView);
        if (fieldView)
          this.getWidgetDimensions.push(fieldView?.view['1240']?.layout);
      });
      //! ASSUMING WIDGET TYPE 109
      this.widgetFields = fields.filter((obj: any) => obj.fType == 109);

      //!THIS SHOULD BE OPTIMIZED LATER
      let canvasChilds = this.getCanvasChilds(
        this.dashBoardViewMap.view.body,
        this.canvasKeys[0],
      );

      //get all widget cards and save their viewMap
      let canvasChildKeys = Object.keys(canvasChilds || {});
      this.widgetCardFields = fields.filter(
        (obj: any) => obj.fType == 15 && canvasChildKeys.includes(obj._id),
      );
      console.log(
        'These are canvas childs',
        canvasChilds,
        this.widgetCardFields,
      );
      this.canvasChildsCount = this.widgetCardFields.length;

      this.isEmpty = false;
      if (canvasChildKeys.length == 0) {
        this.widgetCardFields = [];
        this.isBodyLoading = false;
      }
      canvasChildKeys.forEach((widgetCardKey: string) => {
        let widgetViewMapIds = Object.keys(this.widgetsViewMap);

        widgetViewMapIds.forEach((viewMapId: string) => {
          if (
            this.widgetsViewMap[viewMapId]._id ==
            canvasChilds[widgetCardKey].viewMapId
          ) {
            this.widgetsViewMapPerCard[widgetCardKey] = structuredClone(
              this.widgetsViewMap[viewMapId],
            );
          }
        });
      });

      console.log('These are the widgets field', this.widgetFields);
      let dashboardsFields: any = [];
      fields.forEach((field: any) => {
        if (field.dbConfig.source != 'widgets') {
          dashboardsFields.push(field);
        }
      });
      makeGridsterPolicy(
        this.dashBoardViewMap.view.header,
        dashboardsFields,
        fieldViews,
        data,
      );
      makeGridsterPolicy(
        this.dashBoardViewMap.view.body,
        dashboardsFields,
        fieldViews,
        data,
      );
      this.isHeaderLoading = false;
      let viewMapIds = Object.keys(this.widgetsViewMapPerCard);
      let widgetInsideFields: any = [];
      fields.forEach((field: any) => {
        if (field.dbConfig.source == 'widgets') {
          widgetInsideFields.push(field);
        }
      });
      console.log('$WIDGET FIELDVIEWS ', fieldViews);

      //construct viewMap of widgets according to data
      viewMapIds.forEach((widgetCardId: any, index: number) => {
        let widgetCardField = this.widgetCardFields.filter(
          (obj: any) => obj._id == widgetCardId,
        )[0];

        console.log(
          'These are the viewMaps',
          widgetCardField,
          widgetCardId,
          this.widgetCardFields,
        );

        let widgetCardWidgetId = widgetCardField.value;
        let widgetCardViewMap = this.widgetsViewMapPerCard[widgetCardId];
        let widgetData = data[this.canvasKeys[0]].filter(
          (obj: any) => obj._id == widgetCardWidgetId,
        )[0];

        this.widgetDataPerId[widgetCardId] = widgetData;

        makeGridsterPolicy(
          widgetCardViewMap.view.header,
          structuredClone(widgetInsideFields),
          structuredClone(fieldViews),
          widgetData,
        );
        console.log(
          '$running ',
          structuredClone(widgetCardViewMap.view.header),
          fields,
          fieldViews,
        );
        makeGridsterPolicy(
          widgetCardViewMap.view.body,
          widgetInsideFields,
          fieldViews,
          widgetData,
        );
      });

      // this.commonService.setWidgetData(this.widgetDataPerId);
      //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
      console.log(
        'Widgets viewmap per card in graphical view mockfirstread',
        this.widgetsViewMapPerCard,
      );
      this.commonService.setWidgetPolicies(this.widgetsViewMapPerCard);
      this.mockSecondRead(data);
    });
  }

  mockSecondRead(data: any) {
    console.log(
      'These are the viewMap ID',
      data,
      this.widgetCardFields,
      this.widgetFields,
    );

    this.widgetCardFields.forEach((widgetCard: any) => {
      console.log(
        'This is the widgetCard ',
        widgetCard,
        this.widgetsViewMapPerCard,
      );

      //Get the keys of current viewMap and match the fields received in second API (can there be duplicate keys?)
      let widgetCardViewMap = this.widgetsViewMapPerCard[widgetCard._id];
      if (widgetCardViewMap) {
        const [fieldKeys, fieldViewIDs, tableKeys, tableViewIDs, canvasKeys] =
          getKeysFromViewMap(widgetCardViewMap.view, {}, []);
        let fieldKeyInCurrentViewMap = Object.keys(fieldKeys);
        this.widgetFields.forEach((field: any) => {
          if (
            fieldKeyInCurrentViewMap.includes(field.key) &&
            !this.widgetDataFetched.includes(widgetCard._id)
          ) {
            console.log('This is the viewMap', field);
            let widgetValueInField = widgetCard.value;
            //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
            let matchingWidgetInData: any = [];
            this.canvasKeys.forEach((key: string) => {
              data[key].forEach((widget: any) => {
                if (widget._id == widgetValueInField) {
                  widget['widgetCardId'] = widgetCard._id;
                  widget['widgetField'] = field;
                }
              });
              console.log('$widgetInformation ',data[key], field, widgetCard);
              this.commonService.setWidgetInformation(data[key]);
              matchingWidgetInData = data[key].filter(
                (obj: any) => obj._id == widgetValueInField,
              );
            });
            let matchingWidget = matchingWidgetInData[0];
            console.log(
              'This is the $matchWIDGTE',
              this.canvasKeys,
              data,
              matchingWidget,
              field,
              matchingWidgetInData,
            );
            this.isBodyLoading = false;

            return;
            // const userCredentials = this.commonService.getUserCredentials();

            // const readData: any = {
            //   orgs_id: userCredentials.orgId,
            //   users_id: userCredentials.userId,
            //   roles_id: userCredentials.roleId,
            //   resourceId: matchingWidget?._id,
            //   fields: {},
            // };

            // readData.fields[field.key] = 1;

            // let parameter = `[${matchingWidget?.parameters
            //   ?.map((item: any) => `'${item}'`)
            //   .join(',')}]`;
            // let resourceId = `[${matchingWidget?.resourceId
            //   ?.map((item: any) => `'${item}'`)
            //   .join(',')}]`;
            // //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
            // readData.fields['query'] =
            //   `parameters in ${parameter} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' `;
            // if (!isNotPresent(matchingWidget.timeRange)) {
            //   readData.fields['query'] +=
            //     ` and timeRange eq ${matchingWidget?.timeRange}`;
            // }
            // if (!isNotPresent(matchingWidget?.mathOperation)) {
            //   readData.fields['query'] +=
            //     ` and mathOperation eq '${matchingWidget?.mathOperation}'`;
            // }
            // const currentDate = new Date();
            // const timeZoneOffset = currentDate.getTimezoneOffset();
            // // readData.fields['query'] += `and timeZoneOffset eq ${timeZoneOffset}`
            // console.log('Second Read Mock Payload', readData, matchingWidget);

            // this._backendService.readWidget(readData).subscribe(
            //   (read) => {
            //     this.readWidgetCount+=1
            //     // read=structuredClone(read);
            //     this.widgetDataFetched.push(widgetCard._id);
            //     let options = read.body.result.data[field.key];
            //     if (isNotPresent(options.series)) {
            //       options = { ...options, series: { data: {} } };
            //     }
            //     console.log(
            //       '$$ output of second read',
            //       matchingWidget.options,
            //       read,
            //       field,
            //       this.readWidgetCount
            //     );
            //     // options.series.data = read.body.result.data[field.key];
            //     this.widgetData[widgetCard._id] = options;
            //     console.log('WidgetCard id in graphical view', widgetCard._id);
            //     insertOptionsAndDataIntoWidget(
            //       widgetCardViewMap.view.body,
            //       field.key,
            //       options,
            //     );
            //     this.isHeaderLoading = false;
            //     // if(this.readWidgetCount==this.canvasChildsCount){
            //       this.isBodyLoading = false;
            //     // }
            //     this.commonService.setWidgetCardId(widgetCard._id)
            //     // this.widgetDataPerId.forEach((widget:any)=>{
            //       // if
            //       this.widgetDataPerId[widgetCard._id] = {
            //         ...this.widgetDataPerId[widgetCard._id],
            //        ...this.widgetData[widgetCard._id]
            //       }
            //       console.log("Read widget count and canvas childs count",this.readWidgetCount,this.canvasChildsCount)
            //       // });
            //       // if(this.readWidgetCount==this.canvasChildsCount&&this.readWidgetCount!=0 && this.canvasChildsCount!=0){
            //         let count=0
            //         Object.entries(this.widgetDataPerId).forEach(([key, value]) => {
            //           let widget=Object.values(this.widgetDataPerId)[count]
            //           const item = Object.values(this.widgetDataPerId)[count];
            //           const hasOptionsAndSeries =
            //             item &&
            //             typeof item === 'object' &&
            //             item !== null &&
            //             'options' in item &&
            //             typeof (item as any).options === 'object' &&
            //             (item as any).options !== null &&
            //             'series' in (item as any).options ;

            //           if(hasOptionsAndSeries&&
            //             (item as any).widgettypes_id != '00000003'){
            //               console.log("setting widgetData in widgetDataSubscription")
            //               this.commonService.setWidgetDataSubscription(this.widgetDataPerId)

            //             }else if(

            //               (item as any).widgettypes_id == '00000003'){console.log("setting widgetData in widgetDataSubscription")
            //                 this.commonService.setWidgetDataSubscription(this.widgetDataPerId)
            //               }
            //           count++
            //         });
            //         // }
            //         this.commonService.setWidgetData(this.widgetDataPerId)
            //         console.log('widget$DATA ',widgetCard, this.widgetDataPerId);

            //     console.log(
            //       'This is output of mock second read',
            //       read,
            //       options,
            //     );
            //   },
            //   (err) => {
            //     this.widgetDataFetched.push(widgetCard._id);
            //     console.log("Error in mock second read", widgetCard._id)
            //     let errorWidgetData={
            //       '_id':widgetCard._id
            //     }
            //     this.commonService.setWidgetCardId(widgetCard._id)

            //     this.isHeaderLoading = false;

            //     this.isBodyLoading = false;
            //   },
            // );
          } else if (this.widgetData[widgetCard._id]) {
            insertOptionsAndDataIntoWidget(
              widgetCardViewMap.view.body,
              field.key,
              this.widgetData[widgetCard._id],
            );
          }
        });
      }
    });
  }

  getCanvasChilds(viewMap: any, canvasKey: string) {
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
          this.getCanvasChilds(viewMap[obj].childs, canvasKey);
        }
      }
    }
  }
}
