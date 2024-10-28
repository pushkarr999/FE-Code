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
import { Router } from '@angular/router';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { GridStackOptions } from 'gridstack';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements AfterViewInit {
  getMagicToggleSubscription!: Subscription;
  ctaSubscription!: Subscription;
  constructor(
    private commonService: CommonService,
    private router: Router,
  ) {}

  hideSideNav: boolean = false;
  sideNavHover: boolean = false;

  @ViewChild('header') header!: ElementRef;
  @ViewChild('footer') footer!: ElementRef;

  openTab: string = '';

  hoverTimeout!: ReturnType<typeof setTimeout>;
  gridstackOptions: GridStackOptions = {
    staticGrid: true,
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
    float: false,
    minRow: 10,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };

  // @Input() policy: any;
  @Input() navBarPolicy!: ViewMapInterface;
  @Input() viewMap!: ViewMapInterface;
  @Input() viewMapId!: string;
  @Input() policy: { [key: string]: { [key: string]: FieldInterface } } = {};
  @Input() magicMode: boolean = false;
  ngOnInit() {
    console.log(
      'navbar policy in navbar ',
      this.policy,
      this.router.url,
      'viewMap ',
      this.viewMap,
    );
    const editMode = this.commonService.getEditMode();
    if (editMode) {
      if (this.router.url.includes('magic')) {
        this.magicMode = true;
        console.log('magicMode value', this.magicMode);
      } else {
        this.magicMode = false;
      }
    }
    // this.commonService
    //   .getGridsterListener()
    //   .subscribe((gridsterPolicy: any) => {
    //     // for (let child in this.policy['body']) {
    //     //   // console.log("getGRidster Listener ",gridsterPolicy);
    //     //   if (this.policy['body'][child] !== undefined) {
    //     //     // console.log("getGRidster Listener ",gridsterPolicy);

    //     //     if (this.policy['body'][child][1240].layout !== undefined) {
    //     //       // console.log("getGRidster Listener ",gridsterPolicy);

    //     //       let layout = this.policy['body'][child][1240].layout;

    //     //       if (layout !== undefined) {
    //     //         let currentY: number = layout.y;
    //     //         let elementY: number = gridsterPolicy.y;

    //     //         if (currentY !== undefined && elementY !== undefined) {
    //     //           if (currentY > elementY) {
    //     //             console.log(
    //     //               'before setRows ',
    //     //               this.policy['body'][child].key,
    //     //               structuredClone(this.policy['body'][child][1240].layout)
    //     //             );

    //     //             if (gridsterPolicy.action == 'pull')
    //     //               console.log("PULL CALLED");

    //     //               currentY = currentY - (gridsterPolicy.rows - 2);

    //     //             if (gridsterPolicy.action == 'push')
    //     //               console.log("PUSH CALLED");

    //     //               currentY = currentY + (gridsterPolicy.rows - 2);
    //     //             // console.log("getGRidster Listener ",currentY);
    //     //             this.policy['body'][child][1240].layout = {
    //     //               ...layout,
    //     //               y: currentY,
    //     //             };
    //     //             console.log(
    //     //               'after setRows',
    //     //               this.policy['body'][child].key,
    //     //               structuredClone(this.policy['body'][child][1240].layout)
    //     //             );

    //     //             // this.policy['body'] =structuredClone(this.policy['body'])
    //     //           }
    //     //         }
    //     //       }
    //     //     }
    //     //   }
    //     // }
    //   });

    //this is to make link in nav active on load
    for (let link in this.policy['body']) {
      let element = this.policy['body'][link][1240];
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

    //this handles navigation link strokes
    this.ctaSubscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        const editMode = this.commonService.getEditMode();
        if (element.cta && element?.cta['click']?.type === 1 && !editMode) {
          console.log(
            'THIS IS THE ELEMENT',
            element.cta['click'],
            this.commonService.getDbConfig(),
          );

          let currentNavKey = this.commonService.getNavigationKey();
          let newCollection =
            element.cta['click'].detail?.data?.params?.collection;
          //this is to set the active collection to widget if we switch from graphical view to detail view from widget kebab
          if (currentNavKey != newCollection) {
            let policyBody = this.policy['body'];
            let objectKeys = Object.keys(policyBody);
            objectKeys.forEach((key: string) => {
              if (policyBody[key].key == newCollection) {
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
      });
    // console.log('MAHIC Toggle MAHIC Toggle ', this.magicMode);
    // this.magicMode = this.commonService.getMagicMode();
    // console.log('Updated Magic Mode', this.magicMode);

    this.getMagicToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('MAHIC Toggle ', element);
        this.magicMode = element['magicMode'] as boolean;
        setTimeout(() => {
          // this.setHeaderOptions();
          // this.setFooterOptions();
        }, 500);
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
    if (this.ctaSubscription) this.ctaSubscription.unsubscribe();
    if (this.getMagicToggleSubscription)
      this.getMagicToggleSubscription.unsubscribe();
  }

  ngAfterViewInit() {
    // this.setHeaderOptions();
    // this.setFooterOptions();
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
}
