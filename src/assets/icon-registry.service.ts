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
                '../assets/images/backArrow.svg', //svg resource
            )
        );

        this.iconRegistry.addSvgIcon(
        'frontArrow',
        this.sanitizer.bypassSecurityTrustResourceUrl(
            '../assets/images/frontArrow.svg' //svg resource
        )
        );
    }
}
