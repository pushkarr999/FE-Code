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
  implements OnInit, OnDestroy, AfterViewInit
{
  @Input() option: EChartsOption = {};
  @Input() resourceId: string = '';
  widgetHTMLElement!: HTMLElement;
  widget!: echarts.ECharts;
  @Input() widgetCardId: string = '';
  @Input() widgetData!: any;

  isError: boolean = false;
  widgetInformation!: any;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  widgetTypeId: string = '';
  ctaListener!: Subscription;
  widgetResizeListener!: Subscription;
  widgetDataListener!: Subscription;

  isLoading!: boolean;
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
    private snackBar: MatSnackBar
  ) {}
  ngOnInit(): void {
    console.log('This is the matchWIDGTE ', this.widgetData);
    console.log(
      '$widgetBuilder Init This is the matchWIDGTE ',
      this.widgetData,
      this.widgetCardId,
      this.option,
      this.commonService.getWidgetData()
    );

    this.widgetInformation =
      this.commonService.getWidgetData()[this.widgetCardId];
    if (this.widgetInformation) {
      this.widgetTypeId = this.widgetInformation['widgettypes_id'];
    }
    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        console.log('CTA DATA ', ctaData);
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
    this.ctaListener?.unsubscribe();
    this.widgetDataListener?.unsubscribe();
  }

  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        console.log('FUNCTION: ', functionName);
        switch (functionName) {
          case 'changeTimeRange':
            this.fetchData(element);
            break;
        }
      }
    }
  }

  ngAfterViewInit(): void {
    this.widgetHTMLElement = document.getElementById(
      'widget' + this.widgetCardId
    ) as HTMLElement;

    //!THIS TIMEOUT SHOULD BE NOT THERE, FIND A WAY TO ELIMINATE THIS
    setTimeout(() => {
      if (this.widgetTypeId !== '00000003' && this.widgetTypeId !== '') {
        try {
          this.widget = echarts.init(this.widgetHTMLElement);
          this.option = this.widgetData.options;
          console.log('$widget options ', this.widgetCardId, this.option);

          this.option = this.unstringifyFormatter(this.option);
          console.log('$widget options ', this.widgetCardId, this.option);

          if (this.option) {
            const series = this.option.series;
            if (Array.isArray(series)) {
              if (
                series.every(
                  (seriesItem) =>
                    seriesItem.data &&
                    Array.isArray(seriesItem.data) &&
                    seriesItem.data.length > 0
                )
              ) {
                this.widget.setOption(this.option);
              } else {
                throw new Error(
                  'Widget options undefined or one or more series data is empty'
                );
              }
            } else if (
              typeof series === 'object' &&
              series.data &&
              Array.isArray(series.data) &&
              series.data.length > 0
            ) {
              this.widget.setOption(this.option);
            } else {
              throw new Error(
                'Widget options undefined or series data is empty'
              );
            }
          } else {
            throw new Error('Widget options undefined');
          }
        } catch (error) {
          console.log('ERROR:', error);
          this.isError = true;
        }
      }
    }, 1000);
  }

  unstringifyFormatter(obj: any): any {
    // Iterate through the object keys
    for (let key in obj) {
      if (obj.hasOwnProperty(key)) {
        // Check if the current key is 'formatter' and it's a string
        if (key === 'formatter' && typeof obj[key] === 'string') {
          try {
            // Unstringify the formatter function using eval
            obj[key] = eval(`(${obj[key]})`);
          } catch (error) {
            console.error('Error unstringifying formatter:', error);
          }
        }

        // If the value is an object, call the function recursively
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          console.log('$data ', obj[key]);
          this.unstringifyFormatter(obj[key]);
        }
      }
    }
    return obj;
  }

  fetchData(ctaElement: FieldInterface) {
    if (ctaElement['resourceId'] != this.resourceId) {
      return;
    }
    this.isLoading = true;
    const userCredentials = this.commonService.getUserCredentials();
    this.widgetInformation.timeRange = ctaElement.fValue;
    const matchingWidget: any = this.widgetInformation;
    const readData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      resourceId: matchingWidget?._id,
      fields: {},
    };

    readData.fields[this.widgetData.key] = 1;

    let parameter = `[${matchingWidget?.parameters
      ?.map((item: any) => `'${item}'`)
      .join(',')}]`;
    let resourceId = `[${matchingWidget?.resourceId
      .map((item: any) => `'${item}'`)
      .join(',')}]`;
    //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
    readData.fields[
      'query'
    ] = `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}'`;

    if (!isNotPresent(matchingWidget?.interval)) {
      readData.fields[
        'query'
      ] += ` and interval eq '${matchingWidget?.interval}'`;
    }
    console.log('Second Read Mock Payload', readData, matchingWidget);
    let options = matchingWidget.options;
    console.log('$$ output of second read', options);
    this.widget?.dispose();
    this.isError = false;
    this._backendService.readWidget(readData).subscribe(
      (read) => {
        if (isNotPresent(options.series)) {
          options = { ...options, series: { data: {} } };
        }
        // options.series.data = read.body.result.data[this.widgetData.key];
        options = read.body.result.data[this.widgetData.key];

        console.log('$$ output of second read', read, options);
        // insertOptionsAndDataIntoWidget(
        //   widgetCardViewMap.view.body,
        //   field.key,
        //   options
        // );
        try {
          this.widget = echarts.init(this.widgetHTMLElement);
          // this.option = this.widgetData.options;
          this.option = this.unstringifyFormatter(options);
          console.log('1727444159 ', this.option);

          if (this.option) {
            const series = this.option.series;
            if (Array.isArray(series)) {
              if (
                series.every(
                  (seriesItem) =>
                    seriesItem.data &&
                    Array.isArray(seriesItem.data) &&
                    seriesItem.data.length > 0
                )
              ) {
                this.widget.setOption(this.option);
              } else {
                throw new Error(
                  'Widget options undefined or one or more series data is empty'
                );
              }
            } else if (
              typeof series === 'object' &&
              series.data &&
              Array.isArray(series.data) &&
              series.data.length > 0
            ) {
              this.widget.setOption(this.option);
            } else {
              this.isError = true;
              throw new Error(
                'Widget options undefined or series data is empty'
              );
            }
          } else {
            throw new Error('Widget options undefined');
            this.isError = true;
          }
        } catch (error) {
          console.log('ERROR:', error);
          this.isError = true;
        }

        this.widget.setOption(options, true);
        // this.widget.resize();
        console.log('widgetCardView ', options, this.widget);
        this.isLoading = false;
        this.isError = false;
        this.showToaster({ isSuccess: true }, 'Data fetched successfully');
        // console.log('This is output of mock second read', read, options);
      },
      (err) => {
        this.isLoading = false;
        this.isError = true;
        this.showToaster({ isError: true }, 'Something went wrong');
        console.log('$$error while fetching data ', err);
      }
    );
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
