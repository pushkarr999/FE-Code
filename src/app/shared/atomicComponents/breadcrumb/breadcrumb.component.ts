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
import {
  areObjectsEqual,
  compareUrlAndObject,
} from 'src/app/utilities/helpers';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';
import { GenericDialogModalComponent } from '../generic-dialog-modal/generic-dialog-modal.component';
import { MatDialog } from '@angular/material/dialog';

export interface BreadCrumb {
  name?: string;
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
    private dialog: MatDialog,
    private commonService: CommonService,
    private router: Router,
    private snackBar: MatSnackBar,
  ) {}

  currentUrl = this.router.url;
  poppedItems!: BreadcrumbInterface[];
  breadcrumb!: BreadcrumbInterface[];
  visibleCrumbs!: BreadcrumbInterface[];
  hiddenCrumbs!: BreadcrumbInterface[];
  wholeBreadcrumb!: BreadcrumbInterface[];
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

    // this.breadcrumb = this.breadcrumb.slice( 0 ,this.hiddenCrumbs.length - 1);
    // this.commonService.setBreadcrumb(this.breadcrumb);

    // Handle PopStateEvent
    // window.addEventListener('popstate', (event) => {
    //   console.log('Browser navigation detected:', event);
    //   // Add your logic here for browser navigation
    // });

    if (this.breadcrumb && this.breadcrumb.length == 0) {
      let str = sessionStorage.getItem('lastBreadcrumb');
      // if(str == undefined || str.length == 0){
      //   str = localStorage.getItem('lastBreadcrumb')
      // }
      if (this.poppedItems && this.poppedItems.length == 0) {
        let popped = sessionStorage.getItem('poppedItem');
        // if(popped == undefined || popped.length == 0){
        //   popped = localStorage.getItem('poppedItem')
        // }
        if (popped != null) {
          let poppedObj = JSON.parse(popped);
          this.poppedItems = poppedObj;
          // localStorage.setItem('poppedItem', JSON.stringify(this.poppedItems));//!!!
        }
      }
      if (str != null) {
        let obj = JSON.parse(str);

        // this.breadcrumb.push(obj);
        // this.visibleCrumbs.push(obj);
        this.breadcrumb = obj;

        this.commonService.setBreadcrumb(this.breadcrumb, this.poppedItems);
        this.breadcrumb = this.commonService.breadcrumb;
        this.visibleCrumbs = this.commonService.visibleCrumb;
        this.hiddenCrumbs = this.commonService.hiddenCrumb;
        this.poppedItems = this.commonService.poppedItem;
        this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
      }
    }

    this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];

    this.breadCrumbSubscription = this.commonService
      .getBreadcrumbListener()
      .subscribe((breadcrumb: BreadcrumbInterface[]) => {
        this.breadcrumb = this.commonService.breadcrumb;
        this.visibleCrumbs = this.commonService.visibleCrumb;
        this.hiddenCrumbs = this.commonService.hiddenCrumb;
        this.poppedItems = this.commonService.poppedItem;
        this.lastCrumb = this.breadcrumb[this.breadcrumb.length - 1];
        this.wholeBreadcrumb = this.commonService.wholeBreadcrumb;
      });

    this.breadCrumbMarginSubscription = this.commonService
      .getBreadCrumbMarginListener()
      .subscribe((margin: number) => {
        setTimeout(() => {
          this.margin = margin;
        }, 200);
      });

    if (
      compareUrlAndObject(
        this.currentUrl,
        this.breadcrumb[this.breadcrumb.length - 2],
      ) &&
      structuredClone(this.poppedItems)
    ) {
      // this.poppedItems.push(this.breadcrumb.slice(this.breadcrumb.length -1, this.breadcrumb.length)as any)

      //check if popped items not null
      // let crumb = this.breadcrumb[this.breadcrumb.length -1]
      // if(crumb.url != this.poppedItems[0].url &&
      //   crumb.params.key != this.poppedItems[0].params.key &&
      //   crumb.params?.resourceId != this.poppedItems[0].params?.resourceId
      //  )
      this.poppedItems.push(this.breadcrumb[this.breadcrumb.length - 1]);
      this.breadcrumb = this.breadcrumb.slice(0, this.breadcrumb.length - 1);
      this.commonService.setBreadcrumb(this.breadcrumb, this.poppedItems);
    }

    if (this.poppedItems && this.poppedItems.length > 0) {
      if (
        compareUrlAndObject(
          this.currentUrl,
          this.poppedItems[this.poppedItems.length - 1],
        )
      ) {
        // let itemToAdd = this.poppedItems[this.poppedItems.length - 1];
        this.poppedItems = this.poppedItems.slice(
          0,
          this.poppedItems.length - 1,
        );
        // this.breadcrumb.push(itemToAdd);
        this.commonService.setBreadcrumb(this.breadcrumb, this.poppedItems);
      }
    }

    if (this.breadcrumb.length == 2) {
      const firstBreadcrumb = this.breadcrumb[0];
      const secondBreadcrumb = this.breadcrumb[1];

      if (!!firstBreadcrumb && !!secondBreadcrumb) {
        if (firstBreadcrumb.params.tabId !== secondBreadcrumb.params.tabId) {
          this.breadcrumb = this.breadcrumb.slice(1);
          this.commonService.setBreadcrumb(this.breadcrumb, this.poppedItems);
        }
      }
    }
  }

  ngOnChanges(changes: SimpleChanges): void {}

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
    if (
      item.name != '...' &&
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
      const dashboardChanged = this.commonService.getDashboardChanged();
      if (dashboardChanged) {
        // this.commonService.setDashboardChanged(false);
        // this.snackBar.openFromComponent(ToasterComponent, {
        //   duration: 2000,
        //   horizontalPosition: 'start',
        //   verticalPosition: 'bottom',
        //   data: {
        //     isInfo: true,
        //     title: 'Unsaved Changes on Page',
        //     message:
        //       'There are few unsaved changes on the page. The changes will be lost if you proceed without saving',
        //   },
        // });

        const unsavedDialog = this.dialog.open(GenericDialogModalComponent, {
          height: '10rem',
          width: '25rem',
          // data: element,
        });
        unsavedDialog.afterClosed().subscribe((result: any) => {
          this.commonService.setDashboardChanged(false);
        });
      } else {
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

        // this.breadcrumb.push(item); //! Need to check why are we pushing into breadcrumb again after slicing
        this.commonService.setBreadcrumb(this.breadcrumb);
      }
    }
  }
}
