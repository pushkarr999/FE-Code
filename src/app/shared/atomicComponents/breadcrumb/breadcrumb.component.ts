import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewEncapsulation,
} from '@angular/core';
import { BreadcrumbService } from './breadcrumb.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { Subscription, distinctUntilChanged, every, filter, map } from 'rxjs';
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

    console.log(
      'breadcrumb init',
      this.breadcrumb,
      this.visibleCrumbs,
      this.hiddenCrumbs,
      this.router.url,
    );

    if (this.breadcrumb && this.breadcrumb.length == 0) {
      const str = localStorage.getItem('lastElement');

      if (str != null) {
        console.log('localstorage', str, this.visibleCrumbs);

        let obj = JSON.parse(str);

        // this.breadcrumb.push(obj);
        this.visibleCrumbs.push(obj);
      }
    }

    this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];

    this.breadCrumbSubscription = this.commonService
      .getBreadcrumbListener()
      .subscribe((breadcrumb: BreadcrumbInterface[]) => {
        this.breadcrumb = this.commonService.breadcrumb;
        this.visibleCrumbs = this.commonService.visibleCrumb;
        this.hiddenCrumbs = this.commonService.hiddenCrumb;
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

  onClick(item: BreadcrumbInterface) {
    console.log('onclick...', this.lastCrumb, '>>>>', item);
    console.log(
      'current url:',
      item.url,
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

      this.breadcrumb.push(item);
      this.commonService.setBreadcrumb(this.breadcrumb);
    }
  }
}
