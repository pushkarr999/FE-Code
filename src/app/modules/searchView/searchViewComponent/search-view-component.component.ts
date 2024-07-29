import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-search-view-component',
  templateUrl: './search-view-component.component.html',
  styleUrls: ['./search-view-component.component.scss'],
})
export class SearchViewComponent {
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
    private route: Router,
  ) {}
  isMagicModeEnabled: boolean = false;
  viewMap!: ViewMapInterface;
  viewMapId: string = '';

  ngOnInit() {
    // this.collection = this.route;
    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    }
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['collection'] != undefined) {
        // this.collection = params['collection'];
      }
    });

    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.isMagicModeEnabled = element['isMagicEnabled'];
      });

    this.commonService.getPageListener().subscribe((page: number) => {
      // this.viewMap = this.commonService.getViewDetails().viewMap;
      // this.viewMapId = this.commonService.getViewDetails().viewMapId;
      //   const [fieldKeys, fieldViewID, tableKeys, tableViewIDs, tableProjection] =
      //     getKeysFromViewMap(this.viewMap, {}, [], [], [], {});
      //   let query: any = [];
      //   let projection = fieldKeys;
      //   let fieldviews_id: string[] = fieldViewID || [];
      //   this.tableKeys = tableKeys || [];
      //   this.fieldViewIds = fieldViewID || [];
      //   this.commonService.setFieldViewsId(fieldViewID);
      //   this.commonService.setFieldProjection(projection);
      //   this.fieldProjection = projection;
      //   this.activePage += page;
      //   let projectionTemp = this.commonService.getFieldProjection();
      //   let tableQuery = [
      //     [
      //       this.tableKeys[0],
      //       'skip',
      //       this.resourcePerPage * (this.activePage - 1),
      //     ],
      //     [this.tableKeys[0], 'limit', this.resourcePerPage],
      //   ];
      //   let newFieldFormat = newGETFormat(
      //     projectionTemp,
      //     tableQuery,
      //     this.tableKeys[0],
      //     []
      //   );
      //   const data = {
      //     orgs_id: '00000002',
      //     departments_id: '00000001',
      //     users_id: '00000001',
      //     roles_id: '00000001',
      //     fields: {
      //       projection: this.commonService.getFieldProjection(),
      //       query: [
      //         [
      //           this.tableKeys[0],
      //           'skip',
      //           this.resourcePerPage * (this.activePage - 1),
      //         ],
      //         [this.tableKeys[0], 'limit', this.resourcePerPage],
      //       ],
      //       fieldViews: this.commonService.getFieldViewsId(),
      //     },
      //     collection: this.collection,
      //   };
      //   this.isLoading = true;
      //   this.backendService.read(data).subscribe(
      //     (result: any) => {
      //       console.log('!! response from read', result);
      //       this.isLoading = false;
      //       this.gridsterPolicy['header'] = structuredClone(
      //         this.viewMap.header
      //       ) as any;
      //       makeGridsterPolicy(
      //         this.gridsterPolicy['header'],
      //         result.result.fields,
      //         result.result.fieldView,
      //         result.result.data,
      //         this.resourceCount,
      //         this.resourcePerPage,
      //         this.activePage
      //       );
      //       this.gridsterPolicy['body'] = structuredClone(
      //         this.viewMap.body
      //       ) as any;
      //       makeGridsterPolicy(
      //         this.gridsterPolicy['body'],
      //         result.result.fields,
      //         result.result.fieldView,
      //         result.result.data
      //       );
      //     },
      //     (error) => {
      //       console.log('!! error from read', error);
      //     }
      //   );
    });

    // this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
    //   if (element.cta) {
    //     if (element.cta['click']?.type == 0) {
    //       this.ctaFunctionCaller(element);
    //     }
    //   }
    // });

    // ! HERE VIEW_MAP ID IS HARDCODED
    // setTimeout(() => {
    //   if (this.collection == 'fields') {
    //     this.getViewMap('00000005');
    //   } else this.getViewMap('00000001');
    // }, 2000);
  }
}
