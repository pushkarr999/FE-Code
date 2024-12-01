import { OverlayContainer } from '@angular/cdk/overlay';
import {
  Component,
  EventEmitter,
  Input,
  Output,
  Renderer2,
  ViewChild,
} from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import { Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  AFFECTED_ACTION,
  ELEMENT_TYPES,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import { isNotPresent } from 'src/app/utilities/helpers';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})
export class ButtonComponent {
  @Input() element!: FieldInterface;
  @Input() insideAccordion: boolean = false;
  @Input() resourceId: string = '';
  @Input() canvasId: string = '';
  @Output() submitEmitter: EventEmitter<any> = new EventEmitter();
  @ViewChild(MatMenuTrigger) menuTrigger!: MatMenuTrigger;
  isMenuOpen: boolean = false;
  isLinkActive: boolean = false;
  isMagicMode: boolean = false;
  isLoading: boolean = false;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  ELEMENT_TYPES: EnumInterface = ELEMENT_TYPES;
  elementType: number = -1;
  constructor(
    private commonService: CommonService,
    private router: Router,
    private overlayContainer: OverlayContainer,
    private renderer: Renderer2
  ) {}

  ngOnInit() {
    this.elementType = this.element.elementType || -1;

    if (this.router.url.includes('magic')) {
      this.isMagicMode = true;
    }
    if (this.element) {
      console.log('element passed to app-button', this.element);
    }
  }

  callCta(item: FieldInterface, event: Event, type: string) {
    console.log(
      'Overlay container ',
      this.overlayContainer.getContainerElement()
    );
    if (!this.isLoading) {
      console.log('clicked..', item, this.resourceId);
      // if (
      //   this.overlayContainer &&
      //   this.overlayContainer.getContainerElement()
      // ) {
      //   const overlayContainer = this.overlayContainer.getContainerElement();
      //   const matPanel = this.renderer.selectRootElement(
      //     '.mat-mdc-menu-panel',
      //     true
      //   );
      //   console.log('Mat panel element ', matPanel);
      //   if (matPanel) {
      //     this.renderer.addClass(matPanel, 'margin-top-8px');
      //   }
      // }

      // this.isLoading = !this.isLoading;

      this.isMenuOpen = !this.isMenuOpen;
      if (type === 'menu') {
        this.commonService.setMenuOpen(true, this.menuTrigger);
        const overlayPane = document.querySelector(
          '.cdk-overlay-pane .mat-mdc-menu-panel'
        );
        console.log('Menu trigger ', overlayPane);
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
      console.log('Menu trigger callCta isMenuOpen ', this.isMenuOpen);
      console.log('Menu trigger callCta', this.menuTrigger);
      if (
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].detail.url == 'closeMagic'
      ) {
        this.commonService.callCta(item);
      } else if (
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
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].detail.url == 'removeWidget'
      ) {
        item['resourceId'] = this.resourceId;
        item['canvasId'] = this.canvasId;
        this.commonService.callCta(item);
        console.log('Remove Widget Called');
      } else if (
        item.cta !== undefined &&
        item.cta['click'] != undefined &&
        item.cta['click'].detail.url == 'addWidgetModalInDetail'
      ) {
        item['resourceId'] = this.resourceId;
        this.commonService.callCta(item);
        console.log('Remove Widget Called');
      } else {
        if (!isNotPresent(item.cta)) {
          this.commonService.callCta(item);
        }
        this.submitEmitter.emit();
      }

      if (item.affectee) {
        for (let aff of item.affectee) {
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

  setContainerStyle($event: any) {
    console.log(
      'Button component style \n',
      $event,
      ' \n ',
      this.overlayContainer
    );
  }

  closeMenu() {
    this.isMenuOpen = !this.isMenuOpen;
    console.log('Menu trigger closeMenu', this.isMenuOpen);
  }
}
