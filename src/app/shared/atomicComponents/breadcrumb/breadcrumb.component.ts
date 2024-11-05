import {
  Component,
  HostListener,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewEncapsulation,
} from '@angular/core';
import { BreadcrumbService } from './breadcrumb.service';
import {
  ActivatedRoute,
  NavigationEnd,
  NavigationStart,
  Router,
} from '@angular/router';
import { Event as NavigationEvent } from '@angular/router';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { distinctUntilChanged, every, filter, map, Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import { areObjectsEqual } from 'src/app/utilities/helpers';

export interface BreadCrumb {
  label?: string;
  url?: string;
}

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss'],
  encapsulation: ViewEncapsulation.None, //! should not be used, figure out some other way to apply css
})
export class BreadcrumbComponent implements OnInit, OnChanges {
  breadCrumbSubscription!: Subscription;
  breadCrumbMarginSubscription!: Subscription;
  constructor(
    private commonService: CommonService,
    private router: Router,
  ) {
    console.log('breadcrumb constructor');
  }

  currentUrl = this.router.url;
  poppedItems!: BreadcrumbInterface[];
  breadcrumb!: BreadcrumbInterface[];
  visibleCrumbs!: BreadcrumbInterface[];
  hiddenCrumbs!: BreadcrumbInterface[];
  lastCrumb!: BreadcrumbInterface;
  margin: number = 0;
  dummy: any;

  ngOnDestroy() {
    if (this.breadCrumbSubscription) this.breadCrumbSubscription.unsubscribe();
    if (this.breadCrumbMarginSubscription)
      this.breadCrumbMarginSubscription.unsubscribe();
  }

  ngOnInit(): void {
    this.breadcrumb = this.commonService.breadcrumb;
    this.visibleCrumbs = this.commonService.visibleCrumb;
    this.hiddenCrumbs = this.commonService.hiddenCrumb;
    this.poppedItems = this.commonService.poppedItem;
    console.log(
      'breadcrumb init',
      this.breadcrumb,
      this.visibleCrumbs,
      this.hiddenCrumbs,
      this.router.url,
    );

    // this.breadcrumb = this.breadcrumb.slice( 0 ,this.hiddenCrumbs.length - 1);
    // this.commonService.setBreadcrumb(this.breadcrumb);

    // Handle PopStateEvent
    // window.addEventListener('popstate', (event) => {
    //   console.log('Browser navigation detected:', event);
    //   // Add your logic here for browser navigation
    // });

    if (this.breadcrumb && this.breadcrumb.length == 0) {
      const str = localStorage.getItem('lastBreadcrumb');
      if (this.poppedItems && this.poppedItems.length == 0) {
        const popped = localStorage.getItem('poppedItem');
        if (popped != null) {
          let poppedObj = JSON.parse(popped);
          this.poppedItems = poppedObj;
          // localStorage.setItem('poppedItem', JSON.stringify(this.poppedItems));//!!!
        }
      }
      if (str != null) {
        console.log('localstorage', str, this.visibleCrumbs);

        let obj = JSON.parse(str);

        // this.breadcrumb.push(obj);
        // this.visibleCrumbs.push(obj);
        this.breadcrumb = obj;
        console.log('local calling from breadcrumb', this.breadcrumb, obj);

        this.commonService.setBreadcrumb(this.breadcrumb, this.poppedItems);
        this.breadcrumb = this.commonService.breadcrumb;
        this.visibleCrumbs = this.commonService.visibleCrumb;
        this.hiddenCrumbs = this.commonService.hiddenCrumb;
        this.poppedItems = this.commonService.poppedItem;
        this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
        console.log(
          'localstorage',
          str,
          this.poppedItems,
          obj,
          this.visibleCrumbs,
          this.breadcrumb,
        );
      }
    }

    this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];

    this.breadCrumbSubscription = this.commonService
      .getBreadcrumbListener()
      .subscribe((breadcrumb: BreadcrumbInterface[]) => {
        console.log('local from listener', this.breadcrumb, this.visibleCrumbs);

        this.breadcrumb = this.commonService.breadcrumb;
        this.visibleCrumbs = this.commonService.visibleCrumb;
        this.hiddenCrumbs = this.commonService.hiddenCrumb;
        this.poppedItems = this.commonService.poppedItem;
        this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
      });

    this.breadCrumbMarginSubscription = this.commonService
      .getBreadCrumbMarginListener()
      .subscribe((margin: number) => {
        console.log('Margin Loaded', margin);
        setTimeout(() => {
          this.margin = margin;
        }, 200);
      });

    console.log(
      'curl',
      this.currentUrl,
      this.breadcrumb[this.breadcrumb.length - 1],
    );
    console.log(
      'curl',
      this.compareUrlAndObject(
        this.currentUrl,
        this.breadcrumb[this.breadcrumb.length - 2],
      ),
    );

