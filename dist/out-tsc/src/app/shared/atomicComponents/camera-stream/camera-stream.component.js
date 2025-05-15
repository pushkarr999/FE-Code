import { __decorate } from "tslib";
import { Component, Input } from '@angular/core';
let CameraStreamComponent = class CameraStreamComponent {
    constructor(sanitizer) {
        this.sanitizer = sanitizer;
        this.safeStreamUrl = null;
    }
    ngOnInit() {
        if (this.element?.widgetData?.streamurl) {
            this.safeStreamUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.element?.widgetData?.streamurl);
        }
    }
};
__decorate([
    Input()
], CameraStreamComponent.prototype, "element", void 0);
CameraStreamComponent = __decorate([
    Component({
        selector: 'app-camera-stream',
        templateUrl: './camera-stream.component.html',
        styleUrls: ['./camera-stream.component.scss'],
    })
], CameraStreamComponent);
export { CameraStreamComponent };
//# sourceMappingURL=camera-stream.component.js.map