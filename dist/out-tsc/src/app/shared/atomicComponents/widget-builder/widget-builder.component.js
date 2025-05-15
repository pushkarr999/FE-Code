import { __decorate } from "tslib";
import { Component, HostListener, Input, } from '@angular/core';
import * as echarts from 'echarts';
import { RESIZE_DEBOUNCE_TIME_IN_MS } from 'src/app/utilities/constants/constants';
import { isNotPresent, } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
let WidgetBuilderComponent = class WidgetBuilderComponent {
    onResize(event) {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            // console.log('chartting resize on window resize');
            if (this.widget)
                this.widget.resize();
        }, RESIZE_DEBOUNCE_TIME_IN_MS);
    }
    constructor(_backendService, commonService, snackBar) {
        this._backendService = _backendService;
        this.commonService = commonService;
        this.snackBar = snackBar;
        this.option = {};
        this.resourceId = '';
        this.widgetCardId = '';
        this.widgetTypeId = '';
        this.isError = false;
        this.isMagicModal = false;
        this.dataFetched = false;
        this.apiSuccessCount = 0;
    }
    ngOnChanges(changes) {
        console.log('This might be causing the load data to be called');
        setTimeout(() => {
            this.loadData();
            // this.isLoading = false;
        }, 500);
    }
    ngOnInit() {
        this.ctaListener = this.commonService
            .getCtaListener()
            .subscribe((ctaData) => {
            if (ctaData.cta) {
                if (ctaData.cta['click']?.type == 0) {
                    this.ctaFunctionCaller(ctaData);
                }
            }
        });
        this.widgetResizeListener = this.commonService
            .getWidgetResized()
            .subscribe((id) => {
            console.log('$widgetBuilder resized ', id);
            if (id == this.widgetCardId) {
                // have to put widget id ( field Id of widget in chart field)
                if (this.widget)
                    this.widget.resize();
            }
        });
        if (this.widgetData) {
            this.option = this.widgetData.options || this.widgetOptions;
        }
    }
    loadData() {
        if (!isNotPresent(this.widgetOptions)) {
            try {
                this.option = this.widgetOptions;
                this.option = this.unstringifyFormatter(this.option);
                if (typeof this.option.series == 'object' &&
                    (this.option?.series).data?.length == 0) {
                    this.isError = true;
                    throw new Error('Widget options undefined');
                }
                else {
                    // Dispose old chart if it exists
                    this.widget?.dispose();
                    this.widgetHTMLElement = document.getElementById('widget' +
                        (this.isMagicModal ? 'fullScreen' : '') +
                        this.widgetCardId);
                    // Remove internal legend from chart
                    // this.option.legend = { show: false };
                    // Init and render the chart
                    this.widget = echarts.init(this.widgetHTMLElement);
                    this.option = { ...this.option, animation: false };
                    this.widget.setOption(this.option);
                    this.isError = false;
                    // Render the custom legend
                    // this.renderCustomLegend();
                }
            }
            catch (error) {
                this.isError = true;
                console.error('Error in widget builder:', error);
            }
        }
        else {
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
    renderCustomLegend() {
        const legendContainer = document.getElementById(`legend-${this.widgetCardId}`);
        if (!legendContainer || !this.widget)
            return;
        legendContainer.innerHTML = ''; // Clear any existing content
        const seriesArray = this.option.series;
        if (!Array.isArray(seriesArray))
            return;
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
                this.widget.dispatchAction({
                    type: 'legendToggleSelect',
                    name: seriesItem.name,
                });
                legendItem.style.opacity = visible ? '1' : '0.5';
            };
            legendContainer.appendChild(legendItem);
        });
    }
    ngOnDestroy() {
        this.widgetResizeListener?.unsubscribe();
        this.ctaListener?.unsubscribe();
        this.widgetDataListener?.unsubscribe();
        this.widgetDataSubscription?.unsubscribe();
    }
    ctaFunctionCaller(element) {
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
                switch (functionName) {
                    case 'changeTimeRange':
                        // this.fetchData(element);
                        break;
                }
            }
        }
    }
    ngAfterViewInit() {
        this.widgetHTMLElement = document.getElementById('widget' + (this.isMagicModal ? 'fullScreen' : '') + this.widgetCardId);
        setTimeout(() => {
            // this.loadData();
        }, 500);
        //!THIS TIMEOUT SHOULD BE NOT THERE, FIND A WAY TO ELIMINATE THIS
    }
    unstringifyFormatter(obj) {
        // Iterate through the object keys
        for (let key in obj) {
            if (obj.hasOwnProperty(key)) {
                // Check if the current key is 'formatter' and it's a string
                if (key === 'formatter' && typeof obj[key] === 'string') {
                    try {
                        // Unstringify the formatter function using eval
                        console.log('Evaluating function ', obj[key]);
                        obj[key] = eval(`(${obj[key]})`);
                    }
                    catch (error) {
                        console.error('Error unstringifying formatter:', error);
                    }
                }
                // If the value is an object, call the function recursively
                if (typeof obj[key] === 'object' && obj[key] !== null) {
                    // console.log('$data ',obj[key]);
                    try {
                        this.unstringifyFormatter(obj[key]);
                    }
                    catch (e) {
                        console.log('error while unstringifying ', e);
                    }
                }
            }
        }
        return obj;
    }
    showToaster(toasterData, title) {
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
};
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "option", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "resourceId", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "widgetCardId", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "widgetData", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "widgetOptions", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "widgetTypeId", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "widgetInformation", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "isError", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "isMagicModal", void 0);
__decorate([
    Input()
], WidgetBuilderComponent.prototype, "isLoading", void 0);
__decorate([
    HostListener('window:resize', ['$event'])
], WidgetBuilderComponent.prototype, "onResize", null);
WidgetBuilderComponent = __decorate([
    Component({
        selector: 'app-widget-builder',
        templateUrl: './widget-builder.component.html',
        styleUrls: ['./widget-builder.component.scss'],
    })
], WidgetBuilderComponent);
export { WidgetBuilderComponent };
//# sourceMappingURL=widget-builder.component.js.map