    if (
      this.compareUrlAndObject(
        this.currentUrl,
        this.breadcrumb[this.breadcrumb.length - 2],
      ) &&
      structuredClone(this.poppedItems)
    ) {
      console.log(
        'curl back',
        structuredClone(this.poppedItems),
        this.compareUrlAndObject(
          this.currentUrl,
          this.breadcrumb[this.breadcrumb.length - 2],
        ),
      );
      // this.poppedItems.push(this.breadcrumb.slice(this.breadcrumb.length -1, this.breadcrumb.length)as any)

      //check if popped items not null
      // let crumb = this.breadcrumb[this.breadcrumb.length -1]
      // if(crumb.url != this.poppedItems[0].url &&
      //   crumb.params.key != this.poppedItems[0].params.key &&
      //   crumb.params?.resourceId != this.poppedItems[0].params?.resourceId
      //  )

      this.poppedItems.push(this.breadcrumb[this.breadcrumb.length - 1]);
      console.log('curl compar back item', this.poppedItems);
      this.breadcrumb = this.breadcrumb.slice(0, this.breadcrumb.length - 1);
      this.commonService.setBreadcrumb(this.breadcrumb, this.poppedItems);
      console.log('curl back ites', this.breadcrumb);
    }
    console.log(
      'curl comparing up',
      this.currentUrl,
      this.poppedItems[0],
      this.poppedItems.length,
    );

    if (this.poppedItems && this.poppedItems.length > 0) {
      console.log(
        'curl comparing',
        this.currentUrl,
        this.poppedItems,
        this.poppedItems.length,
        this.compareUrlAndObject(this.currentUrl, this.poppedItems[0]),
      );
      if (
        this.compareUrlAndObject(
          this.currentUrl,
          this.poppedItems[this.poppedItems.length - 1],
        )
      ) {
        console.log('curl forward');
        let itemToAdd = this.poppedItems[this.poppedItems.length - 1];
        this.poppedItems = this.poppedItems.slice(
          0,
          this.poppedItems.length - 1,
        );
        console.log('curl forward item', this.poppedItems, itemToAdd);
        this.breadcrumb.push(itemToAdd);
        this.commonService.setBreadcrumb(this.breadcrumb, this.poppedItems);
      }
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('changed...');
  }

  getIcon(item: any, i: number) {
    let icon = '';

    if (item.url == 'list') {
      icon = 'listBreadcrumb';
    }
    if (item.url == 'list' && i === this.visibleCrumbs.length - 1) {
      icon = 'listBreadcrumbBlue';
    }
    if (item.url == 'detail') {
      icon = 'detailBreadcrumb';
    }
    if (item.url == 'detail' && i === this.visibleCrumbs.length - 1) {
      icon = 'detailBreadcrumbBlue';
    }
    if (item.url == 'graphical') {
      icon = 'canvasBreadcrumb';
    }
    if (item.url == 'graphical' && i === this.visibleCrumbs.length - 1) {
      icon = 'canvasBreadcrumbBlue';
    }
    return icon;
  }

  onClick(item: BreadcrumbInterface, i: number, type: string) {
    console.log('onclick...', this.lastCrumb, '>>>>', item);
    console.log(
      'current url:',
      item,
      i,
      type,
      this.breadcrumb,
      this.visibleCrumbs,
      this.hiddenCrumbs,
      !areObjectsEqual(this.lastCrumb.params, item.params),
    );
    if (
      item.label != '...' &&
      (this.lastCrumb.url != item.url ||
        !areObjectsEqual(this.lastCrumb.params, item.params))
    ) {
      const url: any = item.url;
      const magicModeEnabled = this.commonService.getMagicMode();
      let queryParams: any = item.params;
      if (magicModeEnabled) {
        queryParams = { ...queryParams, magic: true };
      }
      // this.router.navigateByUrl(url);
      this.router
        .navigateByUrl('/loader', { skipLocationChange: true })
        .then(() => {
          this.router.navigate([url], { queryParams });
        });
      if (type == 'visible')
        this.breadcrumb = this.breadcrumb.slice(
          0,
          this.hiddenCrumbs.length + i + 1,
        );
      else if (type == 'hidden')
        this.breadcrumb = this.breadcrumb.slice(0, i + 2);
      console.log('slicing by:', this.hiddenCrumbs, i, i + 2);

      // this.breadcrumb.push(item); //! Need to check why are we pushing into breadcrumb again after slicing
      this.commonService.setBreadcrumb(this.breadcrumb);
    }
  }

  compareUrlAndObject(urlString: string, obj: any): boolean {
    if (obj != undefined) {
      // Parse the URL and extract the parameters
      const urlParams = this.extractParams(urlString);
      console.log('curl params', urlParams);
      console.log('Object CURL Params:', obj.params, obj[0]?.params);

      // Check if the parameters match the object's params
      return (
        urlParams.url === obj.url &&
        urlParams.key === obj.params.key &&
        urlParams.resourceId === obj.params.resourceId &&
        urlParams.collection === obj.params.collection
      );
    } else {
      return false;
    }
  }

  // Helper function to extract parameters from the string
  private extractParams(urlString: string): {
    url: string;
    resourceId?: string;
    key: string;
    collection: string;
  } {
    const urlParts = urlString.split('?');
    const baseUrl = urlParts[0].slice(1); // Extract base URL
    const queryParams = urlParts[1] ? urlParts[1].split('&') : [];

    const params: { [key: string]: string } = {};
    queryParams.forEach((param) => {
      const [key, value] = param.split('=');
      if (key) {
        params[key] = decodeURIComponent(value || '');
      }
    });

    return {
      url: baseUrl,
      resourceId: params['resourceId'],
      key: params['key'] || '',
      collection: params['collection'] || '',
    };
  }
}
