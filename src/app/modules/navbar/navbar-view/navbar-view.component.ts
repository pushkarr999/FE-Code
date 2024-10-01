import { Component } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import {
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
} from 'src/app/utilities/helpers';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-navbar-view',
  templateUrl: './navbar-view.component.html',
  styleUrls: ['./navbar-view.component.scss'],
})
export class NavbarViewComponent {
  sourceCollection!: string;
  fieldViewIds: any;
  fieldProjection: any;
  magicModeEnabled: any;
  isLoading: boolean = false;
  viewMapId: string = '';
  pageListenerSubscription!: Subscription;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private route: Router,
  ) {}

  navbarPolicy: any = {
    header: {},
    body: {},
    footer: {},
  };
  // { [key: string]: { [key: string]: FieldInterface; }; }
  viewMap!: ViewMapInterface;

  ngOnDestroy() {
    if (this.pageListenerSubscription)
      this.pageListenerSubscription.unsubscribe();
  }
  ngOnInit() {
    // this.commonService.getNavbarPolicyListener().subscribe((data)=>{
    //   console.log("DATA ",data);
    //   this.navbarPolicy=data;
    // });
    // this.setNavbarViewMap('00000004');
    // this.route.queryParams.subscribe((params:any) => {
    //   if (params['magic'] != undefined) {

    //   }
    // });
    if (this.route.url.includes('magic=true')) this.magicModeEnabled = true;
    else this.magicModeEnabled = false;
    this.getViewMap();
    this.pageListenerSubscription = this.commonService
      .getPageListener()
      .subscribe((data) => {
        this.getViewMap();
      });
    // this.commonService.getNavbarViewMapSubscription().subscribe((data:any)=>{
    //   console.log("VIEWMAP in NAVBARVIEW ",data);

    //   this.viewMap=data.view
    // })
  }

  getViewMap() {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      actionType: 3,
      source: 'viewmaps',
      // resourceId: '00000001',
      viewType: 0,
    };
    this.isLoading = true;
    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
        console.log('!! response from read', result);

        this.viewMap = result.result.viewmaps[0].view;
        this.viewMapId = result.result.viewmaps[0]._id;
        this.sourceCollection = result.result.viewmaps[0].source;
        // this.viewMap = result.result.data.view;
        // this.sourceCollection = result.result.data.source;
        this.commonService.setNavbarViewMap(
          structuredClone(result.result.viewmaps[0]),
        );
        this.commonService.setCompleteViewMap(result.result.viewmaps[0]);

        const [
          fieldKeys,
          fieldViewIDs,
          tableKeys,
          tableViewIDs,
          tableProjection,
        ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

        let query: any = '';
        let projection = fieldKeys;
        let fieldviews_id: string[] = fieldViewIDs || [];

        this.fieldViewIds = fieldViewIDs || [];
        this.fieldProjection = projection;

        this.getViewData(query, projection, fieldviews_id);
      },
      (err) => {
        this.isLoading = false;

        console.log('!! error from getViewMap', err);
      },
    );
  }

  getViewData(query: any, projection: any, fieldviews_id: string[]) {
    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');

    console.log('projection', projection);
    const objectKeys = Object.keys(projection);
    let navbarQuery = '';
    objectKeys.forEach((key) => {
      navbarQuery = navbarQuery + `'${key}',`;
    });
    // const data = {
    //   orgs_id: '00000002',
    //   users_id: '00000001',
    //   roles_id: '00000002',
    //   // fields: {
    //   //   projection: projection,
    //   //   query: query,
    //   // },
    //   fieldViews: fieldviews_id,
    //   fields: {
    //     xyz: {
    //       _id: 1,
    //       label: 1,
    //       key: 1,
    //       'visible.isVisible': 1,
    //       'dbConfig.source': 1,
    //       query: `key in [${navbarQuery}]`,
    //     },
    //   },
    //   collection: 'fields',
    // };
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection: 'navbars',
    };

    this.isLoading = true;
    this.backendService.readv4(data).subscribe(
      (result: any) => {
        console.log('!! response from read navbarview', result);
        this.isLoading = false;
        // ! softCode this later
        this.navbarPolicy['header'] = structuredClone(
          this.viewMap.header,
        ) as any;

        makeGridsterPolicy(
          this.navbarPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          {},
        );

        this.navbarPolicy['body'] = structuredClone(this.viewMap.body) as any;
        makeGridsterPolicy(
          this.navbarPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          {},
        );

        this.navbarPolicy['footer'] = structuredClone(
          this.viewMap.footer,
        ) as any;
        makeGridsterPolicy(
          this.navbarPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          {},
        );
        this.navbarPolicy = structuredClone(this.navbarPolicy);
        this.commonService.setNavbarPolicy(this.navbarPolicy);
        console.log('NAVBAR POLICY SETED', this.navbarPolicy, this.viewMap);
      },
      (error) => {
        this.isLoading = false;

        console.log('!! error from read', error);
      },
    );
  }
  openMagicMode() {
    throw new Error('Method not implemented.');
  }
}
