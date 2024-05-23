import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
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

  gridsterPolicy: { [key: string]: { [key: string]: FieldInterface } } = {
    header: {},
    body: {},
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
  // uri: any;
  ngOnInit(): void {
    // this.router.events.subscribe((event) => {
    //   if (event instanceof NavigationEnd) {
    //     const currentUrl = event.urlAfterRedirects;
    //     this.uri = currentUrl;
    //     console.log('Current URL:', currentUrl);
    //   }
    // });

    this.getViewMap('00000002');
  }
  constructor(
    private backendService: BackendService,
    private commonService: CommonService,
    private router: Router
  ) {}

  getIdFromUrl(url: any) {
    // Extract the query string part from the URL
    const queryString = url.split('?')[1];

    // Parse the query string
    const params = new URLSearchParams(queryString);

    // Get the 'id' parameter
    const id = params.get('id');

    return id;
  }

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

        this.viewMap = result.result.data.view;

        console.log('VIewMap', this.viewMap);
        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

        // let query: any = [
        //   ['_id', 'eq', '0000000000000201'],
        //   ['I', 'last', ''],
        // ];
        console.log('ROUTE ', this.router.url);

        const currentId = this.getIdFromUrl(this.commonService.currentUrl);
        let query: any = [
          ['_id', 'eq', currentId],
          ['I', 'last', ''],
        ];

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
    console.log('check kar', query);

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
      collection: 'devices',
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
      },
      (err) => {
        this.isLoading = true;
        console.log('search error: ', err);
      }
    );
  }
}
