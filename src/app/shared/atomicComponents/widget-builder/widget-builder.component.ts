import {
  AfterViewInit,
  Component,
  HostListener,
  Input,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChange,
  SimpleChanges,
} from '@angular/core';
import { EChartsOption } from 'echarts';
import * as echarts from 'echarts';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { RESIZE_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';
import {
  insertOptionsAndDataIntoWidget,
  isNotPresent,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-widget-builder',
  templateUrl: './widget-builder.component.html',
  styleUrls: ['./widget-builder.component.scss'],
})
export class WidgetBuilderComponent
  implements OnInit, OnDestroy, OnChanges, AfterViewInit
{
  @Input() option: any = {};
  @Input() resourceId: string = '';
  widgetHTMLElement!: HTMLElement;
  widget!: echarts.ECharts;
  @Input() widgetCardId: string = '';
  @Input() widgetData!: any;
  @Input() widgetOptions!: any;
  @Input() widgetTypeId: string = '';
  @Input() widgetInformation!: any;
  @Input() isError: boolean = false;
  @Input() isMagicModal = false;

  dataFetched: boolean = false;
  apiSuccessCount: number = 0;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  ctaListener!: Subscription;
  widgetResizeListener!: Subscription;
  widgetDataListener!: Subscription;
  widgetDataSubscription!: Subscription;

  @Input() isLoading!: boolean;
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
    private snackBar: MatSnackBar,
  ) {}
  ngOnChanges(changes: SimpleChanges): void {
    console.log('This might be causing the load data to be called');
    setTimeout(() => {
      this.loadData();
    }, 500);
  }
  ngOnInit(): void {
    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        if (ctaData.cta) {
          if (ctaData.cta['click']?.type == 0) {
            this.ctaFunctionCaller(ctaData);
          }
        }
      });
    // setTimeout(() => {
    //   this.fetchData();
    // }, 5000);
    this.widgetResizeListener = this.commonService
      .getWidgetResized()
      .subscribe((id: string) => {
        console.log('$widgetBuilder resized ', id);
        if (id == this.widgetCardId) {
          // have to put widget id ( field Id of widget in chart field)
          if (this.widget) this.widget.resize();
        }
      });
    if (this.widgetData) {
      this.option = this.widgetData.options || this.widgetOptions;
    }
    this.widgetDataListener = this.commonService
      .getWidgetDataListener()
      .subscribe((id: string) => {
        console.log('This is getWidget Data Listener', id, this.widgetCardId);

        if (id == this.widgetCardId && this.widget && this.widgetHTMLElement) {
          // this.option = this.widgetData.options;
          // this.widget.setOption(this.option);
        }
      });
    // this.widgetDataSubscription = this.commonService
    //   .getWidgetDataSubscription()
    //   .subscribe((data) => {
    //     console.log(
    //       'Widget$Information widgetData subscription',
    //       data,
    //       this.widgetData,
    //     );

    //   });
  }
  loadData(): void {
    if (!isNotPresent(this.widgetOptions)) {
      try {
        this.option = this.widgetOptions;
        this.option = this.unstringifyFormatter(this.option);
  
        if (
          typeof this.option.series === 'object' &&
          (this.option.series as any).data?.length === 0
        ) {
          this.isError = true;
          throw new Error('Widget options undefined');
        } else {
          // Dispose old chart if it exists
          this.widget?.dispose();
  
          // Remove internal legend from chart
          // this.option.legend = { show: false };
  
          // Init and render the chart
          this.widget = echarts.init(this.widgetHTMLElement);
          this.option = { ...this.option, animation: false };
          // let parsedOption :any = this.autoScaleOptionSizes(this.option, this.widget)
          
//           this.option = {
//     "title": {
//         "left": "left"
//     },
//     "xAxis": {
//         "name": "Time",
//         "axisLabel": {
//             "interval": "auto",
//             "hideOverlap": true
//         },
//         "nameLocation": "middle",
//         "nameGap": 30,
//         "type": "time"
//     },
//     "yAxis": {
//         "name": "3D Traser Parameters",
//         "nameLocation": "middle",
//         "nameGap": 60,
//         "type": "value",
//         "boundaryGap": [
//             "0%",
//             "10%"
//         ]
//     },
//     "grid": {
//         "top": "10%",
//         "right": "8%",
//         "bottom": "20%",
//         "left": "10%"
//     },
//     "series": [
//         {
//             "name": "Water Temperature  of 3D_TRASAR",
//             "type": "line",
//             "symbol": "none",
//             "data": [
//                 [
//                     "2025-04-21T18:45:00Z",
//                     "81.82"
//                 ],
//                 [
//                     "2025-04-21T19:00:00Z",
//                     "81.68"
//                 ],
//                 [
//                     "2025-04-21T19:15:00Z",
//                     "81.55"
//                 ],
//                 [
//                     "2025-04-21T19:30:00Z",
//                     "81.39"
//                 ],
//                 [
//                     "2025-04-21T19:45:00Z",
//                     "81.25"
//                 ],
//                 [
//                     "2025-04-21T20:00:00Z",
//                     "81.14"
//                 ],
//                 [
//                     "2025-04-21T20:15:00Z",
//                     "81.04"
//                 ],
//                 [
//                     "2025-04-21T20:30:00Z",
//                     "80.94"
//                 ],
//                 [
//                     "2025-04-21T20:45:00Z",
//                     "80.86"
//                 ],
//                 [
//                     "2025-04-21T21:00:00Z",
//                     "80.83"
//                 ],
//                 [
//                     "2025-04-21T21:15:00Z",
//                     "80.81"
//                 ],
//                 [
//                     "2025-04-21T21:30:00Z",
//                     "80.78"
//                 ],
//                 [
//                     "2025-04-21T21:45:00Z",
//                     "80.70"
//                 ],
//                 [
//                     "2025-04-21T22:00:00Z",
//                     "80.58"
//                 ],
//                 [
//                     "2025-04-21T22:15:00Z",
//                     "80.40"
//                 ],
//                 [
//                     "2025-04-21T22:30:00Z",
//                     "80.27"
//                 ],
//                 [
//                     "2025-04-21T22:45:00Z",
//                     "80.17"
//                 ],
//                 [
//                     "2025-04-21T23:00:00Z",
//                     "80.06"
//                 ],
//                 [
//                     "2025-04-21T23:15:00Z",
//                     "79.93"
//                 ],
//                 [
//                     "2025-04-21T23:30:00Z",
//                     "79.75"
//                 ],
//                 [
//                     "2025-04-21T23:45:00Z",
//                     "79.64"
//                 ],
//                 [
//                     "2025-04-22T00:00:00Z",
//                     "79.57"
//                 ],
//                 [
//                     "2025-04-22T00:15:00Z",
//                     "79.51"
//                 ],
//                 [
//                     "2025-04-22T00:30:00Z",
//                     "79.43"
//                 ],
//                 [
//                     "2025-04-22T00:45:00Z",
//                     "79.36"
//                 ],
//                 [
//                     "2025-04-22T01:00:00Z",
//                     "79.30"
//                 ],
//                 [
//                     "2025-04-22T01:15:00Z",
//                     "79.30"
//                 ],
//                 [
//                     "2025-04-22T01:30:00Z",
//                     "79.35"
//                 ],
//                 [
//                     "2025-04-22T01:45:00Z",
//                     "79.47"
//                 ],
//                 [
//                     "2025-04-22T02:00:00Z",
//                     "79.75"
//                 ],
//                 [
//                     "2025-04-22T02:15:00Z",
//                     "80.25"
//                 ],
//                 [
//                     "2025-04-22T02:30:00Z",
//                     "80.69"
//                 ],
//                 [
//                     "2025-04-22T02:45:00Z",
//                     "81.47"
//                 ],
//                 [
//                     "2025-04-22T03:00:00Z",
//                     "82.21"
//                 ],
//                 [
//                     "2025-04-22T03:15:00Z",
//                     "83.00"
//                 ],
//                 [
//                     "2025-04-22T03:30:00Z",
//                     "84.04"
//                 ],
//                 [
//                     "2025-04-22T03:45:00Z",
//                     "85.12"
//                 ],
//                 [
//                     "2025-04-22T04:00:00Z",
//                     "86.14"
//                 ],
//                 [
//                     "2025-04-22T04:15:00Z",
//                     "87.36"
//                 ],
//                 [
//                     "2025-04-22T04:30:00Z",
//                     "88.23"
//                 ],
//                 [
//                     "2025-04-22T04:45:00Z",
//                     "89.49"
//                 ],
//                 [
//                     "2025-04-22T05:00:00Z",
//                     "91.41"
//                 ],
//                 [
//                     "2025-04-22T05:15:00Z",
//                     "92.92"
//                 ],
//                 [
//                     "2025-04-22T05:30:00Z",
//                     "94.08"
//                 ],
//                 [
//                     "2025-04-22T05:45:00Z",
//                     "94.15"
//                 ]
//             ]
//         },
//         {
//             "name": "ORP of 3D_TRASAR",
//             "type": "line",
//             "symbol": "none",
//             "data": [
//                 [
//                     "2025-04-21T18:45:00Z",
//                     "130.72"
//                 ],
//                 [
//                     "2025-04-21T19:00:00Z",
//                     "130.13"
//                 ],
//                 [
//                     "2025-04-21T19:15:00Z",
//                     "129.65"
//                 ],
//                 [
//                     "2025-04-21T19:30:00Z",
//                     "129.21"
//                 ],
//                 [
//                     "2025-04-21T19:45:00Z",
//                     "128.83"
//                 ],
//                 [
//                     "2025-04-21T20:00:00Z",
//                     "128.58"
//                 ],
//                 [
//                     "2025-04-21T20:15:00Z",
//                     "128.01"
//                 ],
//                 [
//                     "2025-04-21T20:30:00Z",
//                     "127.41"
//                 ],
//                 [
//                     "2025-04-21T20:45:00Z",
//                     "126.82"
//                 ],
//                 [
//                     "2025-04-21T21:00:00Z",
//                     "126.17"
//                 ],
//                 [
//                     "2025-04-21T21:15:00Z",
//                     "125.56"
//                 ],
//                 [
//                     "2025-04-21T21:30:00Z",
//                     "124.96"
//                 ],
//                 [
//                     "2025-04-21T21:45:00Z",
//                     "124.44"
//                 ],
//                 [
//                     "2025-04-21T22:00:00Z",
//                     "124.02"
//                 ],
//                 [
//                     "2025-04-21T22:15:00Z",
//                     "123.60"
//                 ],
//                 [
//                     "2025-04-21T22:30:00Z",
//                     "123.03"
//                 ],
//                 [
//                     "2025-04-21T22:45:00Z",
//                     "122.28"
//                 ],
//                 [
//                     "2025-04-21T23:00:00Z",
//                     "121.54"
//                 ],
//                 [
//                     "2025-04-21T23:15:00Z",
//                     "120.51"
//                 ],
//                 [
//                     "2025-04-21T23:30:00Z",
//                     "119.44"
//                 ],
//                 [
//                     "2025-04-21T23:45:00Z",
//                     "118.25"
//                 ],
//                 [
//                     "2025-04-22T00:00:00Z",
//                     "116.91"
//                 ],
//                 [
//                     "2025-04-22T00:15:00Z",
//                     "115.38"
//                 ],
//                 [
//                     "2025-04-22T00:30:00Z",
//                     "113.61"
//                 ],
//                 [
//                     "2025-04-22T00:45:00Z",
//                     "111.82"
//                 ],
//                 [
//                     "2025-04-22T01:00:00Z",
//                     "109.86"
//                 ],
//                 [
//                     "2025-04-22T01:15:00Z",
//                     "107.78"
//                 ],
//                 [
//                     "2025-04-22T01:30:00Z",
//                     "105.64"
//                 ],
//                 [
//                     "2025-04-22T01:45:00Z",
//                     "103.66"
//                 ],
//                 [
//                     "2025-04-22T02:00:00Z",
//                     "101.58"
//                 ],
//                 [
//                     "2025-04-22T02:15:00Z",
//                     "99.31"
//                 ],
//                 [
//                     "2025-04-22T02:30:00Z",
//                     "97.02"
//                 ],
//                 [
//                     "2025-04-22T02:45:00Z",
//                     "98.47"
//                 ],
//                 [
//                     "2025-04-22T03:00:00Z",
//                     "100.44"
//                 ],
//                 [
//                     "2025-04-22T03:15:00Z",
//                     "102.12"
//                 ],
//                 [
//                     "2025-04-22T03:30:00Z",
//                     "103.34"
//                 ],
//                 [
//                     "2025-04-22T03:45:00Z",
//                     "104.04"
//                 ],
//                 [
//                     "2025-04-22T04:00:00Z",
//                     "104.17"
//                 ],
//                 [
//                     "2025-04-22T04:15:00Z",
//                     "104.39"
//                 ],
//                 [
//                     "2025-04-22T04:30:00Z",
//                     "105.34"
//                 ],
//                 [
//                     "2025-04-22T04:45:00Z",
//                     "106.96"
//                 ],
//                 [
//                     "2025-04-22T05:00:00Z",
//                     "109.40"
//                 ],
//                 [
//                     "2025-04-22T05:15:00Z",
//                     "111.53"
//                 ],
//                 [
//                     "2025-04-22T05:30:00Z",
//                     "113.31"
//                 ],
//                 [
//                     "2025-04-22T05:45:00Z",
//                     "113.53"
//                 ]
//             ]
//         },
//         {
//             "name": "Tagged Polymer of 3D_TRASAR",
//             "type": "line",
//             "symbol": "none",
//             "data": [
//                 [
//                     "2025-04-21T18:45:00Z",
//                     "360.26"
//                 ],
//                 [
//                     "2025-04-21T19:00:00Z",
//                     "359.43"
//                 ],
//                 [
//                     "2025-04-21T19:15:00Z",
//                     "357.12"
//                 ],
//                 [
//                     "2025-04-21T19:30:00Z",
//                     "356.02"
//                 ],
//                 [
//                     "2025-04-21T19:45:00Z",
//                     "354.70"
//                 ],
//                 [
//                     "2025-04-21T20:00:00Z",
//                     "355.81"
//                 ],
//                 [
//                     "2025-04-21T20:15:00Z",
//                     "355.69"
//                 ],
//                 [
//                     "2025-04-21T20:30:00Z",
//                     "358.04"
//                 ],
//                 [
//                     "2025-04-21T20:45:00Z",
//                     "356.36"
//                 ],
//                 [
//                     "2025-04-21T21:00:00Z",
//                     "355.92"
//                 ],
//                 [
//                     "2025-04-21T21:15:00Z",
//                     "355.32"
//                 ],
//                 [
//                     "2025-04-21T21:30:00Z",
//                     "355.98"
//                 ],
//                 [
//                     "2025-04-21T21:45:00Z",
//                     "355.74"
//                 ],
//                 [
//                     "2025-04-21T22:00:00Z",
//                     "355.92"
//                 ],
//                 [
//                     "2025-04-21T22:15:00Z",
//                     "355.97"
//                 ],
//                 [
//                     "2025-04-21T22:30:00Z",
//                     "356.70"
//                 ],
//                 [
//                     "2025-04-21T22:45:00Z",
//                     "356.58"
//                 ],
//                 [
//                     "2025-04-21T23:00:00Z",
//                     "357.18"
//                 ],
//                 [
//                     "2025-04-21T23:15:00Z",
//                     "358.38"
//                 ],
//                 [
//                     "2025-04-21T23:30:00Z",
//                     "358.47"
//                 ],
//                 [
//                     "2025-04-21T23:45:00Z",
//                     "652.30"
//                 ],
//                 [
//                     "2025-04-22T00:00:00Z",
//                     "652.76"
//                 ],
//                 [
//                     "2025-04-22T00:15:00Z",
//                     "652.23"
//                 ],
//                 [
//                     "2025-04-22T00:30:00Z",
//                     "653.17"
//                 ],
//                 [
//                     "2025-04-22T00:45:00Z",
//                     "653.57"
//                 ],
//                 [
//                     "2025-04-22T01:00:00Z",
//                     "653.52"
//                 ],
//                 [
//                     "2025-04-22T01:15:00Z",
//                     "653.53"
//                 ],
//                 [
//                     "2025-04-22T01:30:00Z",
//                     "653.32"
//                 ],
//                 [
//                     "2025-04-22T01:45:00Z",
//                     "653.03"
//                 ],
//                 [
//                     "2025-04-22T02:00:00Z",
//                     "653.13"
//                 ],
//                 [
//                     "2025-04-22T02:15:00Z",
//                     "653.35"
//                 ],
//                 [
//                     "2025-04-22T02:30:00Z",
//                     "358.66"
//                 ],
//                 [
//                     "2025-04-22T02:45:00Z",
//                     "358.12"
//                 ],
//                 [
//                     "2025-04-22T03:00:00Z",
//                     "358.48"
//                 ],
//                 [
//                     "2025-04-22T03:15:00Z",
//                     "359.59"
//                 ],
//                 [
//                     "2025-04-22T03:30:00Z",
//                     "360.80"
//                 ],
//                 [
//                     "2025-04-22T03:45:00Z",
//                     "362.14"
//                 ],
//                 [
//                     "2025-04-22T04:00:00Z",
//                     "363.59"
//                 ],
//                 [
//                     "2025-04-22T04:15:00Z",
//                     "364.61"
//                 ],
//                 [
//                     "2025-04-22T04:30:00Z",
//                     "363.75"
//                 ],
//                 [
//                     "2025-04-22T04:45:00Z",
//                     "363.33"
//                 ],
//                 [
//                     "2025-04-22T05:00:00Z",
//                     "361.15"
//                 ],
//                 [
//                     "2025-04-22T05:15:00Z",
//                     "362.30"
//                 ],
//                 [
//                     "2025-04-22T05:30:00Z",
//                     "362.64"
//                 ],
//                 [
//                     "2025-04-22T05:45:00Z",
//                     "363.48"
//                 ]
//             ]
//         }
//     ],
//     "color": [
//         "#AB47BC",
//         "#0288D1",
//         "#26C6DA",
//         "#FBC02D",
//         "#D68F2B",
//         "#E53935"
//     ],
//     "legend": {
//         "orient": "horizontal",
//         "x": "left",
//         "y": "bottom",
//         "padding": [
//             0,
//             0,
//             20,
//             0
//         ]
//     },
//     "tooltip": {
//         "trigger": "axis",
//         "show": "show"
//     }
// } 

          // parsedOption['grid']['bottom'] = '30%'
          this.widget.setOption(this.option);
  
          this.isError = false;
  
          // Render the custom legend
          // this.renderCustomLegend();
        }
      } catch (error) {
        this.isError = true;
        console.error('Error in widget builder:', error);
      }
    } else {
      this.isError = true;
    }
  }
  
  
  // autoScaleOptionSizes(option: EChartsOption, chartInstance: any, designBase: number = 800): EChartsOption {
  //   const width = chartInstance.getWidth();
  //   const height = chartInstance.getHeight();
  
  //   // Function to scale pixel values to fit the chart's container size.
  //   function scaleValue(val: number, base: number = height): number {
  //     if (typeof val === 'number') {
  //       return (val * base) / designBase;
  //     }
  //     return val;
  //   }
  
  //   const keysToScale: string[] = [
  //     'fontSize' ,'distance', 'length', 'width', 'height', 'lineHeight', 'borderWidth', 'offsetCenter', 'radius', 'padding'
  //   ];
  
  //   // Recursively walk through the object to scale size-related properties.
  //   function walk(obj: any): any {
  //     if (Array.isArray(obj)) {
  //       return obj.map(walk);
  //     } else if (typeof obj === 'object' && obj !== null) {
  //       const newObj: any = {};
  //       for (const key in obj) {
  //         const value = obj[key];
  
  //         // Check if the key is in the list of size-related properties
  //         if (keysToScale.includes(key)) {
  
  //           // Handle `offsetCenter` as it's an array with two elements
  //           if (Array.isArray(value) && key === 'offsetCenter') {
  //             newObj[key] = [
  //               typeof value[0] === 'number' ? scaleValue(value[0], width) : value[0],
  //               typeof value[1] === 'number' ? scaleValue(value[1], height) : value[1]
  //             ];
  //           }
  //           // Handle `padding` as an array of 4 values
  //           else if (key === 'padding' && Array.isArray(value)) {
  //             newObj[key] = [
  //               typeof value[0] === 'number' ? scaleValue(value[0], height) : value[0], // top
  //               typeof value[1] === 'number' ? scaleValue(value[1], width) : value[1],  // right
  //               typeof value[2] === 'number' ? scaleValue(value[2], height) : value[2], // bottom
  //               typeof value[3] === 'number' ? scaleValue(value[3], width) : value[3]  // left
  //             ];
  //           } 
  //           // Handle `radius` as a string (do not scale percentages)
  //           else if (key === 'radius' && typeof value === 'string' && value.includes('%')) {
  //             newObj[key] = value;
  //           } 
  //           else {
  //             newObj[key] = scaleValue(value);
  //           }
  //         } else {
  //           newObj[key] = walk(value);
  //         }
  //       }
  //       return newObj;
  //     }
  //     return obj;
  //   }
  
  //   return walk(option);
  // }

  renderCustomLegend(): void {
    const legendContainer = document.getElementById(`legend-${this.widgetCardId}`);
    if (!legendContainer || !this.widget) return;
  
    legendContainer.innerHTML = ''; // Clear any existing content
  
    const seriesArray = this.option.series as any[];
    if (!Array.isArray(seriesArray)) return;
  
    seriesArray.forEach((seriesItem) => {
      const legendItem = document.createElement('div');
      legendItem.innerText = seriesItem.name?seriesItem.name:seriesItem.data[0].name?seriesItem.data[0].name:'';
      legendItem.className = 'custom-legend-item';
      legendItem.style.cursor = 'pointer';
      legendItem.style.margin = '4px';
      legendItem.style.display = 'inline-block';
      legendItem.style.padding = '4px 8px';
      // legendItem.style.border = '1px solid #ccc';
      legendItem.style.fontSize='14px';
      legendItem.style.fontFamily='Poppins';
      legendItem.style.borderRadius = '4px';
      legendItem.style.background = '#fff';
  
      let visible = true;
  
      legendItem.onclick = () => {
        visible = !visible;
        this.widget!.dispatchAction({
          type: 'legendToggleSelect',
          name: seriesItem.name
        });
  
        legendItem.style.opacity = visible ? '1' : '0.5';
      };
  
      legendContainer.appendChild(legendItem);
    });
  }
  
  ngOnDestroy(): void {
    this.widgetResizeListener?.unsubscribe();
    this.ctaListener?.unsubscribe();
    this.widgetDataListener?.unsubscribe();
    this.widgetDataSubscription?.unsubscribe();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        switch (functionName) {
          case 'changeTimeRange':
            // this.fetchData(element);
            break;
        }
      }
    }
  }

  ngAfterViewInit(): void {
    this.widgetHTMLElement = document.getElementById(
      'widget' + (this.isMagicModal ? 'fullScreen' : '') + this.widgetCardId,
    ) as HTMLElement;

    setTimeout(() => {
      this.loadData();
    }, 500);

    //!THIS TIMEOUT SHOULD BE NOT THERE, FIND A WAY TO ELIMINATE THIS
    // const widgetCardIdFromGV$ = this.commonService
    // .getWidgetCardId()
    // .subscribe((widgetCardIdFromGV) => {
    //   console.log('widgetCard id in widget builder', widgetCardIdFromGV);
    //   if (
    //     this.widgetCardId &&
    //     widgetCardIdFromGV &&
    //     this.widgetCardId == widgetCardIdFromGV
    //   ) {
    //     console.log('Ids matched in afterviewinit');
    //     setTimeout(() => {
    //       // this.loadData();
    //     }, 500);
    //   }
    // });
    // setTimeout(() => {
    //   if (this.widgetTypeId !== '00000003' && this.widgetTypeId !== '') {
    //     try {
    //       this.widget = echarts.init(this.widgetHTMLElement);
    //       this.option = this.widgetData.options;
    //       console.log(
    //         '$widget options ',
    //         this.widgetCardId,
    //         this.option,
    //         !Array.isArray(this.option.series),
    //       );

    //       this.option = this.unstringifyFormatter(this.option);

    //       // series object and series.data .lenght ==0 then throw error
    //       // else setOption
    //       if (
    //         typeof this.option.series == 'object' &&
    //         (this.option?.series as any).data?.length == 0
    //       ) {
    //         throw new Error('Widget options undefined');
    //       } else {
    //         console.log('Widget options set ', this.option);
    //         this.widget.setOption(this.option);
    //       }
    //       // if (
    //       //   this.option &&
    //       //   this.option?.series
    //       // ){
    //       //   this.widget.setOption(this.option);
    //       // }else if((this.option?.series as any).data.length>0 ){
    //       //   this.widget.setOption(this.option);
    //       // }
    //       // else {
    //       //   throw new Error('Widget options undefined');
    //       // }
    //     } catch (error) {
    //       console.log('EROR:', error);
    //       this.isError = true;
    //     }
    //   }
    // }, 1000);
  }

  unstringifyFormatter(obj: any): any {
    // Iterate through the object keys
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        // Check if the current key is 'formatter' and it's a string
        if (key === 'formatter' && typeof obj[key] === 'string') {
          try {
            // Unstringify the formatter function using eval
            console.log('Evaluating function ', obj[key]);
            obj[key] = eval(`(${obj[key]})`);
          } catch (error) {
            console.error('Error unstringifying formatter:', error);
          }
        }

        // If the value is an object, call the function recursively
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          // console.log('$data ',obj[key]);
          try {
            this.unstringifyFormatter(obj[key]);
          } catch (e) {
            console.log('error while unstringifying ', e);
          }
        }
      }
    }
    return obj;
  }

  // fetchData(ctaElement: FieldInterface) {
  //   console.log(
  //     'ctaElement',
  //     ctaElement,
  //     'resource',
  //     this.resourceId,
  //     'widgetInformation',
  //     this.widgetInformation,
  //   );
  //   if (ctaElement['resourceId'] != this.resourceId) {
  //     return;
  //   }
  //   this.isLoading = true;
  //   const userCredentials = this.commonService.getUserCredentials();
  //   if (this.widgetInformation) {
  //     this.widgetInformation.timeRange = ctaElement.fValue;
  //   }
  //   const matchingWidget: any = this.widgetInformation;
  //   const readData: any = {
  //     orgs_id: userCredentials.orgId,
  //     users_id: userCredentials.userId,
  //     roles_id: userCredentials.roleId,
  //     resourceId: matchingWidget?._id,
  //     fields: {},
  //   };

  //   readData.fields[this.widgetData.key] = 1;
  //   const currentDate = new Date();
  //   const timeZoneOffset = currentDate.getTimezoneOffset();
  //   let parameter = `[${matchingWidget?.parameters
  //     ?.map((item: any) => `'${item}'`)
  //     .join(',')}]`;
  //   let resourceId = '';
  //   if (matchingWidget?.resourceId) {
  //     resourceId = `[${matchingWidget?.resourceId
  //       .map((item: any) => `'${item}'`)
  //       .join(',')}]`;
  //   }

  //   //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
  //   readData.fields['query'] =
  //     `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}' and timeZone eq ${timeZoneOffset}`;
  //   console.log('Second Read Mock Payload', readData, matchingWidget);
  //   let options = matchingWidget?.options;
  //   console.log('$$ output of second read', options);
  //   this.widget?.dispose();
  //   this.isError = false;
  //   this._backendService.readWidget(readData).subscribe(
  //     (read) => {
  //       if (isNotPresent(options?.series)) {
  //         options = { ...options, series: { data: {} } };
  //       }
  //       // options.series.data = read.body.result.data[this.widgetData.key];
  //       options = read.body.result.data[this.widgetData.key];

  //       console.log('$$ output of second read', read, options);
  //       // insertOptionsAndDataIntoWidget(
  //       //   widgetCardViewMap.view.body,
  //       //   field.key,
  //       //   options
  //       // );
  //       try {
  //         this.widget = echarts.init(this.widgetHTMLElement);
  //         // this.option = this.widgetData.options;
  //         this.option = this.unstringifyFormatter(options);
  //         console.log('1727444159 ', this.option);
  //         this.widgetOptions=this.option

  //         if (
  //           typeof this.option?.series == 'object' &&
  //           (this.option?.series as any).data?.length == 0
  //         ) {
  //           console.log('Series is object and data is empty');
  //           throw new Error('Widget options undefined');
  //         } else {
  //         this.dataFetched=true

  //           this.widget.setOption(this.option);
  //           this.isError = false;
  //         }
  //       } catch (error) {
  //         console.log('EROR:', error);
  //         this.isError = true;
  //       }

  //       // this.widget.setOption(options, true);
  //       // this.widget.resize();
  //       console.log('widgetCardView ', options, this.widget);
  //       this.isLoading = false;
  //       // this.isError = false;
  //       this.showToaster({ isSuccess: true }, 'Data fetched successfully');
  //       // console.log('This is output of mock second read', read, options);
  //     },
  //     (err) => {
  //       this.isLoading = false;
  //       this.isError = true;
  //       this.showToaster({ isError: true }, 'Something went wrong');
  //       console.log('$$error while fetching data ', err);
  //     },
  //   );
  // }

  showToaster(toasterData: any, title: string) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        title: title,
        ...toasterData,
      },
    });
  }
}
