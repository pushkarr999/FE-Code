import { __decorate } from "tslib";
import { Component } from '@angular/core';
let FlowViewComponent = class FlowViewComponent {
    constructor(sanitizer, commonService, cdr) {
        this.sanitizer = sanitizer;
        this.commonService = commonService;
        this.cdr = cdr;
        this.url = ''; // SafeResourceUrl to bind sanitized URLs
        this.flowId = '';
        this.baseUrl = window.location.protocol + '//' + window.location.hostname + ':1880/#flow/';
    }
    // Function to sanitize the URL
    sanitizeUrl(url) {
        return this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }
    ngOnInit() {
        // Subscribe to the trigger flow changes
        const workflowToken = this.commonService.getWorkflowToken();
        this.baseUrl = `${window.location.protocol == 'http:' ? 'https:' : window.location.protocol}//${window.location.hostname == 'localhost' ? 'uatworkflow.eazyiot.in' : window.location.hostname}:1880?access_token=${workflowToken}&expires_in=604800&token_type=Bearer/#flow/`;
        this.triggerFlowChanged = this.commonService
            .getTriggerFlowChange()
            .subscribe((data) => {
            if (data && data.length > 0) {
                console.log('Received flowId:', data, this.baseUrl); // Debugging the flowId
                this.flowId = data;
                const newUrl = this.baseUrl + this.flowId;
                // this.url = this.sanitizeUrl(
                //   this.baseUrl + this.flowId + `/${new Date().getTime()}`
                // );
                const iframe = document.getElementById('iFrame');
                this.url = ''; // reset the iframe source to force a reload
                setTimeout(() => {
                    this.url = this.sanitizeUrl(this.baseUrl + this.flowId);
                }, 100);
                console.log('Updated URL:', this.url); // Debugging the sanitized URL
                // Manually trigger change detection
                this.cdr.detectChanges();
            }
        });
    }
    // Unsubscribe to avoid memory leaks
    ngOnDestroy() {
        if (this.triggerFlowChanged) {
            this.triggerFlowChanged.unsubscribe();
        }
    }
};
FlowViewComponent = __decorate([
    Component({
        selector: 'app-flow-view',
        templateUrl: './flow-view.component.html',
        styleUrls: ['./flow-view.component.scss'],
    })
], FlowViewComponent);
export { FlowViewComponent };
//# sourceMappingURL=flow-view.component.js.map