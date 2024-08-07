import { Component, OnInit } from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';

@Component({
  selector: 'app-magic-navigation',
  templateUrl: './magic-navigation.component.html',
  styleUrls: ['./magic-navigation.component.scss'],
})
export class MagicNavigationComponent implements OnInit {
  activeViewIndex: number = 0;
  navbarPolicy!: { [key: string]: { [key: string]: FieldInterface } };
  views: any = [
    {
      icon: 'listview',
      label: 'List View',
      url: 'list',
    },
    {
      icon: 'detailview',
      label: 'Detail View',
      url: 'detail',
    },
    {
      icon: 'magicSearch',
      label: 'Search View',
      url: 'search',
    },
    {
      icon: 'magicMenu',
      label: 'Nav View',
      url: 'navbar',
    },
  ];
  selectedCollection: string = 'devices';
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  navigationType: FieldInterface = {
    key: 'type',
    // label: 'Types',
    // valRepresentation: 20,
    canEdit: true,
    valueOptions: [
      {
        key: 'type1',
        label: 'ILM',
        canEdit: false,
      },
      {
        key: 'type2',
        label: 'RTU',
        canEdit: false,
      },
    ],
  };
  isLoading: boolean = false;
  collectionChangedFlag: boolean = false;

  constructor(
    private router: Router,
    private commonService: CommonService,
    private activeRoute: ActivatedRoute,
    private backendService: BackendService,
  ) {}

  ngOnInit(): void {
    this.commonService.getNavbarPolicyListener().subscribe((nav) => {
      this.navbarPolicy = nav;
      console.log('NAVBAR IN COMMONSERVICE ', this.navbarPolicy);

      this.populateNavigationType(this.navbarPolicy['body']);
    });
    this.activeRoute.queryParams.subscribe((params) => {
      console.log('$  params:', params);
      this.selectedCollection = params['collection'];
      this.navigationType.fValue = params['key'];
    });
    //this.router;
    console.log('route selected ', this.router.url);
    if (this.router.url.includes('list')) {
      this.activeViewIndex = 0;
    } else if (this.router.url.includes('detail')) {
      this.activeViewIndex = 1;
    } else if (this.router.url.includes('search')) {
      this.activeViewIndex = 2;
    } else {
      this.activeViewIndex = 3;
    }

    this.router.events.subscribe((val) => {
      // see also
      if (val instanceof NavigationEnd) {
        if (this.router.url.includes('list')) {
          this.activeViewIndex = 0;
        } else if (this.router.url.includes('detail')) {
          this.activeViewIndex = 1;
        } else if (this.router.url.includes('search')) {
          this.activeViewIndex = 2;
        } else {
          this.activeViewIndex = 3;
        }
      }
    });

    function traverseNestedObject(data: any) {
      let result: any = {};

      // Iterate over the entries in the data object
      for (let key in data) {
        let node = data[key];
        // If the node is of type 12, add it to the result array
        if (node.type === 12) {
          result[`${key}`] = node;
          // console.log("keee",key)
        }
        // If the node is of type 105, add its children (if any) to the result array
        if (node.type === 105 && node.childs) {
          for (let childKey in node.childs) {
            let child = node.childs[childKey];
            if (child.type === 12) {
              // console.log("Adding child:", child, 'key ',childKey)
              result[`${childKey}`] = child;
            }
          }
        }
      }
      return result;
    }

    this.commonService
      .getNavbarPolicyListener()
      .subscribe(
        (nav: { [key: string]: { [key: string]: FieldInterface } }) => {
          console.log('$$NAVBAR: ', nav);
          const navModels = traverseNestedObject(structuredClone(nav['body']));
          console.log(navModels, '$$nav::');
          // nav['body'] = navModels
          console.log('$$NAVBAR:after ', nav);

          if (typeof nav == 'object' && Object.keys(nav).length > 0)
            this.navbarPolicy = nav;
          this.populateNavigationType(navModels);
        },
      );
  }

  //api to get models

  // getViewData(){
  //     const data = {
  //       "orgs_id": "00000002",
  //       "users_id": "00000001",
  //       "roles_id": "00000001",
  //       "fields": {
  //       "fieldListTable": {
  //           "label": 1,
  //           "key": 1,
  //           "type": 1,
  //           "dbConfig.source": 1,
  //           "state": 1,
  //           "query": "dbConfig.source eq 'navbars' and type eq 12 and state eq 0"
  //       }
  //       },
  //       "collection": "fields"
  //   }
  //   this.isLoading = true;
  //     this.backendService.readv4(data).subscribe(
  //       (result: any) => {
  //         console.log('!! response from read magicnav', result);
  //         this.isLoading = false;

  //   })
  // }

  selectView(index: number, url: string) {
    console.log(
      '$active view',
      this.activeViewIndex,
      'index',
      index,
      'navi',
      this.navigationType,
      'selec',
      this.selectedCollection,
      'url',
      url,
    );
    if (index === this.activeViewIndex && !this.collectionChangedFlag) return;
    console.log('navigationType ', this.navigationType);
    this.activeViewIndex = index;
    let queryParams = {
      collection: this.selectedCollection,
      magic: true,
      key: this.navigationType.fValue,
    };
    this.router
      .navigateByUrl('/loader', { skipLocationChange: true })
      .then(() => {
        this.router.navigate([url], { queryParams });
      });
    this.collectionChangedFlag = false;
  }
  collectionChanged(event: Event) {
    console.log('$event ', event);
    console.log(
      '$selectedCollection before',
      structuredClone(this.selectedCollection),
    );
    this.selectedCollection = (event as any).value; //could cause problems
    console.log('$selectedCollection after', this.selectedCollection);
    this.collectionChangedFlag = true;
    this.selectView(0, 'list');
  }
  populateNavigationType(navBar: { [key: string]: FieldInterface }) {
    if (typeof navBar == 'object' && Object.keys(navBar).length > 0) {
      const Keys = Object.keys(navBar);
      console.log('$NAVBAR: ', Keys);
      this.navigationType.valueOptions = [];
      Keys.forEach((key) => {
        // {
        //   key: 'type1',
        //   label: 'ILM',
        //   canEdit: false,
        // },
        console.log('$NAVBAR:  ', navBar[key]);
        const newType: any = {
          key: navBar[key][1240].key,
          label: navBar[key][1240].label as string,
          cta: navBar[key][1240].cta as string,
        };
        this.navigationType.valueOptions?.push(newType);
        if (
          VAL_REPRESENTATION[navBar[key][1240].valRepresentation] == 'ACCORDION'
        ) {
          this.populateNavigationType(
            navBar[key].childs as { [key: string]: FieldInterface },
          );
        }
      });
    }
  }
}
