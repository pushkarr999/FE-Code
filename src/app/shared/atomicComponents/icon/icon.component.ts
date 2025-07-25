import {
  Component,
  HostListener,
  Input,
  OnDestroy,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType } from 'angular-gridster2';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isPresent, updateJSON } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
})
export class IconComponent implements OnDestroy {
  @Input() element!: FieldInterface;
  @Input() selected: any;
  @Input() flipIcon: any;
  @Input() resourceId: string = '';
  @Input() canvasId: string = '';
  @Input() magicModeEnabled: boolean = false;
  @Input() parentPolicy!: any;
  @Input() isWidgetRenderer = false;
  @Input() gridKey: string = '';
  @Input() insideTableCard: boolean = false;
  @Input() insideTable: boolean = false;
  @Input() rowId!: number;
  @Input() tableId!: string;
  @Input() inMagicModal!: boolean;
  tableCardAffectedChangesSubscription!: Subscription;
  @ViewChild('menuIcon') menuIcon!: MatMenu;
  @Input() isPreview!: boolean;
  isMenuOpen: boolean = false;
  menuRowHeight: number = 0;
  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;
  fullScreenSubscription!: Subscription;
  ctaListener!: Subscription;

  constructor(
    private commonService: CommonService,
    private router: Router,
  ) {}
  ngOnDestroy() {
    if (this.tableCardAffectedChangesSubscription) {
      this.tableCardAffectedChangesSubscription.unsubscribe();
    }
    this.fullScreenSubscription?.unsubscribe();
    this.ctaListener.unsubscribe();
  }
  ngOnInit() {
    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.magicModeEnabled = true;
    } else {
      this.magicModeEnabled = false;
    }
    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        if (ctaData.cta) {
          if (ctaData.cta['click']?.type == 1) {
            if (
              ctaData?.cta?.click?.detail?.view == 'detail' &&
              ctaData.cta['click']['detail']['data'].params.collection.key ==
                'widgets'
            ) {
              let dashboardChanged = this.commonService.getDashboardChanged();
              console.log('FUNCTION: ', dashboardChanged, ctaData);
              if (dashboardChanged) {
                // this.closeMenu();
                this.trigger.closeMenu();
              }
            }
          }
        }
      });
    this.fullScreenSubscription = this.commonService
      .getFullScreenSubscription()
      .subscribe((value: boolean) => {
        this.toggleFullScreen(value);
      });
    if (
      this.element &&
      this.element['1240'] &&
      this.element['1240'].hasOwnProperty('childs')
    ) {
      for (let childs in this.element['1240']['childs']) {
        if (this.element['1240']['childs'][childs] !== undefined) {
          let childElement = this.element['1240']['childs'][childs];
          if (
            childElement['1240']?.layout !== undefined &&
            childElement['1240'].isVisible == true
          )
            this.menuRowHeight += childElement['1240'].layout?.rows;
        }
      }
    }
    if (this.insideTable) {
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          // console.log(
          //   '$tableCardAffectedChangesSubscription ',
          //   this.element.name,
          //   table._id,
          //   this.rowId,
          //   this.tableId,
          // );
          if (table._id == this.tableId) {
            table.fValue.forEach((row: any) => {
              if (
                (row.idx == this.rowId || row._id == this.rowId) &&
                isPresent(row?.$affected)
              ) {
                row?.$affected?.forEach((aff: any) => {
                  if (aff.key == this.element.key) {
                    this.element = structuredClone(this.element);
                    this.element = updateJSON(this.element, aff);
                    console.log('$VALUS SET ', row, this.element);
                  }
                });
              }
            });
          }
        });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('Changes detected in icon');
  }
  toggleFullScreen(value: boolean) {
    if (this.element.edit && this.element.parentGridKey == 'widgetHeader')
      this.element.edit.isEditable = !value;
  }

  get areAnyChildrenVisible(): boolean {
    return (
      this.element['1240'].childs &&
      (Object.values(this.element['1240'].childs).some(
        (child: any) => child['1240'].isVisible == true,
      ) as any)
    );
  }
  closeMenu() {
    console.log('Calling closeMenu ', this.trigger);
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenuTrigger() {
    console.log('closing trigger now');
    if (this.trigger) {
      // this.trigger.closeMenu();
    }
  }

  callCta(element: FieldInterface) {
    if (
      !this.magicModeEnabled &&
      this.element.edit &&
      this.element.edit?.isEditable
    ) {
      this.isMenuOpen = !this.isMenuOpen;
      console.log(
        'In callCta of icon component',
        this.isMenuOpen,
        element,
        this.element,
      );
      if (this.resourceId) element.resourceId = this.resourceId;
      this.commonService.callCta(element);
    }
  }
}
