import { Component, OnDestroy, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-flow-view',
  templateUrl: './flow-view.component.html',
  styleUrls: ['./flow-view.component.scss'],
})
export class FlowViewComponent implements OnInit, OnDestroy {
  url: SafeResourceUrl = ''; // SafeResourceUrl to bind sanitized URLs
  triggerFlowChanged!: Subscription;
  flowId: string = '';
  baseUrl =
    window.location.protocol + '//' + window.location.hostname + ':1880/#flow/';

  constructor(
    private sanitizer: DomSanitizer,
    private commonService: CommonService,
    private cdr: ChangeDetectorRef // Inject ChangeDetectorRef
  ) {}

  // Function to sanitize the URL
  sanitizeUrl(url: string): SafeResourceUrl {
    return this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  ngOnInit() {
    // Subscribe to the trigger flow changes
    const workflowToken = this.commonService.getWorkflowToken();
    this.baseUrl = `${
      window.location.protocol == 'http:' ? 'https:' : window.location.protocol
    }//${
      window.location.hostname == 'localhost'
        ? 'app.eazyiot.in'
        : window.location.hostname
    }:1880?access_token=${workflowToken}&expires_in=604800&token_type=Bearer/#flow/`;
    this.triggerFlowChanged = this.commonService
      .getTriggerFlowChange()
      .subscribe((data: any) => {
        if (data && data.length > 0) {
          console.log('Received flowId:', data, this.baseUrl); // Debugging the flowId
          this.flowId = data;
          const newUrl = this.baseUrl + this.flowId;
          // this.url = this.sanitizeUrl(
          //   this.baseUrl + this.flowId + `/${new Date().getTime()}`
          // );

          const iframe = document.getElementById('iFrame') as HTMLIFrameElement;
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
}
