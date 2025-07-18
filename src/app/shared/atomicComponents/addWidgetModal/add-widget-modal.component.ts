import { viewMapHelperInterface } from './../../../utilities/interfaces/viewMap.interface';
import { DataInterface } from './../../../utilities/interfaces/common.interface';
import {
  CONTAINER_BREAKPOINT,
  DEFAULT_WIDGET_DIMENSIONS,
} from './../../../utilities/constants/constants';
import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  insertRectangles,
  isNotPresent,
  returnAPIStatus,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AddRecourceModalComponent } from '../addResourceModal/add-resource-modal.component';

@Component({
  selector: 'app-add-widget-modal',
  templateUrl: './add-widget-modal.component.html',
  styleUrls: ['./add-widget-modal.component.scss'],
})
export class AddWidgetModalComponent {
  groupByPaginationSubscription!: Subscription;
  getSearchTextSubscription!: Subscription;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    public dialogRef: MatDialogRef<AddWidgetModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  activepage: number = 1;
  searchText: string = '';
  itemsPerpage: number = 20;

  hoveredRow: any;

  page_element!: FieldInterface & { page_type: string };

  filterElement: FieldInterface & { page_type: string } = {
    valRepresentation: 10,
    placeHolder: 'Search Widgets',
    page_type: 'modal',
    fValue: '',
  };

