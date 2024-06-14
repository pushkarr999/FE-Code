import { Injectable } from '@angular/core';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

@Injectable({
  providedIn: 'root',
})
export class IconRegistryService {
  title = 'EazyIot';
  constructor(
    private iconRegistry: MatIconRegistry,
    private sanitizer: DomSanitizer
  ) {}
  registerIconsFromSVG() {
    this.iconRegistry.addSvgIcon(
      'backArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/backArrow.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'frontArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/frontArrow.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'plus',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/plus.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'archive',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/archive.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'filter',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/filter.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'tick',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-success.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'error',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-error.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'info',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-information.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'loader',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/loader.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'down',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/down.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'chevronRight',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/chevronRight.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'chevronRight',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/chevronRight.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'downArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/downArrow.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'hamburger',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/hamburger.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'tooltip',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/info.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'warn',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-warning.svg' //svg resource
      )
    );
    this.iconRegistry.addSvgIcon(
      'modalcross',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/modalcross.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'downArrow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-caret-default.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'downArrowActive',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-caret-active-closed.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'upArrowActive',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/icon-caret-active-open.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'addIcon',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/ion_add-outline.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'hamburger',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/quill_hamburger.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'previous',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Previous.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'next',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/Next.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'dashboard',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/dashboard.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'reports',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/report.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'devices',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/devices.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'workflow',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/workflow.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'settings',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/settings.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'alert',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/alert.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'integer',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/integer.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'float',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/float.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'string',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/string.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'boolean',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/boolean.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'form',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/form.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'container',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/container.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'datetime',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/datetime.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'selection',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/selection.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'save',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/save.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'select',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/select.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'noData',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/noData.svg' //svg resource
      )
    );

    this.iconRegistry.addSvgIcon(
      'refresh',
      this.sanitizer.bypassSecurityTrustResourceUrl(
        '../assets/images/refresh.svg' //svg resource
      )
    );
  }
}
