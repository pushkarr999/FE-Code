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

  dataFetched: boolean = false;
  apiSuccessCount: number = 0;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  ctaListener!: Subscription;
  widgetResizeListener!: Subscription;
  widgetDataListener!: Subscription;
  widgetDataSubscription!: Subscription;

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
    private snackBar: MatSnackBar,
  ) {}
  ngOnChanges(changes: SimpleChanges): void {
    console.log('Change triggered in widget builder ');
    this.loadData();
    // const widgetCardIdFromGV$=this.commonService.getWidgetCardId().subscribe((widgetCardIdFromGV)=>{
    //   console.log("widgetCard id in widget builder", widgetCardIdFromGV)
    //   if(this.widgetCardId && widgetCardIdFromGV&& this.widgetCardId==widgetCardIdFromGV){
    //     console.log("Ids matched in oninit")
    //     setTimeout(() => {this.loadData(widgetCardIdFromGV)
    //     },1000)
    //   }
    // })
  }
  ngOnInit(): void {
    console.log('This is the matchWIDGTE ');

    console.log(
      '$widgetBuilder Init This is the matchWIDGTE ',
      this.widgetData,
      this.widgetCardId,
    );
    console.log('');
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
    this.widgetDataSubscription = this.commonService
      .getWidgetDataSubscription()
      .subscribe((data) => {
        console.log(
          'Widget$Information widgetData subscription',
          data,
          this.widgetData,
        );
        setTimeout(() => {
          // console.log("getWidgetData$log",this.commonService.getWidgetData())
        });
        // this.apiSuccessCount++;
        // if (isNotPresent(this.widgetData)) {
        //   this.isError = true;
        // } else if (this.widgetData && !this.widgetData.options) {
        //   this.isError = true;
        // } else {
        //   console.log(
        //     'widgetData subscription else condition',
        //     this.widgetData,
        //   );
        //   this.isError = false;
        // }
        // this.widgetData=data;
        // this.setOptions();
      });
    console.log(
      'widgetdata subscription value',
      this.widgetDataSubscription,
      this.apiSuccessCount,
    );

    // setTimeout(() => {
    //   console.log(
    //     'are options present',
    //     this.widgetData,
    //     isNotPresent(this.widgetData.options),
    //   );
    //   if (this.apiSuccessCount == 0) {
    //     const optionsExistAndEmpty =
    //       this.widgetData?.options &&
    //       Object.keys(this.widgetData.options).length === 0;

    //     console.log(
    //       'Options object present and empty:',
    //       optionsExistAndEmpty,
    //       this.widgetData,
    //     );
    //     this.isError = true;
    //   } else if (this.widgetData && 'options' in this.widgetData == false) {
    //     console.log('Else if condition of apisuccesscount !=0');
    //     this.isError = true;
    //   } else if (
    //     this.widgetData &&
    //     this.widgetData.options &&
    //     this.widgetData.options.series
    //   ) {
    //     this.isError = false;
    //   } else if (isNotPresent(structuredClone(this.widgetData.options))) {
    //     this.isError = true;
    //   } else {
    //     console.log('Else condition of apisuccesscount !=0', this.widgetData);
    //     // this.isError=false
    //   }
    // }, 1000);
  }
  loadData(): void {
    // this.isLoading = true;
    if (!isNotPresent(this.widgetOptions) && this.widgetTypeId != '00000003') {
      console.log('%widgetCGECJ', this.widgetOptions, this.widgetTypeId);

      try {
        this.option = this.widgetOptions;
        this.option = this.unstringifyFormatter(this.option);
        if (
          typeof this.option.series == 'object' &&
          (this.option?.series as any).data?.length == 0
        ) {
          // this.isLoading=false
          throw new Error('Widget options undefined');
        } else {
          this.widget = echarts.init(this.widgetHTMLElement);

          this.widget.setOption(this.option);
        }
      } catch (error) {
        console.log('EROR:', error, this.widgetOptions);
        this.isError = true;
        // this.isLoading=false

        // this.isLoading=false
        // this.isError = true;
      }
    } else if (!isNotPresent(this.widgetOptions)) {
      console.log('$cardOptions ', this.widgetOptions);
    }
    // else{
    //   this.isError=true
    // }

    return;
    if (this.widgetTypeId !== '00000003' && this.widgetTypeId !== '') {
      try {
        this.widget = echarts.init(this.widgetHTMLElement);
        if ('options' in structuredClone(this.widgetData) == false) {
          throw new Error('No widget options');
        }
        this.option = this.widgetData.options;
        console.log(
          '$widgetOptions ',
          this.widgetCardId,
          // widgetCardIdFromGV,
          this.option,
          !Array.isArray(this.option.series),
        );
        // this.isLoading=false
        this.option = this.unstringifyFormatter(this.option);

        // series object and series.data .lenght ==0 then throw error
        // else setOption
        // console.log("");

        if (
          typeof this.option.series == 'object' &&
          (this.option?.series as any).data?.length == 0
        ) {
          // this.isLoading=false
          throw new Error('Widget options undefined');
        } else if ('options' in this.widgetData == false) {
          throw new Error('No widget options');
        } else {
          this.widget.setOption(this.option);
          // this.isLoading=false
          console.log(
            this.widgetData,
            'Widget options set ',
            this.option,
            this.widget,
            this.widget.setOption(this.option),
          );
        }
        // if (
        //   this.option &&
        //   this.option?.series
        // ){
        //   this.widget.setOption(this.option);
        // }else if((this.option?.series as any).data.length>0 ){
        //   this.widget.setOption(this.option);
        // }
        // else {
        //   throw new Error('Widget options undefined');
        // }
      } catch (error) {
        console.log('EROR:', error);
        this.isError = true;
        // this.isLoading=false
        console.log('Error: ', error);

        console.log('EROR:', error);
        // this.isLoading=false
        // this.isError = true;
      }
      this.isLoading = false;
    } else {
      this.isLoading = false;
    }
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
      'widget' + this.widgetCardId,
    ) as HTMLElement;
    console.log(
      'WidgetCard id in widget builder',
      this.widgetCardId,
      structuredClone(this.widgetOptions),
    );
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
            obj[key] = eval(`(${obj[key]})`);
          } catch (error) {
            console.error('Error unstringifying formatter:', error);
          }
        }

        // If the value is an object, call the function recursively
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          // console.log('$data ',obj[key]);
          this.unstringifyFormatter(obj[key]);
        }
      }
    }
    return obj;
  }

  fetchData(ctaElement: FieldInterface) {
    console.log(
      'ctaElement',
      ctaElement,
      'resource',
      this.resourceId,
      'widgetInformation',
      this.widgetInformation,
    );
    if (ctaElement['resourceId'] != this.resourceId) {
      return;
    }
    this.isLoading = true;
    const userCredentials = this.commonService.getUserCredentials();
    if (this.widgetInformation) {
      this.widgetInformation.timeRange = ctaElement.fValue;
    }
    const matchingWidget: any = this.widgetInformation;
    const readData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      resourceId: matchingWidget?._id,
      fields: {},
    };

    readData.fields[this.widgetData.key] = 1;
    const currentDate = new Date();
    const timeZoneOffset = currentDate.getTimezoneOffset();
    let parameter = `[${matchingWidget?.parameters
      ?.map((item: any) => `'${item}'`)
      .join(',')}]`;
    let resourceId = '';
    if (matchingWidget?.resourceId) {
      resourceId = `[${matchingWidget?.resourceId
        .map((item: any) => `'${item}'`)
        .join(',')}]`;
    }

    //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
    readData.fields['query'] =
      `parameters in ${parameter} and timeRange eq ${matchingWidget?.timeRange} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' and mathOperation eq '${matchingWidget?.mathOperation}' and timeZone eq ${timeZoneOffset}`;
    console.log('Second Read Mock Payload', readData, matchingWidget);
    let options = matchingWidget?.options;
    console.log('$$ output of second read', options);
    this.widget?.dispose();
    this.isError = false;
    this._backendService.readWidget(readData).subscribe(
      (read) => {
        if (isNotPresent(options?.series)) {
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
          this.widgetOptions=this.option

          if (
            typeof this.option?.series == 'object' &&
            (this.option?.series as any).data?.length == 0
          ) {
            console.log('Series is object and data is empty');
            throw new Error('Widget options undefined');
          } else {
          this.dataFetched=true

            this.widget.setOption(this.option);
            this.isError = false;
          }
        } catch (error) {
          console.log('EROR:', error);
          this.isError = true;
        }

        // this.widget.setOption(options, true);
        // this.widget.resize();
        console.log('widgetCardView ', options, this.widget);
        this.isLoading = false;
        // this.isError = false;
        this.showToaster({ isSuccess: true }, 'Data fetched successfully');
        // console.log('This is output of mock second read', read, options);
      },
      (err) => {
        this.isLoading = false;
        this.isError = true;
        this.showToaster({ isError: true }, 'Something went wrong');
        console.log('$$error while fetching data ', err);
      },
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
