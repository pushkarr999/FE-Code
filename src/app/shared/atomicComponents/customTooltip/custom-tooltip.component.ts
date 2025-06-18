import { OverlayRef } from '@angular/cdk/overlay';
import { Component, Input, OnInit, TemplateRef } from '@angular/core';

@Component({
  selector: 'app-custom-tooltip',
  templateUrl: './custom-tooltip.component.html',
  styleUrls: ['./custom-tooltip.component.scss'],
})
export class CustomTooltipComponent implements OnInit {
  @Input() text!: string;
  @Input() title!: string;
  @Input() isLeft!: boolean;
  @Input() description!: string;
  @Input() overLayRef!: OverlayRef;
  constructor() {}

  ngOnInit() {
    console.log('customToolitp ', this.text, this.title);
    if (this.text?.length > 60) {
      // this.text = this.text.slice(0, 60) + '...';
    }
    if (this.title?.length > 60) {
      this.title = this.title.slice(0, 60) + '...';
    }
    if (this.description?.length > 160) {
      this.description = this.description.slice(0, 160) + '...';
    }

    // setTimeout(() => {

    // }, 2000);
  }
  closeTooltip() {
    if (this.overLayRef) {
      this.overLayRef.detach();
    }
  }
}
