import { Component } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import {
  fixLayoutWithScreenSize,
  fixNavbar,
  getKeysFromViewMap,
  makeGridsterPolicy,
  newGETFormat,
  unflattenObject,
} from 'src/app/utilities/helpers';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { rowsBasedOnValRepresentation } from 'src/app/utilities/constants/constants';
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
  updateDataInPolicySubscription!: Subscription;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private route: Router,
  ) {}

  fieldData: any;
  fieldViewData: any;

  navbarPolicy: any = {
    header: {},
    body: {},
    footer: {},
  };
  // { [key: string]: { [key: string]: FieldInterface; }; }
  viewMap!: ViewMapInterface;

  ngOnDestroy() {
    this.commonService.setSelectedElementKey({
      key: '',
      grid: '',
      gridKey: '',
    });
    if (this.updateDataInPolicySubscription)
      this.updateDataInPolicySubscription.unsubscribe();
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
    if (
      this.route.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    )
      this.magicModeEnabled = true;
    else this.magicModeEnabled = false;
    this.getViewMap();

    //when we update field, fieldview update it in policy
    this.updateDataInPolicySubscription = this.commonService
      .getUpdateDataInPolicyListener()
      .subscribe((element: any) => {
        console.log('This is the updated data', element);
        if (
          element.type == 'field' ||
          element.type == 'form_global_fields' ||
          element.type == 'form_fields'
        ) {
          const unflattenData: any = unflattenObject(element.data);
          for (let field of this.fieldData) {
            if (field._id == element.data._id) {
              let dataKeys = Object.keys(unflattenData);
              for (let dataKey of dataKeys) {
                if (
                  typeof unflattenData[dataKey] === 'object' &&
                  !Array.isArray(unflattenData[dataKey])
                ) {
                  for (let subDataKeys of Object.keys(unflattenData[dataKey])) {
                    field[dataKey][subDataKeys] =
                      unflattenData[dataKey][subDataKeys];
                  }
                } else {
                  field[dataKey] = unflattenData[dataKey];
                }
              }
            }
          }

          makeGridsterPolicy(
            this.navbarPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {},
          );
        }

        if (
          element.type == 'fieldView' ||
          element.type == 'form_global_fieldviews' ||
          element.type == 'form_fieldviews'
        ) {
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              if (fieldView._id == element.data._id) {
                if (fieldView.view) fieldView.view = element.data.view;
              }
            }
          }

          makeGridsterPolicy(
            this.navbarPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {},
          );
        }

        if (element.type == 'delete') {
          let viewMap = element.data.viewMap;
          this.navbarPolicy['body'] = structuredClone(viewMap.view.body);
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.fieldViews) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.navbarPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {},
          );
        }

        if (element.type == 'reorder') {
          if (element.data.viewMap) {
            let viewMap = element.data.viewMap;
            this.navbarPolicy['body'] = structuredClone(viewMap.view.body);
          }
          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }
          console.log(
            'This is the updated data before ',
            structuredClone(this.navbarPolicy['body']),
          );
          makeGridsterPolicy(
            this.navbarPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {},
          );

          this.navbarPolicy['body'] = structuredClone(
            this.navbarPolicy['body'],
          );
        }

        if (element.type == 'create') {
          // return;
          let viewMap = element.data.viewMap;
          this.navbarPolicy['body'] = structuredClone(viewMap.view.body);

          //push field and fieldViews
          if (this.fieldData) {
            let createdFields = element.data.field;
            for (let fields of createdFields) {
              this.fieldData.push(fields.data);
            }
          }

          if (this.fieldViewData) {
            let createdFieldViews = element.data.fieldViews;
            for (let fieldViews of createdFieldViews) {
              const fvIndex = this.fieldViewData.findIndex(
                (fv: any) => fv._id === fieldViews.data._id,
              );
              if (fvIndex != -1) {
                this.fieldViewData[fvIndex] = fieldViews.data;
              } else {
                this.fieldViewData.push(fieldViews.data);
              }
            }
          }

          if (this.fieldViewData) {
            for (let fieldView of this.fieldViewData) {
              for (let fieldViewUpdated of element.data.update) {
                if (fieldView._id == fieldViewUpdated.data._id) {
                  if (fieldView.view) {
                    fieldView.view = fieldViewUpdated.data.view;
                  }
                }
              }
            }
          }

          makeGridsterPolicy(
            this.navbarPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {},
            0,
            0,
            0,
            this.commonService,
          );
          // console.log('setting navbar policy createnav');
          this.commonService.setNavbarPolicy(this.navbarPolicy);
          // his.gridsterPolicy['body'],
          //     this.fields,
          //     this.fieldViews,
          //     this.data,
          //     0,
          //     0,
          //     0,
          //     this.commonService
        }

        if (element.type == 'interchange') {
          // return;
          let viewMap = element.data.viewMap;
          this.navbarPolicy['body'] = structuredClone(viewMap.view.body);

          //push field and fieldViews
          console.log(
            'This is the updated data before ',
            structuredClone(this.navbarPolicy['body']),
          );
          if (this.fieldViewData) {
            let createdFieldViews = element.data.fieldViews;
            for (let fieldViews of createdFieldViews) {
              // this.fieldViewData.push(fieldViews.data);
              const index = this.fieldViewData.findIndex(
                (fV: FieldInterface) => {
                  return fV._id == fieldViews.data._id;
                },
              );
              console.log(
                'This is the updated data fieldview index ',
                index,
                ' fieldview is here ',
                fieldViews,
              );
              if (index != -1) {
                this.fieldViewData[index] = fieldViews.data;
              }
            }
          }

          makeGridsterPolicy(
            this.navbarPolicy['body'],
            this.fieldData,
            this.fieldViewData,
            {},
          );
        }
        // const sortedPol = fixLayoutWithScreenSize(
        //   this.navbarPolicy['body'],
        //   rowsBasedOnValRepresentation,
        //   '1240',
        //   true
        // );
        console.log(
          'This is the updated data ',
          structuredClone(this.navbarPolicy['body']),
        );

        const sortedPol = fixNavbar(this.navbarPolicy['body']);
        console.log('This is the updated data ', sortedPol);
      });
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
      source: 'viewmaps',
      // resourceId: '00000001',
      viewType: 0,
    };
    this.isLoading = true;
    this.backendService.getViewMap(data).subscribe(
      (result: any) => {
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
      },
    );
  }

  getViewData(query: any, projection: any, fieldviews_id: string[]) {
    let newFieldFormat = newGETFormat(projection, '', [], query, '', '', '');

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
    //       name: 1,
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
          0,
          0,
          0,
          this.commonService,
          null,
          null,
          null,
          'navBarBody',
        );

        // const sortedPol = fixLayoutWithScreenSize(
        //   this.navbarPolicy['body'],
        //   rowsBasedOnValRepresentation,
        //   '1240',
        //   true
        // );
        const sortedPol = fixNavbar(this.navbarPolicy['body']);

        this.navbarPolicy['footer'] = structuredClone(
          this.viewMap.footer,
        ) as any;
        makeGridsterPolicy(
          this.navbarPolicy['footer'],
          result.result.fields,
          result.result.fieldView,
          {},
        );

        this.fieldData = result.result.fields;
        this.fieldViewData = result.result.fieldView;

        this.navbarPolicy = structuredClone(this.navbarPolicy);
        this.commonService.setNavbarPolicy(this.navbarPolicy);
        this.commonService.setMagicModeLoaderListener(false);
      },
      (error) => {
        this.isLoading = false;
      },
    );
  }
  openMagicMode() {
    throw new Error('Method not implemented.');
  }
}
