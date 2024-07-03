import { Component, OnDestroy, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  convertArrayToObject,
  flattenObj,
  getKeysFromViewMap,
  makeGridsterPolicy,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface, {
  viewMapHelperInterface,
} from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-detail-view',
  templateUrl: './detail-view.component.html',
  styleUrls: ['./detail-view.component.scss'],
})
export class DetailViewComponent implements OnInit, OnDestroy {
  viewMap!: ViewMapInterface;
  viewMapId: string = '00000002';
  resourceId!: string;
  collection!: string;
  isMagicModeEnabled!: boolean;
  isBodyLoading!: boolean;
  fields!: FieldInterface[];
  fieldViews!: FieldInterface[];
  data: any;

  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
    footer: {},
  };
  headerGridsterOptions: GridsterConfig = {
    // emptyCellDropCallback: (item: any, itemComponent: any) => {
    //   this.onEmptyCell(item, itemComponent);
    // },
    gridType: GridType.VerticalFixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: 60,
    maxCols: 60,
    minRows: 1,
    maxRows: 100,
    maxItemCols: 60,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 16,
    keepFixedHeightInMobile: false,
    keepFixedWidthInMobile: false,
    scrollSensitivity: 10,
    scrollSpeed: 20,
    enableEmptyCellClick: false,

    enableEmptyCellContextMenu: true,

    enableEmptyCellDrag: false,
    emptyCellDragMaxCols: 50,
    emptyCellDragMaxRows: 50,
    ignoreMarginInRow: false,
    draggable: {
      enabled: false,
    },
    resizable: {
      enabled: false,
    },
    swap: true,
    pushItems: true,
    disablePushOnDrag: false,
    disablePushOnResize: false,
    pushDirections: { north: true, east: true, south: true, west: true },
    pushResizeItems: false,
    displayGrid: DisplayGrid.OnDragAndResize,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
    enableOccupiedCellDrop: false,
    enableEmptyCellDrop: false,
  };
  gridsterOptions: GridsterConfig = {
    // emptyCellDropCallback: (item: any, itemComponent: any) => {
    //   this.onEmptyCell(item, itemComponent);
    // },
    gridType: GridType.VerticalFixed,
    compactType: CompactType.None,
    margin: 0,
    outerMargin: true,
    outerMarginTop: null,
    outerMarginRight: null,
    outerMarginBottom: null,
    outerMarginLeft: null,
    useTransformPositioning: true,
    mobileBreakpoint: 2,
    minCols: 60,
    maxCols: 60,
    minRows: 1,
    maxRows: 100,
    maxItemCols: 60,
    minItemCols: 1,
    maxItemRows: 100,
    minItemRows: 1,
    maxItemArea: 50000,
    minItemArea: 1,
    defaultItemCols: 1,
    defaultItemRows: 1,
    fixedRowHeight: 16,
    keepFixedHeightInMobile: false,
    keepFixedWidthInMobile: false,
    scrollSensitivity: 10,
    scrollSpeed: 20,
    enableEmptyCellClick: false,
    enableOccupiedCellDrop: false,
    enableEmptyCellContextMenu: true,
    enableEmptyCellDrop: false,
    enableEmptyCellDrag: false,
    emptyCellDragMaxCols: 50,
    emptyCellDragMaxRows: 50,
    ignoreMarginInRow: false,
    draggable: {
      enabled: false,
    },
    resizable: {
      enabled: false,
    },
    swap: true,
    pushItems: true,
    disablePushOnDrag: false,
    disablePushOnResize: false,
    pushDirections: { north: true, east: true, south: true, west: true },
    pushResizeItems: false,
    displayGrid: DisplayGrid.OnDragAndResize,
    disableWindowResize: false,
    disableWarnings: false,
    scrollToNewItems: false,
  };
  isLoading: Boolean = true;
  subscription!: Subscription;
  pageListener!: Subscription;
  magicListener!: Subscription;
  ngOnInit(): void {
    setTimeout(() => {
      this.getViewMap('00000002');
    }, 2000);
    this.pageListener = this.commonService
      .getPageListener()
      .subscribe((data) => {
        this.viewMap = this.commonService.getViewDetails().viewMap;
        this.viewMapId = this.commonService.getViewDetails().viewMapId;
        console.log('get page listener ', data);
        this.getViewMap('00000002');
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

    // this.resourceId = this.route.url.split('/').at(-1) as string;
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
      }
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
      }
    });

    this.magicListener = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('Got to magic mode', element);
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.isMagicModeEnabled = element['isMagicEnabled'];
        setTimeout(() => {
          this.headerGridsterOptions = {
            gridType: GridType.VerticalFixed,
            compactType: CompactType.None,
            margin: 0,
            outerMargin: true,
            outerMarginTop: null,
            outerMarginRight: null,
            outerMarginBottom: null,
            outerMarginLeft: null,
            useTransformPositioning: true,
            mobileBreakpoint: 2,
            minCols: 60,
            maxCols: 60,
            minRows: 1,
            maxRows: 100,
            maxItemCols: 60,
            minItemCols: 1,
            maxItemRows: 100,
            minItemRows: 1,
            maxItemArea: 50000,
            minItemArea: 1,
            defaultItemCols: 1,
            defaultItemRows: 1,
            fixedRowHeight: 16,
            keepFixedHeightInMobile: false,
            keepFixedWidthInMobile: false,
            scrollSensitivity: 10,
            scrollSpeed: 20,
            enableEmptyCellClick: true,
            enableOccupiedCellDrop: false,
            enableEmptyCellContextMenu: true,
            enableEmptyCellDrop: false,
            enableEmptyCellDrag: false,
            emptyCellDragMaxCols: 50,
            emptyCellDragMaxRows: 50,
            ignoreMarginInRow: false,
            draggable: {
              enabled: this.isMagicModeEnabled,
            },
            resizable: {
              enabled: this.isMagicModeEnabled,
            },
            swap: true,
            pushItems: true,
            disablePushOnDrag: false,
            disablePushOnResize: false,
            pushDirections: {
              north: true,
              east: true,
              south: true,
              west: true,
            },
            pushResizeItems: false,
            displayGrid: DisplayGrid.OnDragAndResize,
            disableWindowResize: false,
            disableWarnings: false,
            scrollToNewItems: false,
          };
        }, 500);
      });
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
    this.pageListener.unsubscribe();
    this.magicListener.unsubscribe();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'updateAPI':
            this.updateAPI(element);
            break;
          case 'globalSubmit':
            this.globalSubmit(element);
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
    private snackBar: MatSnackBar
  ) {}

  getViewMap(_id: string) {
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      resource_id: [_id],
      fields: {
        projection: {},
        query: [],
        fieldViews: [],
      },
      collection: 'viewmaps',
    };

    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   resource_id: [_id],
    //   fields: {
    //     query: [[]],
    //   },
    //   fieldViews: [],
    //   collection: 'viewmaps',
    // };

    this.isLoading = true;
    this.isBodyLoading = true;
    this.backendService.read(data).subscribe(
      (result: any) => {
        console.log('!! response from read', result);
        this.isLoading = false;

        // this.tableData = [];

        this.commonService.setCompleteViewMap(result.result.data);
        this.viewMap = structuredClone(result.result.data.view);
        this.commonService.setViewDetails(this.viewMap, this.viewMapId);

        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
        let query: any = [['_id', 'eq', this.resourceId]];
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];

        this.getViewData(query, projection, fieldviews_id);
      },
      (error) => {
        console.log('!! error from read', error);
        this.isLoading = true;
        this.isBodyLoading = false;
      }
    );
  }
  getViewData(query: any, projection: any, fieldviews_id: string[]) {
    const data = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      fields: {
        // projection: { ...projection, dTypeId: 1 },
        projection: projection,
        query: query,
        fieldViews: fieldviews_id,
        conditionSource: ['getSource', 'eq', 0],
      },
      collection: this.collection,
    };

    // const data = {
    //   orgs_id: '00000002',
    //   departments_id: '00000001',
    //   users_id: '00000001',
    //   roles_id: '00000001',
    //   fields: projection,
    //   fieldViews: fieldviews_id,
    //   conditionSource: ['getSource', 'eq', 0],
    //   collection: this.collection,
    // };

    // data['fields']['query'] = query;
    this.isLoading = true;
    this.backendService.read(data).subscribe(
      (result: any) => {
        this.isLoading = false;
        this.fields = result.result.fields;
        this.fieldViews = result.result.fieldView;
        this.data = result.result.data;
        console.log('search result: ', result);
        // makeGridsterPolicy()
        // ! softCode this later
        this.gridsterPolicy['header'] = structuredClone(
          this.viewMap.header
        ) as any;
        makeGridsterPolicy(
          this.gridsterPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );

        this.gridsterPolicy['body'] = structuredClone(this.viewMap.body) as any;
        makeGridsterPolicy(
          this.gridsterPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );
        console.log('New gridster', structuredClone(this.gridsterPolicy));
        this.gridsterPolicy['footer'] = structuredClone(this.viewMap['footer']);
        makeGridsterPolicy(
          this.gridsterPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        );
        console.log(
          'New gridster after footer',
          structuredClone(this.gridsterPolicy)
        );
        this.makePolicy();
      },
      (error) => {
        console.log('!! error from read', error);
        this.isBodyLoading = false;
        this.isLoading = true;
      }
    );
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
    console.log('New gridster', structuredClone(this.gridsterPolicy));
    this.isBodyLoading = false;
  }
  updateAPI(item: FieldInterface) {
    const updateData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: convertArrayToObject(item.fValue),
      source: this.collection,
      viewMapId: '00000002',
      query: [['_id', 'in', [this.resourceId]]],
    };
    this.isBodyLoading = true;
    this.backendService.updateAPI(updateData).subscribe(
      (result: any) => {
        console.log('UPDATE API RESULTS ', result);
        console.log('UPDATE API RESULTS ', result);
        const updatedData = flattenObj(result.data);
        this.data = { ...this.data, ...updatedData };
        this.makePolicy();
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.isBodyLoading = false;
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'An error occurred',
          },
        });
      }
    );
  }

  globalSubmit(element: FieldInterface) {
    console.log(
      'Global Submit has been called',
      this.commonService.getGlobalSave(),
      this.resourceId
    );

    let updateFields = {};

    let formValues = this.commonService.getGlobalSave();
    let keys = Object.keys(formValues);

    if (keys.length > 0) {
      for (let key of keys) {
        updateFields = { ...updateFields, ...formValues[key] };
      }
    }

    const updateData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: updateFields,
      source: this.collection,
      viewMapId: '00000002',
      query: [['_id', 'in', [this.resourceId]]],
    };

    console.log('updated data in global save', updateData);
    this.isBodyLoading = true;
    this.backendService.updateAPI(updateData).subscribe(
      (result: any) => {
        console.log('UPDATE API RESULTS ', result);
        console.log('UPDATE API RESULTS ', result);
        const updatedData = flattenObj(result.data);
        this.data = { ...this.data, ...updatedData };
        this.makePolicy();
        this.commonService.clearGlobalSave();
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 2000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: 'An error occurred',
          },
        });
      }
    );
  }
}
