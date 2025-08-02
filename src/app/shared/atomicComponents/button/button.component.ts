import { OverlayContainer } from '@angular/cdk/overlay';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  Renderer2,
  ViewChild,
  ElementRef,
  SimpleChanges,
  OnDestroy,
  forwardRef
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { MatMenuTrigger } from '@angular/material/menu';
import { ActivatedRoute, Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType } from 'angular-gridster2';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  AFFECTED_ACTION,
  ELEMENT_TYPES,
  VAL_REPRESENTATION
} from 'src/app/utilities/constants/constants';
import { isNotPresent, isPresent, updateJSON } from 'src/app/utilities/helpers';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ButtonComponent),
      multi: true
    }
  ]
})
export class ButtonComponent implements ControlValueAccessor, OnDestroy {
  @Input() element!: FieldInterface;
  @Input() insideAccordion: boolean = false;
  @Input() insideForm: boolean = false;
  @Input() resourceId: string = '';
  @Input() canvasId: string = '';
  @Input() matMenuElement: any;
  @Input() insideTableCard: boolean = false;
  @Input() insideTable: boolean = false;
  @Input() rowId!: string;
  @Input() tableId!: string;
  @Input() showLoader!: boolean;
  @Input() dontCheckMagicMode: boolean = false;
  @Input() inHeader: boolean = false;
  @Input() hideInVertical: boolean = false;
  tableCardAffectedChangesSubscription!: Subscription;
  @ViewChild('labelContent') labelContent!: ElementRef;
  tooltipText: any = '';

  @Output() submitEmitter: EventEmitter<any> = new EventEmitter();
  @Output() clickEmitter: EventEmitter<any> = new EventEmitter();
  @ViewChild(MatMenuTrigger) menuTrigger!: MatMenuTrigger;
  isMenuOpen: boolean = false;
  isLinkActive: boolean = false;
  isMagicMode: boolean = false;
  isLoading: boolean = false;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  ELEMENT_TYPES: EnumInterface = ELEMENT_TYPES;
  activatedRouteSubscription!: Subscription;
  elementType: number = -1;
  constructor(
    private commonService: CommonService,
    private router: Router,
    private overlayContainer: OverlayContainer,
    private renderer: Renderer2,
    private activatedRoute: ActivatedRoute
  ) {}

  private internalValue: any;
  private onChange = (value: any) => {};
  private onTouched = () => {};

  writeValue(value: any): void {
    this.internalValue = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  // You must call this when value changes from the template
  onInputChange(value: any): void {
    this.internalValue = value;
    this.onChange(value);
    this.onTouched();
  }
  // setDisabledState?(isDisabled: boolean): void {
  //   throw new Error('Method not implemented.');
  // }

  ngOnInit() {
    this.elementType = this.element?.['1240']?.elementType || -1;

    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (
          params['magic'] != 'undefined' &&
          params['magic'] == 'true' &&
          this.commonService.getMagicModeAccess() == true &&
          !this.dontCheckMagicMode
        )
          this.isMagicMode = true;
        else {
          this.isMagicMode = false;
        }
      }
    );
    if (this.insideTable) {
      this.element = structuredClone(this.element);
      this.tableCardAffectedChangesSubscription = this.commonService
        .getTableCardAffectedChanges()
        .subscribe((table: FieldInterface) => {
          // if (this.rowId == '00000034') this.element['1240'].isVisible = false;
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
                    // this.element = {};
                    console.log(
                      '$VALUS SETBUTTOn ',
                      row,
                      structuredClone(this.element),

                      document.getElementById('00057184')
                    );
                  }
                });
              }
            });
          }
        });
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    // console.log('buttonchanges', changes, this.element.key);
  }

  ngOnDestroy() {
    this.activatedRouteSubscription?.unsubscribe();
    this.tableCardAffectedChangesSubscription?.unsubscribe();
  }

  callCta(item: FieldInterface, event: Event, type: string) {
    console.log('caaliing cta');

    if (!this.isLoading) {
      this.isMenuOpen = !this.isMenuOpen;

      this.clickEmitter.emit(event);
      if (type === 'menu') {
        this.commonService.setMenuOpen(true, this.menuTrigger);
        const overlayPane = document.querySelector(
          '.cdk-overlay-pane .mat-mdc-menu-panel'
        );
        if (overlayPane) {
          (overlayPane as HTMLElement).style.marginTop = '8px';
        }
      } else {
        const menuOpen = this.commonService.getMenuOpen();
        if (menuOpen.open && menuOpen.matMenuTrigger) {
          menuOpen.matMenuTrigger.closeMenu();
          this.commonService.setMenuOpen(false, null);
        }
      }
      console.log('$calling cta ', this.resourceId, item);
      if (
        item?.edit &&
        item.edit?.isEditable &&
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click']?.detail?.data?.params != undefined &&
        this.resourceId
      ) {
        item.cta['click'].detail.data.params.resourceId = this.resourceId;
      }

      if (
        item?.edit &&
        item.edit?.isEditable &&
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].detail.url == 'closeMagic'
      ) {
        this.commonService.callCta(item);
      } else if (
        item?.edit &&
        item.edit?.isEditable &&
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].type == 1
      ) {
        if (this.resourceId != '') {
          item.cta['click'].detail.url = this.resourceId;
          item.cta['click'].detail.data.params.resourceId = this.resourceId;
          this.commonService.callCta(item);
        } else {
          if (!isNotPresent(item.cta)) {
            this.commonService.callCta(item);
          }

          this.submitEmitter.emit();
        }
      }
      //! ADDED ELSE IF IN PLACE OF IF IT WAS CAUSING
      else if (
        item?.edit &&
        item.edit?.isEditable &&
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].detail.url == 'removeWidget'
      ) {
        if (this.matMenuElement) {
          this.matMenuElement.closeMenu();
        }
        item['resourceId'] = this.resourceId;
        item['canvasId'] = this.canvasId;
        this.commonService.callCta(item);
      } else if (
        item?.edit &&
        item.edit?.isEditable &&
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].detail.url == 'addWidgetModalInDetail'
      ) {
        item['resourceId'] = this.resourceId;
        this.commonService.callCta(item);
      } else if (
        item?.edit &&
        item.edit?.isEditable &&
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].detail.url == 'download'
      ) {
        item['resourceId'] = this.resourceId;
        this.commonService.callCta(item);
      } else {
        if (this.matMenuElement) {
          this.matMenuElement.closeMenu();
        }

        if (!isNotPresent(item?.cta)) {
          this.commonService.callCta(item);
        }
        if (!this.insideForm) this.submitEmitter.emit();
      }

      if (item?.affectee) {
        for (let aff of item?.affectee) {
          if (
            !!aff &&
            !!aff.action &&
            aff.action.includes(AFFECTED_ACTION['onClick'])
          ) {
            this.commonService.setApplyAffectee(aff);
          }
        }
      }
    }

    // setTimeout(() => {
    //   this.isLoading = !this.isLoading;
    // }, 3000);
  }

  setContainerStyle($event: any) {}

  closeMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  isEditable() {
    return (this.element.edit && !this.element.edit.isEditable) as boolean;
  }
  ngAfterViewInit() {
    //for overflow
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth
      ) {
        this.tooltipText = this.element.name;
      } else {
        this.tooltipText = undefined;
      }
    }, 1000);
  }
}
