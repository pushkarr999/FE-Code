import {
  compareUrlAndObject,
  makeHeaderPolicy,
  redirectToMainIfCollectionAbsent,
  removeFromViewMap,
  returnAPIStatus,
  showAPIStatus,
} from './../../../utilities/helpers';
import viewMapInterface, {
  viewMapHelperInterface,
} from './../../../utilities/interfaces/viewMap.interface';
import {
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { DisplayGrid } from 'angular-gridster2';
import * as echarts from 'echarts';
import { Subject, Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { AddWidgetModalComponent } from 'src/app/shared/atomicComponents/addWidgetModal/add-widget-modal.component';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  LOADER_FALLBACK_TIMEOUT,
  VIEW_URL_ENUM,
  REV_TYPE_ENUM,
  DEFAULT_WIDGET_DIMENSIONS_PER_WIDGETTYPE,
} from 'src/app/utilities/constants/constants';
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
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { FullScreenComponent } from 'src/app/shared/atomicComponents/full-screen/full-screen.component';
import { GenericDialogModalComponent } from 'src/app/shared/atomicComponents/generic-dialog-modal/generic-dialog-modal.component';
import { GRAPHICAL_FIELVIEW } from 'src/app/utilities/constants/headerConstants';
@Component({
  selector: 'app-graphical-view-component',
  templateUrl: './graphical-view.component.html',
  styleUrls: ['./graphical-view.component.scss'],
})
export class GraphicalViewComponent implements OnInit, OnDestroy {
  headerGrid: string = "'name name . addWidget toggle'";
  ctaListener!: Subscription;
  gridInitSubscription!: Subscription;
  widgetDeleteSubscription!: Subscription;
  collection: string = '';
  collectionId: string = '';
  resourceId: string = '';
  firstReadFieldViews!: string[];
  firstReadProjection!: any;
  elem!: any;
  isFullScreen: boolean = false;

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
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  gridHeaderOptions = {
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
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  gridstackPolicy: any = {};
  allViewmaps: any[] = [];
  widgetDataFetched: string[] = [];
  widgetData: any = {};
  timeOutId!: ReturnType<typeof setTimeout>;
  @ViewChild('bodyGraphicalView') bodyContainer!: ElementRef;
  viewMapListener: Subject<any> = new Subject<any>();
  graphicDataListener!: any;
  activatedRouteSubscription!: Subscription;
  allFields: any;
  allFieldViews: any;
  graphicData: any;
  isEmpty: boolean = false;
  nameField: FieldInterface | null = null;
  breadcrumb!: BreadcrumbInterface[];
  fullscreenListener!: void;

  // @HostListener('document:keydown.escape', ['$event']) onKeydownHandler(
  //   event: KeyboardEvent
  // ) {
  //   console.log('keydown.escape ', event);
  //   this.isFullScreen = false;
  // }
  @HostListener('window:beforeunload', ['$event'])
  preventReload = (event: BeforeUnloadEvent) => {
    const dashboardChanged = this.commonService.getDashboardChanged();
    if (dashboardChanged) {
      console.log('Calling the generic view dropdown');
      // this.commonService.setDashboardChanged(false);
      // event.preventDefault();
      // this.snackBar.openFromComponent(ToasterComponent, {
      //   duration: 2000,
      //   horizontalPosition: 'start',
      //   verticalPosition: 'bottom',
      //   data: {
      //     isInfo: true,
      //     title: 'Unsaved Changes on Page',
      //     message:
      //       'There are few unsaved changes on the page. The changes will be lost if you proceed without saving',
      //   },
      // });

      const unsavedDialog = this.dialog.open(GenericDialogModalComponent, {
        height: '10rem',
        width: '25rem',
        // data: element,
      });
      unsavedDialog.afterClosed().subscribe((result: any) => {
        this.commonService.setDashboardChanged(false);
      });

      event.returnValue = 'Unsaved Changes on Page'; // Needed for some browsers to show a confirmation dialog
    }
  };
  toggleButtonElement: any;
  layoutMapping!: Record<string, any>;

  constructor(
    private commonService: CommonService,
    private _backendService: BackendService,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}
  ngOnInit() {
    this.commonService.resetDashboardFieldviews();
    this._backendService.resetPeriodicCalls();
    this.gridInitSubscription = this.commonService
      .getGridInitialized()
      .pipe(
        filter((element: string) => {
          return element == 'canvas-ui';
        }),
      )
      .subscribe((element: string) => {
        if (element == 'canvas-ui') {
          if (this.bodyContainer) {
            console.log('Canvas initialized in view', element);
            //had to put timeout to handle delete condition
            setTimeout(() => {
              this.bodyContainer.nativeElement.style.opacity = '0';
              this.bodyContainer.nativeElement.style.display = 'block';

              setTimeout(() => {
                this.bodyContainer.nativeElement.style.transition =
                  'opacity 0.3s ease-in-out';
                this.bodyContainer.nativeElement.style.opacity = '1';
              }, 10); // Small delay to ensure transition works
              this.isBodyLoading = false;
              clearTimeout(this.timeOutId);
            }, 150);
          } else {
            this.isBodyLoading = false;
            clearTimeout(this.timeOutId);
            setTimeout(() => {
              let container = document.getElementById('bodyGraphicalView');
              if (container) {
                container.style.display = 'block';
              }
            }, 200);
          }
        }
      });

    this.fullscreenListener = document.addEventListener(
      'fullscreenchange',
      this.fullScreenCallback,
    );
    this.widgetDeleteSubscription = this.commonService
      .getWidgetDeleteListener()
      .subscribe((policy: any) => {
        this.deleteWidgetField(policy);
      });

    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        console.log('ctalistened', ctaData);
        if (ctaData.cta) {
          if (ctaData.cta['click']?.type == 0) {
            this.ctaFunctionCaller(ctaData);
          }
        }
      });

    this.graphicDataListener = this.commonService
      .getGraphicData()
      .subscribe((data: any) => {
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

          // this.isHeaderLoading = true;
          this.isBodyLoading = true;
          this.processViewmaps(this.allViewmaps, 'add');
          // this.mockFirstRead(readData);
        } else {
          this.isBodyLoading = data.isLoading;
          if (this.bodyContainer) {
            if (data.isLoading) {
              this.bodyContainer.nativeElement.style.display = 'none';
              if (this.timeOutId == undefined) this.loaderFallBackCondition();
            } else {
              clearTimeout(this.timeOutId);
              this.bodyContainer.nativeElement.style.opacity = '0';
              this.bodyContainer.nativeElement.style.display = 'block';

              setTimeout(() => {
                this.bodyContainer.nativeElement.style.transition =
                  'opacity 0.3s ease-in-out';
                this.bodyContainer.nativeElement.style.opacity = '1';
              }, 10); // Small delay to ensure transition works
            }
          }
        }
      });
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          this.resourceId = params['resourceId'];
        }
        if (params['collectionId'] != undefined) {
          this.collectionId = params['collectionId'];
        }

        //re-init flag when route params are changed
        if (
          params['magic'] == 'true' &&
          this.commonService.getMagicModeAccess() == true
        ) {
          this.isMagicModeEnabled = true;
        } else {
          this.isMagicModeEnabled = false;
        }
      },
    );
    this.mockGetViewMap();
  }
  fullScreenCallback = () => {
    this.toggleFullScreen();
  };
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
    this.activatedRouteSubscription?.unsubscribe();
    this.graphicDataListener?.unsubscribe();
    this.gridInitSubscription?.unsubscribe();
    this.commonService.resetWidgetData();
    this.commonService.setWidgetInformation([]);
    this.commonService.resetWidgetOptions();
    clearTimeout(this.timeOutId);
    this.commonService.setDashboardChanged(false);
    // console.log("This is the toggle button element while destroying the graphical view component", structuredClone(this.toggleButtonElement))
    if (
      this.toggleButtonElement &&
      !isNotPresent(this.toggleButtonElement.fValue)
    ) {
      // console.log("This is the toggle element",structuredClone(this.toggleButtonElement))
      // this.toggleButtonElement.fValue = false;
      this.toggleEditWidget(structuredClone(this.toggleButtonElement));
      this.toggleButtonElement = {};
    }
    document.removeEventListener(
      'fullscreenchange',
      this.fullScreenCallback,
      // });
    );
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        switch (functionName) {
          case 'addWidgetModal':
            this.addWidgetModal(element);
            break;
          case 'fetchWidgets':
            this.fetchWidget();
            break;
          case 'fullScreen':
            this.openFullScreenModal();
            break;
          case 'saveDashboard':
            this.saveDashboard();
            break;
          case 'toggleEditWidget':
            this.toggleEditWidget(element);
            break;
        }
      }
    }
  }

  toggleEditWidget(element: FieldInterface) {
    console.log(
      'this.dashBoardViewMap ',
      this.dashBoardViewMap,
      structuredClone(element),
    );
    let editModeState = this.commonService.getEditModeToggle();
    const headerKeys = Object.keys(this.dashBoardViewMap.view['header']);
    headerKeys.forEach((key: string) => {
      const field = this.dashBoardViewMap.view['header'][key];

      if (field.key == 'addWidget') {
        if (element.fValue) {
          console.log(
            'Setting the name and field for header fullscreen',
            structuredClone(field),
            structuredClone(element),
          );
          field.name = 'Add';
          field['1240'].name = 'Add';
          field['1240'].fIcon = 'addIcon';
          field['1240'].cta = {
            click: {
              type: 0,
              detail: {
                url: 'addWidgetModal',
              },
            },
          };
        } else {
          console.log(
            'Setting the name and field for header fullscreen',
            structuredClone(field),
            structuredClone(element),
          );
          field.name = 'Full Screen';
          field['1240'].name = 'Full Screen';
          field['1240'].fIcon = 'fullscreenButton';
          field['1240'].cta = {
            click: {
              detail: {
                url: 'fullScreen',
              },
              type: 0,
            },
          };
        }
      }
      if (field.key == 'saveDashboard') {
        field['1240'].isVisible = element.fValue;
      }
      console.log('this is the field noww', editModeState, field);
    });
    this.commonService.setEditModeToggle(element.fValue);
  }
  saveDashboard() {
    const fieldViews = this.commonService.getDashboardFieldViews();
    if (fieldViews.length > 0) {
      const userCredentials = this.commonService.getUserCredentials();
      const fieldViewData = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        action: 1,
        roles_id: userCredentials.roleId,
        data: fieldViews,
        collection: 'fieldviews',
      };
      this.commonService.setGraphicData({ isLoading: true, data: null });
      this._backendService.updateAPI(fieldViewData).subscribe(
        (fieldViewResult: any) => {
          let apiResponse = returnAPIStatus(fieldViewResult.data);
          this.commonService.resetDashboardFieldviews();
          this.commonService.setDashboardChanged(false);
          if (apiResponse.success) {
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus(
                fieldViewResult.data || [{ isSuccess: true }],
                'Dashboard saved successfully',
                'Update',
              ),
            );

            this.commonService.setGraphicData({ isLoading: false, data: null });

            // this.onAddContainerItems(mainChangedItem)
          } else {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus(
                [],
                fieldViewResult.data[apiResponse.failedIndex || 0].message,
                'Update',
              ),
            );
          }
        },
        (error: any) => {
          this.commonService.setMagicModeLoaderListener(false);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              'Failed to add widget. Please try again.',
              'Update',
            ),
          );
        },
      );
    } else {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 2000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isInfo: true,
          title: 'No changes to save',
        },
      });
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
    this.mockFirstRead(readData, 'add');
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
      this.bodyContainer.nativeElement.style.display = 'none';
    }
    if (this.timeOutId == undefined) this.loaderFallBackCondition();
    this._backendService.delete(data).subscribe(
      (result) => {
        this.deleteWidgetFieldView(policy);
      },
      (error: any) => {
        this.showToaster(
          { isError: true },
          'Failed to remove widget. Please try again.',
        );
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
        this.commonService.removeDashboardFieldViews(policy.fieldviews_id);
        this.removeWidgetFromViewMap(policy);
      },
      (error: any) => {
        this.showToaster(
          { isError: true },
          'Failed to remove widget. Please try again.',
        );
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
          this.updateDashboard(policy);
        },
        (error: any) => {
          this.showToaster(
            { isError: true },
            'Failed to remove widget. Please try again.',
          );
        },
      );
    }
  }

  updateDashboard(policy: any) {
    let widgetIds: any = [];
    this.widgetCardFields.forEach((widgets: any) => {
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
        // this.mockGetViewMap();
        this.widgetCardFields = this.widgetCardFields.filter((card: any) => {
          return card._id != policy._id;
        });
        let dashboardsFields: any = [];
        this.allFields.forEach((field: any) => {
          if (field.dbConfig.source != 'widgets') {
            dashboardsFields.push(field);
          }
        });

        if (this.widgetCardFields.length == 0) {
          if (this.bodyContainer) {
            this.isBodyLoading = false;
            clearTimeout(this.timeOutId);
          }
        }

        this.dashBoardViewMap = structuredClone(this.viewMap);
        console.log(
          'Widget Card Fields Deleted a widget',
          this.widgetCardFields,
          this.allFields,
          structuredClone(this.dashBoardViewMap),
          this.nameField,
        );
        let policyKeys = Object.keys(this.dashBoardViewMap.view.header);
        policyKeys.forEach((fieldId: any) => {
          let field = this.dashBoardViewMap.view.header[fieldId];
          let key = field.key;
          if (key == 'name') {
            // console.log("This is what we got ", structuredClone(this.nameField), field, key, fieldId )
            field.fValue = this.dashBoardViewMap.name;
            this.dashBoardViewMap.view.header[fieldId].fValue = field.fValue;
            data = {
              ...data,
              name: field.fValue,
              toggleEditMode: this.commonService.getEditModeToggle(),
            };
          }
        });
        // makeGridsterPolicy(
        //   this.dashBoardViewMap.view.header,
        //   dashboardsFields,
        //   this.allFieldViews,
        //   this.graphicData,
        //   0,
        //   0,
        //   0,
        //   this.commonService
        // );
        makeHeaderPolicy(
          this.dashBoardViewMap.view.header,
          GRAPHICAL_FIELVIEW,
          data,
          0, //pass deviceCount here
          0, //pass items per page hardcode 50
          0,
          { name: this.collection, id: this.collectionId },
          this.dashBoardViewMap.view['body'],
          4,
          this.commonService,
        );
        makeGridsterPolicy(
          this.dashBoardViewMap.view.body,
          dashboardsFields,
          this.allFieldViews,
          this.graphicData,
          0,
          0,
          0,
          this.commonService,
          null,
          null,
          null,
          'canvasBody',
        );
        console.log('Deleted a widget', structuredClone(this.dashBoardViewMap));
        let editMode = this.commonService.getEditModeToggle();
        for (const key in this.dashBoardViewMap?.view?.header) {
          if (
            this.dashBoardViewMap?.view?.header[key].key === 'toggleEditMode'
          ) {
            if (this.dashBoardViewMap?.view?.header) {
              this.dashBoardViewMap.view.header[key].fValue = editMode;
            }
            this.toggleButtonElement = this.dashBoardViewMap?.view?.header[key];
            // this.toggleButtonElement.fValue=editMode
          }
          if (this.dashBoardViewMap?.view?.header[key].key === 'addWidget') {
            let field = this.dashBoardViewMap?.view?.header[key];
            if (editMode) {
              field.name = 'Add';
              field['1240'].name = 'Add';
              field['1240'].fIcon = 'addIcon';
              field['1240'].cta = {
                click: {
                  type: 0,
                  detail: {
                    url: 'addWidgetModal',
                  },
                },
              };
            } else {
              field.name = 'Full Screen';
              field['1240'].name = 'Full Screen';
              field['1240'].fIcon = 'fullscreenButton';
              field['1240'].cta = {
                click: {
                  detail: {
                    url: 'fullScreen',
                  },
                  type: 0,
                },
              };
            }
          }
          if (this.dashBoardViewMap?.view?.header[key].key == 'saveDashboard') {
            let field = this.dashBoardViewMap?.view?.header[key];
            field['1240'].isVisible = editMode;
          }
        }
        this.showToaster({ isSuccess: true }, 'Widget removed successfully.');
        //
      },
      (error) => {
        this.showToaster(
          { isError: true },
          'Failed to remove widget. Please try again.',
        );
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
    const dashboardChanged = this.commonService.getDashboardChanged();

    if (!dashboardChanged) {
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
          height: '80vh',
          width: '60vw',
          data: modalData,
        });
      }
    } else {
      console.log('Calling the generic view dropdown');
      const unsavedDialog = this.dialog.open(GenericDialogModalComponent, {
        height: '10rem',
        width: '25rem',
        data: element,
      });
      unsavedDialog.afterClosed().subscribe((result: any) => {
        this.commonService.setDashboardChanged(false);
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
    if (this.bodyContainer) {
      this.bodyContainer.nativeElement.style.display = 'none';
    }
    if (this.timeOutId == undefined) this.loaderFallBackCondition();
    this._backendService.getViewMap(data).subscribe(
      (getView) => {
        this.allViewmaps = getView.result.viewmaps;
        this.processViewmaps(getView.result.viewmaps, 'load');
      },
      (err) => {
        this.isBodyLoading = false;
        this.isHeaderLoading = false;
        this.isEmpty = true;
        this.setBodyLoaderFalse();

        redirectToMainIfCollectionAbsent(err, this.router, this.snackBar);
      },
    );
  }
  getWidgetDimensionsMap(
    dashboardViewmap: any,
    widgetViewmaps: any,
  ): Record<string, any> {
    const result: Record<string, any> = {};

    // 1. Get the canvas object
    const canvas: any = Object.values(dashboardViewmap).find(
      (item: any) => item.key === 'canvas',
    );

    if (!canvas || !canvas.childs) return result;

    // 2. Iterate through each child
    Object.entries(canvas.childs).forEach(
      ([childKey, child]: [string, any]) => {
        const viewMapId = child.viewMapId;

        // 3. Find the corresponding widget viewmap
        const widgetViewmap = widgetViewmaps[viewMapId];
        if (!widgetViewmap || !widgetViewmap.view?.body) return;
        let defaultDimensions = DEFAULT_WIDGET_DIMENSIONS_PER_WIDGETTYPE;
        // 4. Find the first body element that matches our default dimensions
        const bodyElement: any = Object.values(widgetViewmap.view.body).find(
          (item: any) => defaultDimensions[item.key],
        );

        if (bodyElement) {
          // 5. Map to the default dimensions
          result[childKey] = { ...defaultDimensions[bodyElement.key] };
        }
      },
    );

    return result;
  }
  processViewmaps(viewMap: any, type: string) {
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

        projection = fieldKeys;
        projection = { ...projection, _id: 1 };
        this.canvasKeys = canvasKeys;
        fieldViews.push(...fieldViewIDs);

        if (this.widgetDataFetched.length == 0) {
          if (type != 'add') this.dashBoardViewMap = structuredClone(viewMap);
          else {
            this.dashBoardViewMap.view.body = structuredClone(
              viewMap.view.body,
            );
          }
        } else {
          this.dashBoardViewMap.view.body = structuredClone(viewMap.view.body);
        }
        this.viewMap = structuredClone(viewMap);
      }

      // this.getViewData(query, projection, fieldviews_id, isGeneric);
    });

    const widgetCollectionField =
      this.commonService
        .getNavbarFieldsData()
        .find((item: any) => item.key === 'dashboards') || {};
    let dashboardViewmap = viewMap.find(
      (item: any) => item.source === widgetCollectionField?._id,
    );
    this.layoutMapping = this.getWidgetDimensionsMap(
      this.dashBoardViewMap.view.body,
      structuredClone(this.widgetsViewMap),
    );
    this.commonService.setLayoutMapping(this.layoutMapping);

    const userCredentials = this.commonService.getUserCredentials();
    fieldViews = fieldViews.filter((_id: string) => _id != '');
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
    this.mockFirstRead(readData, type);
  }
  mockFirstRead(apiData: any, type: string) {
    this._backendService.readv4(apiData).subscribe(
      (read) => {
        console.log('$graphicalRead ', read);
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
          if (fieldView)
            this.getWidgetDimensions.push(fieldView?.view['1240']?.layout);
        });
        //! ASSUMING WIDGET TYPE 109
        this.widgetFields = fields.filter(
          (obj: any) => obj.fType == 109 || obj.fType == REV_TYPE_ENUM['COUNT'],
        );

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

        this.canvasChildsCount = this.widgetCardFields.length;

        this.isEmpty = false;
        if (canvasChildKeys.length == 0) {
          this.widgetCardFields = [];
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

        let dashboardsFields: any = [];
        fields.forEach((field: any) => {
          if (field.dbConfig.source != 'widgets') {
            dashboardsFields.push(field);
          }
        });

        Object.keys(this.dashBoardViewMap.view.header).forEach((headerKey) => {
          if (this.dashBoardViewMap.view.header[headerKey].key === 'name') {
            this.nameField = this.dashBoardViewMap.view.header[headerKey];
            if (this.nameField != null && !this.isMagicModeEnabled) {
              this.setBreadCrumb(
                { name: this.nameField.fValue },
                'graphical',
                this.activatedRoute.snapshot.queryParams,
              );
            }
          }
        });
        makeGridsterPolicy(
          this.dashBoardViewMap.view.body,
          dashboardsFields,
          fieldViews,
          data,
          0,
          0,
          0,
          this.commonService,
          null,
          null,
          null,
          'canvasBody',
        );
        this.isHeaderLoading = false;
        let viewMapIds = Object.keys(this.widgetsViewMapPerCard);
        let widgetInsideFields: any = [];
        fields.forEach((field: any) => {
          if (field.dbConfig.source == 'widgets') {
            widgetInsideFields.push(field);
          }
        });

        //construct viewMap of widgets according to data
        viewMapIds.forEach((widgetCardId: any, index: number) => {
          const widgetCardField = this.widgetCardFields.find(
            (obj: any) => obj._id === widgetCardId,
          );
          if (!widgetCardField) return; // Skip if not found
          let widgetCardWidgetId = widgetCardField.value;
          let widgetData = data[this.canvasKeys[0]].filter(
            (obj: any) => obj._id == widgetCardWidgetId,
          )[0];
          const allWIdgetInfo = this.commonService.getWidgetInformation();
          this.widgetDataPerId[widgetCardId] = {
            ...(allWIdgetInfo ? allWIdgetInfo[widgetCardId] : {}),
            ...widgetData,
            fieldViews: fieldViews,
          };
        });
        this.commonService.setWidgetInformation(this.widgetDataPerId);
        this.commonService.setFieldviewsData(structuredClone(fieldViews));

        if (!this.headerLoadedOnce) {
          makeHeaderPolicy(
            this.dashBoardViewMap.view.header,
            GRAPHICAL_FIELVIEW,
            data,
            0, //pass deviceCount here
            0, //pass items per page hardcode 50
            0,
            { name: this.collection, id: this.collectionId },
            this.dashBoardViewMap.view['body'],
            4,
            this.commonService,
          );
          this.headerLoadedOnce = true;

          console.log(
            'Logging the dashboard viewmap header fields',
            this.dashBoardViewMap?.view?.header,
            this.commonService.getEditModeToggle(),
          );
          let editMode = this.commonService.getEditModeToggle();
          for (const key in this.dashBoardViewMap?.view?.header) {
            if (
              this.dashBoardViewMap?.view?.header[key].key === 'toggleEditMode'
            ) {
              if (this.dashBoardViewMap?.view?.header) {
                this.dashBoardViewMap.view.header[key].fValue = editMode;
              }
              this.toggleButtonElement =
                this.dashBoardViewMap?.view?.header[key];
              // this.toggleButtonElement.fValue=editMode
            }
            if (this.dashBoardViewMap?.view?.header[key].key === 'addWidget') {
              let field = this.dashBoardViewMap?.view?.header[key];
              if (editMode) {
                field.name = 'Add';
                field['1240'].name = 'Add';
                field['1240'].fIcon = 'addIcon';
                field['1240'].cta = {
                  click: {
                    type: 0,
                    detail: {
                      url: 'addWidgetModal',
                    },
                  },
                };
              } else {
                field.name = 'Full Screen';
                field['1240'].name = 'Full Screen';
                field['1240'].fIcon = 'fullscreenButton';
                field['1240'].cta = {
                  click: {
                    detail: {
                      url: 'fullScreen',
                    },
                    type: 0,
                  },
                };
              }
            }
            if (
              this.dashBoardViewMap?.view?.header[key].key == 'saveDashboard'
            ) {
              let field = this.dashBoardViewMap?.view?.header[key];
              field['1240'].isVisible = editMode;
            }
          }
        }

        // this.commonService.setWidgetData(this.widgetDataPerId);
        //You can now view at least the title and other things of widget card, everything apart from data(actual widget)
        if (this.widgetCardFields.length == 0) {
          if (this.bodyContainer) {
            this.isBodyLoading = false;
            clearTimeout(this.timeOutId);
          }
        }
        this.commonService.setWidgetPolicies(this.widgetsViewMapPerCard);
        // this.mockSecondRead(data);
      },
      (error: any) => {
        this.isBodyLoading = false;
        this.isHeaderLoading = false;
        this.setBodyLoaderFalse();
        this.isEmpty = true;
        clearTimeout(this.timeOutId);
      },
    );
  }
  headerLoadedOnce = false;
  mockSecondRead(data: any) {
    this.widgetCardFields.forEach((widgetCard: any) => {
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
            let widgetValueInField = widgetCard.value;
            //we will now find widget data received in API 2 corresponding to the widget with given key/id and present in current viewMap
            let matchingWidgetInData: any = [];

            this.canvasKeys.forEach((key: string) => {
              data[key].forEach((widget: any) => {
                console.log(
                  'Projection for $canvasjet ',
                  widget._id,
                  widgetValueInField,
                  field,
                );
                if (widget._id == widgetValueInField) {
                  widget['widgetCardId'] = widgetCard._id;
                  if (field.fType == 109) {
                    widget['widgetField'] = field;
                  } else if (field.fType == REV_TYPE_ENUM['COUNT']) {
                    widget['widgetPaginatorField'] = field;
                  }
                }
              });
              this.commonService.setWidgetInformation(data[key]);
              matchingWidgetInData = data[key].filter(
                (obj: any) => obj._id == widgetValueInField,
              );
            });
            let matchingWidget = matchingWidgetInData[0];

            return;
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
    // this.isBodyLoading=false;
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

  setBreadCrumb(
    element: any,
    url: any,
    queryParams: any,
    popped?: BreadcrumbInterface[],
  ) {
    const crumb = { name: element.name, url: url, params: queryParams };

    this.breadcrumb = this.commonService.breadcrumb;
    if (
      compareUrlAndObject(
        this.router.url,
        this.breadcrumb[this.breadcrumb.length - 2],
      )
    ) {
      popped = JSON.parse(sessionStorage.getItem('poppedItem') as string) || [];
      popped?.push(this.breadcrumb[this.breadcrumb.length - 1]);
      this.breadcrumb = this.breadcrumb.splice(0, this.breadcrumb.length - 1);
    } else {
      const lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
      console.log(
        'Main component.ts common setBreadCrumb ',
        this.breadcrumb,
        ' last breadcrumb ',
        lastCrumb,
      );
      // let poppedItems : BreadcrumbInterface [] = []

      if (!this.breadcrumb.length || crumb.url != lastCrumb.url) {
        console.log('Main component.ts common condition satisfied');
        this.breadcrumb.push(crumb);
      }
    }
    this.commonService.setBreadcrumb(this.breadcrumb, popped);
  }

  loaderFallBackCondition() {
    //fallback condition if loading not stopped
    this.timeOutId = setTimeout(() => {
      if (this.isBodyLoading) {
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
        this.setBodyLoaderFalse();
      }
    }, LOADER_FALLBACK_TIMEOUT);
  }
  setBodyLoaderFalse() {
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
  closeFullScreen() {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if ((document as any).webkitExitFullscreen) {
      (document as any).webkitExitFullscreen(); // Safari
    } else if ((document as any).mozCancelFullScreen) {
      (document as any).mozCancelFullScreen(); // Firefox
    } else if ((document as any).msExitFullscreen) {
      (document as any).msExitFullscreen(); // IE/Edge
    } else {
      console.warn('Fullscreen API is not supported.');
    }
  }

  openFullScreenModal() {
    console.log('Opening full screen modal ', this.widgetsViewMap);
    if (!this.isMagicModeEnabled) {
      // const data = {
      //   dashboardViewMap: structuredClone(this.dashBoardViewMap),
      //   widgetCardFields: structuredClone(this.widgetCardFields),
      //   isEmpty: this.isEmpty,
      //   gridOptions: structuredClone(this.gridOptions),
      //   viewMap: structuredClone(this.viewMap),
      // };

      // const fullScreenModal = this.dialog.open(FullScreenComponent, {
      //   width: '100vw',
      //   h      eight: '100vh',
      //   maxWidth: '100vw',
      //   disableClose: true,
      //   data: data,
      // });

      this.elem = document.documentElement;

      if (this.elem.requestFullscreen) {
        this.elem
          .requestFullscreen()
          .then(() => console.log('Entered fullscreen'))
          .catch((err: any) => console.warn('Failed to enter fullscreen', err));
      } else if (this.elem.mozRequestFullScreen) {
        /* Firefox */
        this.elem.mozRequestFullScreen();
      } else if (this.elem.webkitRequestFullscreen) {
        /* Chrome, Safari and Opera */
        this.elem
          .webkitRequestFullscreen()
          .then(() => console.log('Entered fullscreen'))
          .catch((err: any) => console.warn('Failed to enter fullscreen', err));
      } else if (this.elem.msRequestFullscreen) {
        /* IE/Edge */
        this.elem.msRequestFullscreen();
      }

      // document
    }
  }
  toggleFullScreen() {
    console.log('toggleFullScreen');
    if (this.isFullScreen) {
      this.isFullScreen = false;
    } else this.isFullScreen = true;
    this.commonService.setFullScreenMode(this.isFullScreen);
  }
}
