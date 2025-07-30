import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  Input,
  ViewChild,
} from '@angular/core';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterConfig,
} from 'angular-gridster2';
import { HOVER_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ActivatedRoute, Router } from '@angular/router';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { GridStackOptions } from 'gridstack';
import { Subscription, debounceTime } from 'rxjs';
import { applyAffectedv2, isNotPresent } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {
  getMagicToggleSubscription!: Subscription;
  getReCalculateNavbarSubscription!: Subscription;
  applyAffecteeSubscription!: Subscription;
  ctaSubscription!: Subscription;
  isMagicModeEnabled: boolean = false;
  constructor(
    private commonService: CommonService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
  ) {
    this.applyAffecteeSubscription = this.commonService
      .getApplyAffectee()
      .subscribe((data) => {
        if (data && data.field && !this.isMagicModeEnabled) {
          console.log('THIS IS THE DATA', data, this.navBarPolicy, this.policy);

          applyAffectedv2(data, this.policy, this.commonService, true, true);
        }
      });
  }

   isDarkMode = false;

  hideSideNav: boolean = false;
  sideNavHover: boolean = false;

  @ViewChild('header') header!: ElementRef;
  @ViewChild('footer') footer!: ElementRef;

  openTab: string = '';

  hoverTimeout!: ReturnType<typeof setTimeout>;
  gridstackOptions: GridStackOptions = {
    staticGrid: false,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 44,
    margin: 0,
    float: false,
    minRow: 10,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  gridstackHeaderOptions: GridStackOptions = {
    staticGrid: true,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: false,
    minRow: 10,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  gridstackFooterOptions: GridStackOptions = {
    staticGrid: true,
    animate: false,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 16,
    margin: 0,
    float: true,
    minRow: 10,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  activatedRouteSubscription!: Subscription;
  // @Input() policy: any;
  @Input() navBarPolicy!: ViewMapInterface;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  @Input() policy: { [key: string]: { [key: string]: FieldInterface } } = {};
  @Input() magicMode: boolean = false;
  ngOnInit() {
    console.log('RESIZE NAVBARinit', this.navBarPolicy, this.policy);


    const savedTheme = localStorage.getItem('theme') || 'light';
    this.isDarkMode = savedTheme === 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);


    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.isMagicModeEnabled = true;
    }

    //set the current dbConfig on init
    const currentKey = this.activatedRoute.snapshot.paramMap.get('key');
    let policyBody = this.policy['body'];
    let objectKeys = Object.keys(policyBody);
    objectKeys.forEach((key: string) => {
      if (policyBody[key].key == currentKey) {
        this.commonService.setDbConfig(policyBody[key].dbConfig);
        this.commonService.setNavigationKey(currentKey);
      }
    });

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        let magicModeAccess = this.commonService.getMagicModeAccess();
        console.log('$magicModeacces ', params, magicModeAccess);
        if (
          params['magic'] != undefined &&
          params['magic'] == 'true' &&
          magicModeAccess == false
        ) {
          this.magicMode = false;
        }
        if (params['magic'] == undefined) {
          this.magicMode = false;
          console.log('RESIZE NAVBAR', this.navBarPolicy, this.policy);
          let navPolicyBody = this.policy['body'];

          this.fixNavbarLayout(navPolicyBody);
        }
      },
    );

    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() != false
    ) {
      this.magicMode = true;
    } else {
      this.magicMode = false;
    }

    //this is to make link in nav active on load
    for (let link in this.policy['body']) {
      let element = this.policy['body'][link][1240];
      if (element != undefined) {
        element['stroke'] = false;

        if (element.cta !== undefined) {
          const url: string =
            '/' +
            element?.cta['click']?.detail?.view +
            '/' +
            element?.cta['click']?.detail?.url;

          if (url == this.router.url) {
            element['stroke'] = true;
          }

          if (element.hasOwnProperty('childs')) {
            for (let child in element['childs']) {
              if (element['childs'][child][1240]?.cta !== undefined) {
                let cta = element['childs'][child]?.cta;
                if (cta !== undefined) {
                  const childUrl: string =
                    '/' +
                    cta['click']?.detail?.view +
                    '/' +
                    cta['click']?.detail?.url;
                  if (childUrl == this.router.url) {
                    element['childs'][child][1240]['stroke'] = true;
                    element['stroke'] = true;
                  }
                }
              }
            }
          }
        }
      }
    }

    //this handles navigation link strokes
    this.ctaSubscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (element.cta && element?.cta['click']?.type === 1) {
          let currentNavKey = this.commonService.getNavigationKey();
          let newCollection =
            element.cta['click'].detail?.data?.params?.collection['_id'];
          //this is to set the active collection to widget if we switch from graphical view to detail view from widget kebab
          if (currentNavKey != newCollection) {
            let policyBody = this.policy['body'];
            let objectKeys = Object.keys(policyBody);
            objectKeys.forEach((key: string) => {
              if (policyBody[key]._id == newCollection) {
                this.commonService.setDbConfig(policyBody[key].dbConfig);
                this.commonService.setNavigationKey(newCollection);
                policyBody[key]['1240'].stroke = true;
              }
            });
          }
          // if(element.key == 'widgetDetail'){
          //   let policyBody = this.policy['body'];
          //   let objectKeys = Object.keys(policyBody);
          //   objectKeys.forEach((key:string) => {
          //     if(policyBody[key].key == 'widgets'){
          //       this.commonService.setDbConfig(policyBody[key].dbConfig)
          //       this.commonService.setNavigationKey('widgets')
          //       policyBody[key]['1240'].stroke = true;

          //     }
          //   });
          // }

          const url: string = element?.cta['click']?.detail?.view as string;
          //  +
          // '/' +
          // element?.cta['click']?.detail?.url;
          const queryParams: any = element?.cta['click']?.detail?.data.params;
          // this.router
          //   .navigateByUrl('/loader', { skipLocationChange: true })
          //   .then(() => {
          //     this.router.navigate([url], { queryParams });
          //   });
          for (let link in this.policy['body']) {
            let elementLink = this.policy['body'][link][1240];
            if (elementLink) {
              if (elementLink.key !== element.key) {
                elementLink['stroke'] = false;
              }

              //if any of the accordion childs is selected
              if (elementLink.hasOwnProperty('childs')) {
                for (let child in elementLink['childs']) {
                  if (elementLink['childs'][child][1240].key === element.key) {
                    elementLink['stroke'] = true;
                  } else {
                    elementLink['childs'][child]['stroke'] = false;
                  }
                }
              }
            }
          }
        }
      });

    this.getMagicToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('THESE ARE THE PARAMS', element);

        this.magicMode = element['magicMode'] as boolean;
        setTimeout(() => {
          // this.setHeaderOptions();
          // this.setFooterOptions();
        }, 500);
      });

    this.getReCalculateNavbarSubscription = this.commonService
      .getReCalculateNavbar()
      .pipe(debounceTime(300))
      .subscribe((data) => {
        console.log('RESIZE NAVBAR', this.navBarPolicy, this.policy);
        let navPolicyBody = this.policy['body'];

        this.fixNavbarLayout(navPolicyBody);
      });
  }
  serialize(obj: any): string {
    return Object.keys(obj)
      .map(
        (key) => `${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`,
      )
      .join('&');
  }

  ngOnDestroy() {
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
    if (this.ctaSubscription) this.ctaSubscription.unsubscribe();
    if (this.getMagicToggleSubscription)
      this.getMagicToggleSubscription.unsubscribe();
    if (this.getReCalculateNavbarSubscription)
      this.getReCalculateNavbarSubscription.unsubscribe();
  }

  resizeTimeout!: ReturnType<typeof setTimeout>;
  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.setHeaderOptions();
      // this.setFooterOptions();
    }, 500);
  }

  toggleHoverState(value: boolean) {
    /**
     * This function is used to track the hover state of any link
     */
    clearTimeout(this.hoverTimeout);
    this.hoverTimeout = setTimeout(() => {
      this.sideNavHover = value;
    }, HOVER_DEBOUNCE_TIME_IN_MS);
  }

  fixNavbarLayout(policy: any) {
    // let keys = Object.keys(policy);
    // // console.log('sorr', policy, keys.length);
    // // for (const key of keys) {
    // //   if (
    // //     policy[key]['1240']?.layout &&
    // //     policy[key]['1240'].layout.y !== undefined
    // //   ) {
    // //     console.log('sorr', policy[key]['1240'].layout.y, policy[key].name);
    // //   }
    // // }
    // let sortedKeys = Object.keys(policy).sort((a, b) => {
    //   const valueA =
    //     (policy[a]['1240']?.oldLayout?.y || policy[a]['1240']?.layout?.y) ??
    //     Infinity; // Use Infinity if undefined
    //   const valueB =
    //     (policy[b]['1240']?.oldLayout?.y || policy[b]['1240']?.layout?.y) ??
    //     Infinity; // Use Infinity if undefined
    //   return valueA - valueB;
    // });
    // for (const elementKey of sortedKeys)
    //   console.log('finalsorted Policy before', policy[elementKey]['1240']?.layout?.y, policy[elementKey]?.name);
    // let totalY = 0;
    // for (const elementKey of sortedKeys) {
    //   const element = policy[elementKey]['1240']; // Access the layout for the specific screen size
    //   if (element && isNotPresent(element?.oldLayout)) {
    //     element.oldLayout = structuredClone(element?.layout);
    //   }
    //   // console.log('finalsorted', element.layout.y, element.name);
    //   if (
    //     element?.layout &&
    //     element.layout?.y !== undefined &&
    //     element.layout?.rows !== undefined &&
    //     (element?.visible?.isVisible !== false ||
    //       element['1240']?.isVisible !== false)
    //   ) {
    //     element.layout.y = totalY;
    //     totalY += element?.layout.rows;
    //   }
    // }
    // for (const elementKey of sortedKeys)
    //   if(policy[elementKey]['1240']?.isVisible == true)
    // console.log('finalsorted Policy after', policy[elementKey]['1240']?.layout?.y, policy[elementKey]?.name);
  }



  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    const theme = this.isDarkMode ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    // document.body.classList.toggle('dark-mode', this.isDarkMode);
    // document.body.classList.toggle('light-mode', !this.isDarkMode);
    localStorage.setItem('theme', theme);
  }

}
