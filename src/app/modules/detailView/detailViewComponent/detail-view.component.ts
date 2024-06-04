import { Component, OnInit } from '@angular/core';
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
export class DetailViewComponent implements OnInit {
  viewMap!: ViewMapInterface;
  viewMapId: string = '00000008';
  resourceId!: string;
  collection!: string;
  isMagicModeEnabled!: boolean;
  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
    footer: {}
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
    enableOccupiedCellDrop: true,
    enableEmptyCellContextMenu: true,
    enableEmptyCellDrop: true,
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
    enableOccupiedCellDrop: true,
    enableEmptyCellContextMenu: true,
    enableEmptyCellDrop: true,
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

  ngOnInit(): void {
    this.getViewMap('00000008');
    this.commonService.getPageListener().subscribe((data) => {
      this.viewMap = this.commonService.getViewDetails().viewMap;
      this.viewMapId = this.commonService.getViewDetails().viewMapId;
      console.log('get page listener ', data);
      this.getViewMap('00000008');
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
    console.log('route ', this.route.url.split('/').at(-1));
    // this.resourceId = this.route.url.split('/').at(-1) as string;
    this.activatedRoute.queryParams.subscribe((params) => {
      console.log('activated route params', params);
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
      }
      if (params['collection'] != undefined) {
        this.collection = params['collection'];
      }
    });

    this.commonService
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
            enableOccupiedCellDrop: true,
            enableEmptyCellContextMenu: true,
            enableEmptyCellDrop: true,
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
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        console.log('Function Name', functionName);
        switch (functionName) {
          case 'updateAPI':
            this.updateAPI(element);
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

    this.isLoading = true;
    this.backendService.read(data).subscribe(
      (result: any) => {
        this.isLoading = false;
        console.log('getViewMap result: ', result);
        // this.tableData = [];

        this.viewMap = structuredClone(result.result.data.view);
        this.commonService.setViewDetails(this.viewMap, this.viewMapId);
        console.log('VIewMap', this.viewMap);
        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
        console.log("Fields key in view map ", fieldKeys)
        console.log("Field view IDs ", fieldViewIDs)
        let query: any = [['_id', 'eq', this.resourceId]];
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];

        console.log('Projection', fieldKeys, projection);
        this.getViewData(query, projection, fieldviews_id);
      },
      (err) => {
        this.isLoading = true;
        console.log('search error: ', err);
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
        projection: projection,
        query: query,
        fieldViews: fieldviews_id,
        conditionSource: ['getSource', 'eq', 0],
      },
      collection: this.collection,
    };

    this.isLoading = true;
    this.backendService.read(data).subscribe(
      (result: any) => {
        this.isLoading = false;
        // makeGridsterPolicy()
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
        this.gridsterPolicy['footer'] = structuredClone(this.viewMap['footer'])
        makeGridsterPolicy(
          this.gridsterPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          result.result.data
        )
        console.log('New gridster after footer', structuredClone(this.gridsterPolicy));
      },
      (err) => {
        this.isLoading = true;
        console.log('search error: ', err);
      }
    );
  }
  updateAPI(item: FieldInterface) {
    console.log('UPDATE API ', item.fValue);
    const updateData = {
      orgs_id: '00000002',
      departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: convertArrayToObject(item.fValue),
      source: this.collection,
      viewMapId: this.viewMapId,
      query: [['_id', 'in', [this.resourceId]]],
    };
    this.backendService.updateAPI(updateData).subscribe(
      (result: any) => {
        console.log('UPDATE API RESULTS ', result);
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
      (err) => {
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
