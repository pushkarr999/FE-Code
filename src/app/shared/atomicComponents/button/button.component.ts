import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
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

  callCta(item: FieldInterface, event: Event) {
    if (!this.isLoading) {
      console.log('clicked..', item, this.resourceId);

      // this.isLoading = !this.isLoading;

      this.isMenuOpen = !this.isMenuOpen;

      if (
        item.cta !== undefined &&
        item.cta['click'].detail.url == 'closeMagic'
      ) {
        this.commonService.callCta(item);
      } else if (item.cta !== undefined && item.cta['click'].type == 1) {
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
      if (
        item.cta !== undefined &&
        item.cta['click'].detail.url == 'removeWidget'
      ) {
        item['resourceId'] = this.resourceId;
        item['canvasId'] = this.canvasId;
        this.commonService.callCta(item);
        console.log('Remove Widget Called');
      } else if (
        item.cta !== undefined &&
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
    }

    // setTimeout(() => {
    //   this.isLoading = !this.isLoading;
    // }, 3000);
  }
  closeMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}
