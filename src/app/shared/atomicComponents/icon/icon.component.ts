import { Component, Input, SimpleChanges, ViewChild } from '@angular/core';
import { MatMenu, MatMenuTrigger } from '@angular/material/menu';
import { Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
})
export class IconComponent {
  @Input() element!: FieldInterface;
  @Input() selected: any;
  @Input() resourceId: string = '';
  @Input() canvasId: string = '';
  @Input() magicModeEnabled: boolean = false;
  @Input() parentPolicy!: any;
  @Input() isWidgetRenderer = false;
  @Input() gridKey: string = '';

  @ViewChild('menuIcon') menuIcon!: MatMenu;
  isMenuOpen: boolean = false;
  menuRowHeight: number = 0;
  @ViewChild(MatMenuTrigger) trigger!: MatMenuTrigger;

  constructor(
    private commonService: CommonService,
    private router: Router,
  ) {}
  ngOnInit() {
    console.log('checkboxsss,', this.element);

    if (
      this.router.url.includes('magic=true') &&
      this.commonService.getMagicModeAccess() == true
    ) {
      this.magicModeEnabled = true;
    } else {
      this.magicModeEnabled = false;
    }

    if (this.element && this.element.hasOwnProperty('childs')) {
      for (let childs in this.element['childs']) {
        if (this.element['childs'][childs] !== undefined) {
          let childElement = this.element['childs'][childs];
          if (
            childElement['1240']?.layout !== undefined &&
            childElement['1240'].isVisible == true
          )
            this.menuRowHeight += childElement['1240'].layout?.rows;
        }
      }
    }
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('Changes detected in icon');
  }

  get areAnyChildrenVisible(): boolean {
    return (
      this.element.childs &&
      (Object.values(this.element.childs).some(
        (child: any) => child['1240'].isVisible == true,
      ) as any)
    );
  }

  closeMenu() {
    console.log('Calling closeMenu');
    this.isMenuOpen = !this.isMenuOpen;
  }
  closeMenuTrigger(trigger: any) {}

  callCta(element: FieldInterface) {
    if (
      !this.magicModeEnabled &&
      this.element.edit &&
      this.element.edit?.isEditable
    ) {
      this.isMenuOpen = !this.isMenuOpen;
      console.log('In callCta of icon component', this.isMenuOpen);
      if (this.resourceId) element.resourceId = this.resourceId;
      this.commonService.callCta(element);
    }
  }
}
