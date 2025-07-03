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
import { EChartsOption, XAXisComponentOption } from 'echarts';
import * as echarts from 'echarts';
import { elementAt, Subscription } from 'rxjs';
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
  @Input() option: EChartsOption = {};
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
  getMagicToggleSubscription!: Subscription;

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
    console.log('This might be causing the load data to be called ');
    if (changes['isLoading']) {
      console.log('changesloader', this.widget);
      // if (this.widget) this.widget.resize();
    }
    setTimeout(() => {
      this.loadData();
      // this.isLoading = false;
    }, 1000);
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

    this.widgetResizeListener = this.commonService
      .getWidgetResized()
      .subscribe((id: string) => {
        if (id == this.widgetCardId) {
          console.log(
            '$widgetBuilder resized ',
            id,
            this.widgetInformation,
            this.widget,
          );
          // have to put widget id ( field Id of widget in chart field)
          setTimeout(() => {
            if (this.widget) this.widget.resize();
          }, 500);
        }
      });
    if (this.widgetData) {
      this.option = this.widgetData.options || this.widgetOptions;
    }

    this.getMagicToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('THESE ARE THE PARAMS', element);

        // if (id == this.widgetCardId) {
        // have to put widget id ( field Id of widget in chart field)
        setTimeout(() => {
          if (this.widget) {
            // this.widget.resize();
            // this.widget = echarts.init(this.widgetHTMLElement);

            console.log('resizingwidget', this.widget);
          }
        }, 8000);
        // }

        // this.magicMode = element['magicMode'] as boolean;
        // setTimeout(() => {
        //   // this.setHeaderOptions();
        //   // this.setFooterOptions();
        // }, 500);
      });
  }

  loadData(): void {
    // console.log(
    //   // 'Widget options in loadData ',
    //   JSON.stringify(this.widgetOptions),
    // );
    if (!isNotPresent(this.widgetOptions)) {
      try {
        const option = this.option;
        function xAxisLabelFormatter(value: number) {
          const date = new Date(Number(value));
          const dateStr = date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: '2-digit',
          }); // e.g., "13 Jun 25"
          const timeStr = date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
          }); // e.g., "10:30 AM"
          if ((option?.xAxis as any).currentDay) {
            return `${timeStr}`;
          }
          // console.log("Window innerWidth axis label formatter ", window.innerWidth)
          if (window.innerWidth < 800) {
            return `${dateStr}\n${timeStr}`;
          } else {
            return `${dateStr}, ${timeStr}`;
          }
        }
        this.option = this.widgetOptions;
        this.option = this.unstringifyFormatter(this.option);
        console.log('E chart option is here ', this.option);
        if (
          typeof this.option.series == 'object' &&
          (this.option?.series as any).data?.length == 0
        ) {
          console.log(
            'This is setting the isError value to true',
            this.isError,
          );
          this.isError = true;
          // throw new Error('Widget options undefined');
        } else {
          // Dispose old chart if it exists
          this.widget?.dispose();
          this.widgetHTMLElement = document.getElementById(
            'widget' +
              (this.isMagicModal ? 'fullScreen' : '') +
              this.widgetCardId,
          ) as HTMLElement;
          // Remove internal legend from chart
          // this.option.legend = { show: false };

          console.log(
            'trying to fix widgets',
            this.widget,
            this.option,
            this.widgetOptions,
            this.widgetData.options,
          );
          // Init and render the chart
          this.widget = echarts.init(this.widgetHTMLElement);
          this.option = { ...this.option, animation: false };
          if (
            this.option.xAxis &&
            (this.option.xAxis as any).axisLabel.isFormatter
          ) {
            (this.option.xAxis as any).axisLabel.formatter =
              xAxisLabelFormatter;
          }
          console.log('E charts options ', this.option);
          this.widget.setOption(this.option);

          this.isError = false;

          // Render the custom legend
          // this.renderCustomLegend();
        }
      } catch (error) {
        console.log(
          'This is setting the isError value to true in catch',
          error,
          this.isError,
          this.widgetOptions,
        );

        this.isError = true;
        // console.error('Error in widget builder:', error);
      }
    } else {
      console.log('This is setting the isError value to true', this.isError);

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
    const legendContainer = document.getElementById(
      `legend-${this.widgetCardId}`,
    );
    if (!legendContainer || !this.widget) return;

    legendContainer.innerHTML = ''; // Clear any existing content

    const seriesArray = this.option.series as any[];
    if (!Array.isArray(seriesArray)) return;

    seriesArray.forEach((seriesItem) => {
      const legendItem = document.createElement('div');
      legendItem.innerText = seriesItem.name
        ? seriesItem.name
        : seriesItem.data[0].name
          ? seriesItem.data[0].name
          : '';
      legendItem.className = 'custom-legend-item';
      legendItem.style.cursor = 'pointer';
      legendItem.style.margin = '4px';
      legendItem.style.display = 'inline-block';
      legendItem.style.padding = '4px 8px';
      // legendItem.style.border = '1px solid #ccc';
      legendItem.style.fontSize = '14px';
      legendItem.style.fontFamily = 'Poppins';
      legendItem.style.borderRadius = '4px';
      legendItem.style.background = '#fff';

      let visible = true;

      legendItem.onclick = () => {
        visible = !visible;
        this.widget!.dispatchAction({
          type: 'legendToggleSelect',
          name: seriesItem.name,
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
    console.log('loadadad');
    this.widgetHTMLElement = document.getElementById(
      'widget' + (this.isMagicModal ? 'fullScreen' : '') + this.widgetCardId,
    ) as HTMLElement;

    setTimeout(() => {
      // this.loadData();
    }, 1000);

    //!THIS TIMEOUT SHOULD BE NOT THERE, FIND A WAY TO ELIMINATE THIS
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
            console.log('error ', obj[key]);
            console.warn('Error unstringifying formatter:', error);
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