  displayedColumns: string[] = ['check', 'name'];
  addBtn = {
    valRepresentation: 2,
    fIcon: 'addIcon',
    theme: {
      // border: '#326EE9 1px solid !important',
      'margin-left': '24px',
      width: '61px !important',
      height: '32px !important',
      'border-radius': '4px !important',
      // color: '#326EE9',
      'font-family': 'Poppins',
      stroke: '#fff !important',
      color: '#fff !important',
      background: 'var(--primary-color) !important',
      '--button-hover-color': '#DEE2E6 !important',
      '--button-click-color': '#CED4DA !important',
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
    edit: { isEditable: true },
    key: 'fields.addResource',
    _id: '00000000',
    fieldviews_id: '00000000',
  };
  createNew = {
    valRepresentation: 2,
    theme: {
      // border: '#326EE9 1px solid !important',
      width: 'min-content !important',
      height: '32px !important',
      'border-radius': '4px !important',
      color: '#326EE9',
      'font-family': 'Poppins',
      stroke: '#326EE9 !important',
    },
    name: 'Create New Widget',
    cta: {
      click: {
        type: 1,
        detail: {
          url: 'addWidget',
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

  closeButtonPolicy: { [key: string]: any } = {
    edit: { isEditable: true },
    '1240': {
      isVisible: true,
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
    },
  };

  isLoading: boolean = true;
  alreadyAddedWidgets: any = '';
  alreadyAddedWidgetsInArray: any = [];
  selectedWidgets: any = [];
  selectedWidgetsTypeId: any = {};
  dataSource: any = [];

  dataToBeUpdated: any = {
    resource: {},
    widgetViewMaps: [],
    resourceViewMapView: {},
    fields: [],
    fieldViews: [],
  };
  collection = '';

  ngOnInit() {
    this.collection = this.data.collection;
    this.data.widgets.forEach((widget: any) => {
      if (Array.isArray(widget.value)) {
        this.alreadyAddedWidgets += "'" + widget.value + "', ";
        this.alreadyAddedWidgetsInArray.push(...widget.value);
      }
    });
    this.getData();

    this.getSearchTextSubscription = this.commonService
      .getResourceModalSearchListener()
      .subscribe((result) => {
        this.searchText = result;
        this.filterElement.fValue = this.searchText;
        this.getData();
      });

    this.groupByPaginationSubscription = this.commonService
      .getGroupbyPagination()
      .subscribe((data: { page: number; group: any }) => {
        this.activepage = data.page;
        this.getData();
      });
  }

  getData() {
    const userCredentials = this.commonService.getUserCredentials();
    let query = `orgs_id in ['${userCredentials.orgId}'] and _id ne '00000000'`;
    if (this.alreadyAddedWidgetsInArray.length > 0) {
      query += `and _id nin [${this.alreadyAddedWidgets}]`;
    }
    let listPayload: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: {
        widgetCollection: 1,
        widgetCollectionRelated: 1,
        listTable: {
          _id: 1,
          name: 1,
          check: 1,
          widgettypes_id: 1,
          query: query,
          sort: '',
          // limit: 'listTable limit 10',
          // skip: 'listTable skip 0',
          limit: `listTable limit ${this.itemsPerpage}`,
          skip: `listTable skip ${
            (this.activepage > 0 ? this.activepage - 1 : this.activepage) *
            this.itemsPerpage
          }`,
        },
        paginator: {
          query: query,
        },
        query: '',
      },
      fieldViews: [],
      collection: 'widgets',
      showHidden: false,
    };
    if (this.searchText && this.searchText.length > 0) {
      listPayload.fields.listTable[
        'search'
      ] = `name regex '${this.searchText}'`;
      listPayload.fields.paginator.search = listPayload.fields.listTable.search;
    }
    this.isLoading = true;
    this.backendService.readv4(listPayload).subscribe(
      (result: any) => {
        console.log('!! response from read');
        let tableData = result.result.data.listTable;
        this.dataSource = [];
        this.page_element = {
          fValue: result.result.data.paginator,
          itemPerPage: this.itemsPerpage,
          pageNumber: this.activepage,
          page_type: 'modal',
        };
        // this.filterElement.fValue = this.searchText;
        if (tableData && tableData.length > 0) {
          tableData.forEach((element: any) => {
            // if (!this.alreadyAddedWidgets.includes(element._id)) {
            this.dataSource.push(element);
            // }
          });
          // this.dataSource = tableData;
        }

        this.isLoading = false;
      },
      (error: any) => {}
    );
  }
  // triggerPageChange() {
  //   this.activepage = +1;
  //   this.getData();
  // }

  close() {
    this.dialogRef.close();
  }

  onChecked(element: any) {
    const index = this.selectedWidgets.findIndex((id: string) => {
      return id == element._id;
    });
    if (index == -1) {
      element.check = true;
      this.selectedWidgets.push(element._id);
    } else {
      element.check = false;
      this.selectedWidgets.splice(index, 1);
    }
    this.selectedWidgetsTypeId[element._id] = element.widgettypes_id.key;
  }

  addBtnClicked(addBtn: any) {
    if (this.selectedWidgets.length > 0) {
      let dashboardData = this.data.dashboard;
      let data: any = {};

      data[dashboardData.canvasKey] = this.alreadyAddedWidgetsInArray.concat(
        this.selectedWidgets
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
        collection: this.collection,
        viewMapId: dashboardData.viewMapId,
        action: 1,
      };

      if (this.data.typeId !== undefined && this.data.typeId !== '') {
        viewMapData['typeId'] = this.data.typeId;
      }

      this.backendService.updateAPI(viewMapData).subscribe(
        (result) => {
          let apiResponse = returnAPIStatus(result.data);
          if (apiResponse.success) {
            this.callGetViewMaps(this.selectedWidgets);
          } else {
            this.showToaster(
              { isError: true },
              result.data[apiResponse.failedIndex || 0].message
            );
          }
        },
        (error) => {
          if (error.status == 401) {
            this.dialogRef.close();
          }
          this.showToaster(
            { isError: true },
            'Failed to add widget. Please try again.'
          );
        }
      );
    } else {
      this.snackBar.openFromComponent(ToasterComponent, {
        duration: 5000,
        horizontalPosition: 'start',
        verticalPosition: 'bottom',
        data: {
          isError: true,
          title: 'Error',
          message: 'Please select one widget',
        },
      });
    }
  }
  addResourceModal(element: any) {
    element['collection'] = 'widgets';
    element['openInModal'] = true;
    element['useImport'] = true;
    element['addWidgetData'] = this.data;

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
      data: element,
    });
    openDialog.afterOpened().subscribe(() => {
      this.dialogRef.close();
    });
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
      widgetField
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
            'Failed to add widget. Please try again.'
          );
        }
      );
    });
  }

  createFields(viewMaps: any) {
    const userCredentials = this.commonService.getUserCredentials();

    let fieldData = {
      fType: 15,
      dbConfig: {
        source: this.collection,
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
          'Failed to add widget. Please try again.'
        );
        this.commonService.setGraphicData({
          isLoading: false,
          data: null,
        });
      }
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
    let occupiedWidgets = this.data.existingWidgetDimension;
    objectKeys.forEach((key: string) => {
      let defaultDimensions =
        DEFAULT_WIDGET_DIMENSIONS[this.selectedWidgetsTypeId[key]] ||
        DEFAULT_WIDGET_DIMENSIONS['default'];
      newWidgets.push(defaultDimensions);
    });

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
            result.data[apiResponse.failedIndex || 0].message
          );
        }
      },
      (error) => {
        this.showToaster(
          { isError: true },
          'Failed to add widget. Please try again.'
        );
        this.commonService.setGraphicData({
          isLoading: false,
          data: null,
        });
        console.log('!! error from write', error);
      }
    );
  }

  insertWidgetsIntoViewMap(viewMapObjects: any) {
    let viewMapUpdated = structuredClone(this.data.dashboard.viewMap.view);
    this.viewMapHelperFunction(
      viewMapUpdated.body,
      this.data.dashboard.canvasKey,
      viewMapObjects
    );

    const userCredentials = this.commonService.getUserCredentials();
    const viewMapData = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [
        {
          view: viewMapUpdated,
          _id: this.data.dashboard.viewMap['_id'],
        },
      ],
      collection: 'viewmaps',
      viewMapId: this.data.dashboard.viewMap['_id'],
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
            result.data[apiResponse.failedIndex || 0].message
          );
        }
      },
      (error) => {
        this.showToaster(
          { isError: true },
          'Failed to add widget. Please try again.'
        );
      }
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

  ngOnDestroy() {
    this.groupByPaginationSubscription &&
      this.groupByPaginationSubscription.unsubscribe();

    this.getSearchTextSubscription &&
      this.getSearchTextSubscription.unsubscribe();
  }
}
