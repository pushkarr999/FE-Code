import { Component, Input } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-camera-stream',
  templateUrl: './camera-stream.component.html',
  styleUrls: ['./camera-stream.component.scss'],
})
export class CameraStreamComponent {
  safeStreamUrl: SafeResourceUrl | null = null;
  @Input() element: any;

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    if (this.element?.widgetData?.streamurl) {
      this.safeStreamUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
        this.element?.widgetData?.streamurl,
      );
    }
  }
}
