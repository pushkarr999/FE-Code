import {
  AfterViewInit,
  Component,
  HostListener,
  Input,
  OnDestroy,
  OnInit,
  SimpleChange,
} from '@angular/core';
import { EChartsOption } from 'echarts';
import * as echarts from 'echarts';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { RESIZE_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-widget-builder',
  templateUrl: './widget-builder.component.html',
  styleUrls: ['./widget-builder.component.scss'],
})
export class WidgetBuilderComponent
  implements OnInit, OnDestroy, AfterViewInit
{
  @Input() option: EChartsOption = {};
  widgetHTMLElement!: HTMLElement;
  widget!: echarts.ECharts;
  @Input() widgetCardId: string = '';
  @Input() widgetData!: any;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  widgetTypeId: string = '';
  widgetResizeListener!: Subscription;
  widgetDataListener!: Subscription;

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // console.log('chartting resize on window resize');
      if (this.widget) this.widget.resize();
    }, RESIZE_DEBOUNCE_TIME_IN_MS);
  }
  constructor(
    private _backendService: BackendService,
    private commonService: CommonService,
  ) {}
  ngOnInit(): void {
    let widgetData = this.commonService.getWidgetData()[this.widgetCardId];
    if (widgetData) {
      this.widgetTypeId = widgetData['widgettypes_id'];
    }

    this.widgetResizeListener = this.commonService
      .getWidgetResized()
      .subscribe((id: string) => {
        console.log('$widgetBuilder resized ', this.widgetData, id);
        if (id == this.widgetCardId) {
          // have to put widget id ( field Id of widget in chart field)
          if (this.widget) this.widget.resize();
        }
      });

    this.widgetDataListener = this.commonService
      .getWidgetDataListener()
      .subscribe((id: string) => {
        console.log('This is getWidget Data Listener', id, this.widgetCardId);

        if (id == this.widgetCardId && this.widget && this.widgetHTMLElement) {
          this.option = this.widgetData.options;

          this.widget.setOption(this.option);
        }
      });
  }
  ngOnDestroy(): void {
    this.widgetResizeListener?.unsubscribe();
    this.widgetDataListener?.unsubscribe();
  }

  ngAfterViewInit(): void {
    this.widgetHTMLElement = document.getElementById(
      'widget' + this.widgetCardId,
    ) as HTMLElement;

    //!THIS TIMEOUT SHOULD BE NOT THERE, FIND A WAY TO ELIMINATE THIS
    setTimeout(() => {
      if (this.widgetTypeId !== '00000003' && this.widgetTypeId !== '') {
        this.widget = echarts.init(this.widgetHTMLElement);
        this.option = this.widgetData.options;

        if (this.option) this.widget.setOption(this.option);
        else {
          console.log('This is getWidget data with value null');
        }
      }
    }, 1000);
  }
}
