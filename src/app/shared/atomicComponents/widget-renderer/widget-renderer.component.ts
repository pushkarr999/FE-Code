import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnDestroy,
  Renderer2,
  ViewChild,
} from '@angular/core';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { Subscription, filter, debounceTime } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ALLOWED_PLACEHOLDER,
  VAL_REPRESENTATION,
  REV_VAL_REPRESENTATION,
  REV_TYPE_ENUM,
  PREVIEW_FIELDS,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import {
  findObjectWithValRepresentation,
  hasMatchingKeyGroup,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  mergeOldandNewValue,
  showAPIStatus,
} from 'src/app/utilities/helpers';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';
import { SocketService } from 'src/app/core/realTimeService/socketService';
import { saveAs } from 'file-saver';

@Component({
  selector: 'app-widget-renderer',
  templateUrl: './widget-renderer.component.html',
  styleUrls: ['./widget-renderer.component.scss'],
})
export class WidgetRendererComponent implements AfterViewInit, OnDestroy {
  @Input() element: any;
  @Input() viewMapId: string = '';
  @Input() policy: any;
  @Input() canvasId: any;
  @Input() isMagicModal = false;
  @ViewChild('rendererBody', { static: true }) widgetElement!: ElementRef;
  @Input() isPreview!: boolean;
  private observer!: IntersectionObserver;
  isLoading: boolean = true;
  isError: boolean = true;
  editMode!: boolean;
  readWidgetCalled: boolean = false;
  isImageWidget = false;
  ctaListener!: Subscription;
  previewWidgetListener!: Subscription;

  VAL_REPRESENTATION = VAL_REPRESENTATION;
  REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
  gridHeader!: GridStack;
  widgetData!: any;
  gridBody!: GridStack;
  magicModeEnabled: boolean = true;
  widgetId: string = '';
  addWidgetListener!: Subscription;
  widgetDataSubscription!: Subscription;
  gridInitialized!: boolean;
  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  dynamicallyAddedStyle!: any;

  @Input() widgetInformation!: any;
  // {
  //   _id: '00000153',
  //   state: 0,
  //   updatedBy: '00000048',
  //   createdBy: '00000048',
  //   createdAt: 1745306817,
  //   updatedAt: 1745306817,
  //   orgs_id: ['00000039'],
  //   name: 'Line Chart V2 API Test',
  //   widgettypes_id: '00000087',
  //   timeRange: [1, 'P_7_D_I', null],
  //   source: 'devices',
  //   timeZone: 0,
  //   __v: 0,
  //   flds1: ['00058365'],
  //   resId1: ['00000118'],
  //   src1: '00056388',
  //   srcTyp1: ['00000101'],
  //   builderType: 1,
  //   interval1: '30m',
  //   mOp1: 0,
  //   periodicInterval: 10,
  //   widgetCardId: '00075805',
  //   widgetField: {
  //     _id: '00074613',
  //     name: 'Line Chart V2',
  //     key: 'lineChartV2',
  //     valueType: 3,
  //     valueOptions: [],
  //     create: {
  //       canStore: true,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     edit: {
  //       isEditable: true,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     visible: {
  //       isVisible: true,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     updt: {
  //       updateSource: 1,
  //       sendToDevice: false,
  //       conditionalSend: [],
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     onDelete: {
  //       dType: 4,
  //       type: 0,
  //     },
  //     parsing: {
  //       ui2db: {
  //         dependentField: [],
  //         parsing: null,
  //       },
  //       db2ui: {
  //         dependentField: [],
  //         parsing:
  //           'function parsing(data) {\n    const theme={\n        theme1:[{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#6FEFF7"},{"offset":1,"color":"#b4da55"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#60FFCF"},{"offset":1,"color":"#00FF87"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#C97CF9"},{"offset":1,"color":"#7D7CF9"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#286DD5"},{"offset":1,"color":"#023044"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FFDB5B"},{"offset":1,"color":"#FF9B21"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#F87D7D"},{"offset":1,"color":"#AD336D"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#97F520"},{"offset":1,"color":"#59D102"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FF75E1"},{"offset":1,"color":"#FF0F91"}]}],\n        theme2:[{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FFDB5B"},{"offset":1,"color":"#FF9B21"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#6FEFF7"},{"offset":1,"color":"#2EBAED"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#60FFCF"},{"offset":1,"color":"#00FF87"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#97F520"},{"offset":1,"color":"#59D102"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#C97CF9"},{"offset":1,"color":"#7D7CF9"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#286DD5"},{"offset":1,"color":"#023044"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#F87D7D"},{"offset":1,"color":"#AD336D"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FF75E1"},{"offset":1,"color":"#FF0F91"}]}],\n        theme3:[{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#C97CF9"},{"offset":1,"color":"#7D7CF9"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#F87D7D"},{"offset":1,"color":"#AD336D"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#6FEFF7"},{"offset":1,"color":"#2EBAED"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#60FFCF"},{"offset":1,"color":"#00FF87"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#286DD5"},{"offset":1,"color":"#023044"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FFDB5B"},{"offset":1,"color":"#FF9B21"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#97F520"},{"offset":1,"color":"#59D102"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FF75E1"},{"offset":1,"color":"#FF0F91"}]}],\n        default: [{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#6FEFF7"},{"offset":1,"color":"#b4da55"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#60FFCF"},{"offset":1,"color":"#00FF87"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#C97CF9"},{"offset":1,"color":"#7D7CF9"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#286DD5"},{"offset":1,"color":"#023044"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FFDB5B"},{"offset":1,"color":"#FF9B21"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#F87D7D"},{"offset":1,"color":"#AD336D"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#97F520"},{"offset":1,"color":"#59D102"}]},{"type":"linear","x":0,"y":0,"x2":1,"y2":0,"colorStops":[{"offset":0,"color":"#FF75E1"},{"offset":1,"color":"#FF0F91"}]}]\n    };\n    \n    \n    let colors =data?.widgetData?.theme || theme[\'default\'];\n    console.log(\'$DATA:\', data);\n    const legendData = [];\n    \n    let options = data?.widgetData?.options || {\n        xAxis: {\n            type: \'time\',\n            name: \'time\',\n             "nameLocation": "middle",  // Position the x-axis name in the middle, below the axis\n        "nameGap": 20, \n        },\n        yAxis: {\n            type: \'value\',\n            name: \'value\',\n            "nameLocation": "middle",  // Position the y-axis name in the middle, beside the axis\n        "nameGap": 55,  \n            boundaryGap: [\'0%\', \'10%\'], // Add boundaryGap directly here\n        },\n        series: { type: \'line\', data: [] } // Initialize as an object\n    };\n\n    options.grid = options.grid || {\n        top: \'25%\',    \n        right: \'8%\',  \n        bottom: \'20%\',  \n        left: \'10%\'    \n    };\n\n    options.series = [];\n    options = { ...options, color: colors };\n    const seriesInfo = data?.widgetData?.options?.series;\n    // console.log("$ResourceIdName present?",resourceIdName)\n    \n    const length = [];\n    let lowestValue = Infinity;\n    const allValues = []; // To store all numerical values\n    const resourceIdName = {};\n    \n    \n    for (let i = 1; i <= 6; i++) {\n        \n        const parameters = data[`data${i}`]?.parameterFields || [];\n        const timeSeriesData = data[`data${i}`]?.tsData || [];\n        const resourceArray = data[`data${i}`]?.resData || [];\n        \n        resourceArray?.forEach((res) => {\n             resourceIdName[res._id] = res.name;\n        });\n        // Initialize series as an array\n        parameters.forEach((parameterId, index) => {\n            const field = parameterId;\n    \n            if (field) {\n                timeSeriesData?.forEach(timeData => {\n                    const resourceId = timeData?.id;\n                    const resourceName = resourceIdName[resourceId]?.name || resourceId;\n                    let name = `${field.name} of ${resourceName}`;\n                    \n                    const legendIndex = legendData.findIndex(legend => {\n                        return legend.deviceId === resourceId && field.key === legend.fieldKey;\n                    });\n                    if (legendIndex !== -1) {\n                        name = legendData[legendIndex].label;\n                    }\n    \n                    let seriesObject = {\n                        ...seriesInfo,\n                        name: name,\n                        type: seriesInfo?.type || \'line\',\n                        symbol: \'none\',\n                        data: [],\n                    };\n    \n                    if (seriesObject && seriesObject.markLine) {\n                        seriesObject.markLine = { ...seriesObject.markLine, lineStyle: { type: [5, 10] } };\n                    }\n                    if (seriesObject && seriesObject.markLine && !seriesObject.markLine.data && seriesInfo) {\n                        if(seriesInfo?.markLine?.type != \'fixedvalue\'){\n                            seriesObject.markLine.data = [{ type: seriesInfo?.markLine?.type || \'average\' }];\n                        }\n                        else{\n                            if(seriesInfo?.markLine?.fixedvalue != undefined){\n                                seriesObject.markLine.data = [{ yAxis: seriesInfo?.markLine?.fixedvalue || 0 }];\n                            }\n                        }\n                    }\n    \n                    const key = field?.key;\n                    if (timeData[key]) {\n                        const timeValue = timeData[key].time * 1000;\n                        const dataValue = parseFloat(timeData[key].value).toFixed(2);\n                        seriesObject?.data?.push([timeValue, dataValue]);\n    \n                        // Accumulate all numerical values for min/max calculation\n                        allValues.push(parseFloat(dataValue));\n    \n                        // Track the lowest value for y-axis min setting\n                        if (dataValue < lowestValue) {\n                            lowestValue = dataValue;\n                        }\n                    }\n    \n                    const seriesObjectIndex = options?.series?.findIndex(series => series.name === seriesObject.name);\n                    if (seriesObjectIndex === -1) {\n                        length.push(1);\n                        options.series.push(seriesObject);\n                    } else {\n                        length[seriesObjectIndex]++;\n                        options.series[seriesObjectIndex].data.push(...seriesObject.data);\n                    }\n                });\n            }\n        });\n    }\n\n    if (options && options.xAxis) {\n        options.xAxis.axisLabel = options.xAxis.axisLabel || {};\n    }\n    if (options && options.xAxis && options.xAxis.axisLabel && options?.xAxis?.axisLabel?.interval === undefined) {\n        options.xAxis.axisLabel.interval = \'auto\';\n    }\n    if (options && options.xAxis && options.xAxis.axisLabel && options?.xAxis?.axisLabel?.hideOverlap === undefined) {\n        options.xAxis.axisLabel.hideOverlap = true;\n    }\n    const maxLength = Math.max(...length);\n\n    const hasData = options?.series?.some(series => series.data && series.data.length > 0);\n    if (!hasData) {\n        options.series = { type: \'line\', data: [] };\n    }\n\n    // Calculate min and max values from all accumulated data\n    const minValue = Math.min(...allValues);\n    const maxValue = Math.max(...allValues);\n\n    // Calculate 5% adjustment\n    const minAdjusted = minValue * 0.95;\n    const maxAdjusted = maxValue * 1.05;\n\n    // Update yAxis with adjusted min and max values\n    options.yAxis = {\n        ...options.yAxis,\n        min: parseFloat(minAdjusted.toFixed(2)),\n        max: parseFloat(maxAdjusted.toFixed(2)),\n        nameLocation: "middle",\n        nameGap: 30,\n        type: \'value\',\n        boundaryGap: [\'0%\', \'10%\']\n    };\n    options.xAxis={...options.xAxis, nameLocation:"middle",nameGap:20, type:\'time\'}\n    \n\n    // console.log(\'$Options:\', JSON.stringify(options));\n    if(!options.legend){\n        options={...options,legend:{left:\'5%\',top: \'5%\',orient:\'horizontal\'},theme:{\n            // cardHeaderColor:"#D1F6F4"\n            cardHeaderColor:data?.widgetData?.cardheadercolor === undefined ? \'#D1F6F4\' : data?.widgetData?.cardheadercolor\n        }}}\n        if(!options.tooltip){\n            options={...options,tooltip:{trigger:\'axis\',show:\'show\'}}\n        }\n    return options;\n}',
  //       },
  //       device2db: {
  //         dependentField: [],
  //         parsing: null,
  //       },
  //       db2device: {
  //         dependentField: [],
  //         parsing: null,
  //       },
  //     },
  //     expr: {
  //       user: '',
  //       sys: '',
  //       default: '',
  //     },
  //     validation: [],
  //     realTimeUpdate: false,
  //     read: {
  //       getSource: 0,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     fType: 109,
  //     copyValue: true,
  //     help: '',
  //     typeId: ['00000087'],
  //     relation: {
  //       expr: null,
  //       source: null,
  //       localKey: '',
  //       queryKey: null,
  //       projectionKey: null,
  //       rfType: null,
  //     },
  //     dbConfig: {
  //       collectionType: false,
  //       dbType: 0,
  //       source: 'widgets',
  //       idex: false,
  //       primaryKey: '_id',
  //     },
  //     orgs_id: ['00000039'],
  //     groups: [],
  //     groups_id: [],
  //     group: [],
  //     systemField: false,
  //     placeHolder: null,
  //     logChanges: false,
  //     createdAt: 1745306784,
  //     createdBy: '00000048',
  //     updatedAt: 1745306784,
  //     updatedBy: '00000048',
  //     state: 0,
  //     accessControl: false,
  //     access: {
  //       view: [],
  //       control: [],
  //       crt: [],
  //       updt: [],
  //       dlt: [],
  //     },
  //     parentId: [],
  //     value: null,
  //     isDefault: false,
  //     unit: {
  //       value: null,
  //       autoScalling: false,
  //       resolution: null,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     defv: {
  //       isDefault: false,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     reqv: {
  //       isRequired: false,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     chkv: {
  //       isValueCheck: false,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     unqv: {
  //       isUnique: false,
  //       condition: {
  //         dependentField: [],
  //         expr: '',
  //       },
  //     },
  //     childOf: [],
  //     params: {},
  //     ovride: {
  //       props: [],
  //     },
  //     __v: 0,
  //     access_view: true,
  //     access_control: true,
  //   },
  // };
  listeningGridEvents!: boolean;
  showIcon: boolean = true;
  isCard: boolean = false;
  isUiBuilder: boolean = false;

  cardElement!: FieldInterface;
  cardsLayout!: any;
  socketDataListener!: Subscription;
  roomId!: string;
  socketConnected: any;
  parameterFields: any;
  activePageNumber = 1;
  pageListenerSubscription!: Subscription;
  // dynamicLayout: any[] = [
  //   [
  //     {
  //       x: 0,
  //       y: 0,
  //       w: 12,
  //       h: 5,
  //     },
  //     {
  //       x: 12,
  //       y: 0,
  //       w: 5,
  //       h: 5,
  //     },
  //   ],
  //   [
  //     {
  //       x: 0,
  //       y: 0,
  //       w: 12,
  //       h: 2,
  //     },
  //     {
  //       x: 0,
  //       y: 2,
  //       w: 12,
  //       h: 2,
  //     },
  //   ],
  // ];
  // dynamicLayoutIndex: number = 1;
  constructor(
    private commonService: CommonService,
    private renderer: Renderer2,
    private _backendService: BackendService,
    private snackBar: MatSnackBar,
    private socketService: SocketService
  ) {}
  getObjectValues(obj: any): any[] {
    // return policy as array
    if (obj != undefined) {
      // console.log('Object values in widget renderer', Object.values(obj));
      return Object.values(obj);
    } else {
      return [];
    }
  }

  // adjustCardLayout(layout: string, noOfParams: number): any {
  //   // console.log('$adjustCardLayout ', layout);
  //   if (layout != undefined) {
  //     let layoutArray = this.parseInputString(layout);

  //     layoutArray.forEach((layoutRow: any, layoutRowIndex: any) => {
  //       let newLayoutRow: any = [];

  //       layoutRow.forEach((layoutCell: any, layoutCellIndex: number) => {
  //         if (this.hasNumberGreaterThan(layoutCell, noOfParams)) {
  //           layoutCell = '.';
  //         } else if (
  //           layoutCell.includes('icon') &&
  //           this.widgetData?.theme?.showIcon != true
  //         ) {
  //           layoutCell = '.';
  //         }
  //         newLayoutRow.push(layoutCell);
  //       });

  //       layoutArray[layoutRowIndex] = newLayoutRow;
  //       console.log("$LOGGING LAYOUTARRAY FOR CHECKING CARD LAYOUT", layoutArray);
  //     });
  //     layoutArray = this.removeExcessDots(layoutArray);
  //     const newArea = this.reverseParseInputString(layoutArray);
  //     // console.log('$newLayoutRow ', layoutArray, newArea);
  //     return newArea;
  //   } else {
  //     return null;
  //   }
  // }

  adjustCardLayout(layout: string, noOfParams: number): any {
    // console.log('$adjustCardLayout ', layout);
    if (layout != undefined) {
      let layoutArray = this.parseInputString(layout);

      layoutArray.forEach((layoutRow: any, layoutRowIndex: any) => {
        let newLayoutRow: any = [];

        layoutRow.forEach((layoutCell: any, layoutCellIndex: number) => {
          if (this.hasNumberGreaterThan(layoutCell, noOfParams)) {
            layoutCell = '.';
          } else if (
            layoutCell.includes('icon') &&
            this.widgetData?.theme?.showIcon != true
          ) {
            layoutCell = '.';
          }
          newLayoutRow.push(layoutCell);
        });

        layoutArray[layoutRowIndex] = newLayoutRow;
      });
      if (this.widgetData?.theme?.showIcon === true) {
        if (layoutArray[0][0] != 'icon') layoutArray[0].unshift('icon');
      }
      layoutArray = this.removeExcessDots(layoutArray);

      // Remove consecutive dots at the end
      layoutArray = this.removeTrailingDots(layoutArray);

      const newArea = this.reverseParseInputString(layoutArray);
      // console.log('$newLayoutRow ', layoutArray, newArea);
      return newArea;
    } else {
      return null;
    }
  }
  // adjustCardLayout(layout: string, noOfParams: number): any {
  //   if (layout !== undefined) {
  //     let layoutArray = this.parseInputString(layout);

  //     layoutArray.forEach((layoutRow: any, layoutRowIndex: number) => {
  //       let newLayoutRow: any = [];

  //       layoutRow.forEach((layoutCell: any) => {
  //         if (this.hasNumberGreaterThan(layoutCell, noOfParams)) {
  //           layoutCell = '.';
  //         } else if (
  //           layoutCell.includes('icon') &&
  //           this.widgetData?.theme?.showIcon !== true
  //         ) {
  //           layoutCell = '.';
  //         }
  //         newLayoutRow.push(layoutCell);
  //       });

  //       layoutArray[layoutRowIndex] = newLayoutRow;
  //     });

  //     // If showIcon is true, try inserting 'icon' into first available slot
  //     if (this.widgetData?.theme?.showIcon === true) {
  //       let iconInserted = false;

  //       for (let i = 0; i < layoutArray.length && !iconInserted; i++) {
  //         for (let j = 0; j < layoutArray[i].length; j++) {
  //           if (layoutArray[i][j] === '.') {
  //             layoutArray[i][j] = 'icon';
  //             iconInserted = true;
  //             break;
  //           }
  //         }
  //       }
  //     }

  //     layoutArray = this.removeExcessDots(layoutArray);
  //     layoutArray = this.removeTrailingDots(layoutArray);

  //     const newArea = this.reverseParseInputString(layoutArray);
  //     return newArea;
  //   } else {
  //     return null;
  //   }
  // }

  removeTrailingDots(layoutArray: any[]): any[] {
    for (let i = layoutArray.length - 1; i >= 0; i--) {
      // Check if all elements in the row are dots
      const allDots = layoutArray[i].every((cell: any) => cell === '.');
      if (allDots) {
        layoutArray.pop(); // Remove the last row
      } else {
        break; // Stop when a row with non-dot elements is found
      }
    }
    return layoutArray;
  }

  removeExcessDots(input: string[][]): string[][] {
    // First, we need to identify which columns have non-dot elements
    const columnsWithNonDot = new Set<number>(); // To track columns that have non-dot elements

    // Identify columns with non-dot elements
    let removeIndex: number[] = [];
    input.forEach((row: any, idex: number) => {
      row.forEach((cell: string, index: number) => {
        if (cell !== '.') {
          columnsWithNonDot.add(index); // Mark this column as having a non-dot element
        }
      });
      const RemoveRow = row.every((column: string) => {
        return column == '.';
      });
      if (RemoveRow) {
        removeIndex.push(idex);
      }
    });
    removeIndex.forEach((idex: number) => {
      input.splice(idex, 1);
    });

    // Now, process the layout and remove dots in columns that don't have non-dot elements
    return input.map((row) => {
      const newRow: any = [];

      row.forEach((cell, index) => {
        // Only add the dot if the column has non-dot elements
        if (cell !== '.' || columnsWithNonDot.has(index)) {
          newRow.push(cell);
        }
      });

      return newRow;
    });
  }
  hasNumberGreaterThan(input: any, threshold: number): boolean {
    // Extract numbers from the string using regex
    const matches = input.match(/\d+/g); // Finds all sequences of digits in the string
    if (!matches) return false; // Return false if no numbers are found

    // Check if any of the numbers is greater than the threshold
    return matches.some((num: any) => parseInt(num, 10) >= threshold);
  }
  parseInputString(input: string) {
    // Step 1: Match strings inside single quotes and store them as an array
    const matches = input.match(/'([^']+)'/g); // Finds all single-quoted substrings
    if (!matches) return []; // Return empty array if no matches found

    // Step 2: Remove quotes and split each substring into components
    const cleanedMatches = matches.map((match) => match.slice(1, -1)); // Remove single quotes
    const finalResult = cleanedMatches.map((subString) => subString.split(' ')); // Split into arrays

    return finalResult;
  }
  reverseParseInputString(parsedArray: string[][]): string {
    // Step 1: Combine the elements of each sub-array into a single string with spaces
    const combinedStrings = parsedArray.map((innerArray) =>
      innerArray.join(' ')
    );

    // Step 2: Add single quotes around each combined string
    const quotedStrings = combinedStrings.map((str) => `'${str}'`);

    // Step 3: Join all the quoted strings to form the final result
    const finalResult = quotedStrings.join('');

    return finalResult;
  }

  getClasses(key: string): { [key: string]: boolean } {
    const area = this.widgetData?.theme?.area;
    const areaInArray = this.parseInputString(area);
    // console.log('$area', areaInArray);
    let isLastColumn = true;
    let isLastRow = true;
    const rowsLength = areaInArray.length;
    areaInArray.forEach((row: any, rowIndex: number) => {
      // console.log('$area key ',row ,key);
      const colLength = row.length;
      row.forEach((col: string, index: number) => {
        if (col == key && index !== colLength - 1) {
          isLastColumn = false;
        }
        if (col == key && rowIndex != rowsLength - 1) {
          isLastRow = false;
        }
      });
      // console.log('$rowIndex ',rowIndex,rowsLength);
    });

    return {
      'border-right': !isLastColumn, // Add border-right unless it's the last column
      'border-bottom': !isLastRow, // Add border-bottom unless it's the last row
    };
  }
  setBodyHeight() {
    const bodyElement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'rendererBody'
    ) as HTMLElement;

    const bodyHeight = bodyElement.clientHeight;
    this.gridBody.cellHeight(bodyHeight / 5, true);
  }

  ngOnInit() {
    // setInterval(() => {
    //   this.dynamicLayoutIndex=Math.floor(Math.random() * 3)
    //   console.log('Math.floor(Math.random() * 3) ',this.dynamicLayoutIndex);
    // }, 10000)
    // this.previewWidgetListener = this.commonService
    //   .getPreviewWidgetListener()
    //   .subscribe((value) => {
    //     const valueKeys = Object.keys(value);
    //     console.log('$VALUEKSY', valueKeys);
    //     valueKeys.forEach((key) => {
    //       if (PREVIEW_FIELDS.FE.includes(key)) {
    //         if (key == 'cardLayout') {
    //           value = { ...value, area: value.cardLayout };
    //         }
    //         if (key == 'cardcoloricon') {
    //           value = { ...value, iconColor: value.cardcoloricon };
    //         }

    //         if (key == 'cardiconsize') {
    //           value = { ...value, iconSize: value.cardiconsize };
    //         }

    //         this.widgetData.theme = { ...this.widgetData.theme, ...value };
    //         this.widgetData = { ...this.widgetData, ...value };
    //         this.widgetData.theme.area = this.adjustCardLayout(
    //           this.widgetData?.theme?.area,
    //           this.widgetData?.series?.data?.length
    //         );
    //         console.log('$$ key ', key, this.widgetData);
    //       } else if (PREVIEW_FIELDS.BE.includes(key)) {
    //         this.widgetInformation[key] = value[key];
    //         const globalValue = this.commonService.getGlobalFormValue();
    //         const latestValue = mergeOldandNewValue(
    //           globalValue.oldValue,
    //           globalValue.newValue
    //         );
    //         console.log(
    //           'widgetInformation ',
    //           this.widgetInformation,
    //           hasMatchingKeyGroup(
    //             latestValue,
    //             PREVIEW_FIELDS.BE_DEPENDENT[key] as string[][]
    //           )
    //         );
    //         if (
    //           hasMatchingKeyGroup(
    //             latestValue,
    //             PREVIEW_FIELDS.BE_DEPENDENT[key] as string[][]
    //           )
    //         ) {
    //           console.log('$widgetInformation callingReadWidget');

    //           // if (value[key] === null || value[key] === undefined) return true;
    //           // if (Array.isArray(value[key]) &&value[key].length == 0 ) return true
    //           // return true;
    //           console.log('$widgetInformation callingReadWidget');
    //           this.widgetInformation.preview = true;
    //           this.isLoading = true;
    //           this.callReadWidget(this.widgetInformation);
    //           return true;
    //         }
    //       }
    //       return true;
    //     });
    //   });
    this.previewWidgetListener = this.commonService
      .getPreviewWidgetListener()
      .subscribe((value) => {
        // Extracting the keys of the value object
        const valueKeys = Object.keys(value);

        // Iterating over each key in the value object
        valueKeys.forEach((key) => {
          // Checking if the key is in the FE (Front-End) fields
          if (PREVIEW_FIELDS.FE.includes(key)) {
            // Handling specific keys by updating the value object
            if (key == 'cardLayout') {
              value = { ...value, area: value.cardLayout }; // Adding 'area' if 'cardLayout' is found
            }

            if (key == 'cardcoloricon') {
              value = { ...value, iconColor: value.cardcoloricon }; // Adding 'iconColor' if 'cardcoloricon' is found
            }

            if (key == 'cardiconsize') {
              value = { ...value, iconSize: value.cardiconsize }; // Adding 'iconSize' if 'cardiconsize' is found
            }

            // Updating the theme and widget data with the modified value
            this.widgetData.theme = { ...this.widgetData.theme, ...value };
            this.widgetData = { ...this.widgetData, ...value };

            // Adjusting the card layout if applicable
            this.widgetData.theme.area = this.adjustCardLayout(
              this.widgetData?.theme?.area,
              this.widgetData?.series?.data?.length
            );
          }
          // Checking if the key is in the BE (Back-End) fields
          else if (PREVIEW_FIELDS.BE.includes(key)) {
            // Updating the widget information for the BE field
            this.widgetInformation[key] = value[key];

            // Getting the global form value from the common service
            const globalValue = this.commonService.getGlobalFormValue();

            // Merging old and new values from global form
            const latestValue = mergeOldandNewValue(
              globalValue.oldValue,
              globalValue.newValue
            );

            // Checking if the BE field's value matches any dependent key group
            if (
              hasMatchingKeyGroup(
                latestValue,
                PREVIEW_FIELDS.BE_DEPENDENT[key] as string[][]
              )
            ) {
              // Marking the widget as in preview mode and setting loading state
              this.widgetInformation.preview = true;
              this.isLoading = true;

              // Calling the method to read the widget data
              this.callReadWidget(this.widgetInformation);
              return true;
            }
          }
          return true;
        });
      });

    console.log(
      'init of widget rendererer',
      this.policy,
      this.element,
      this.viewMapId,
      this.canvasId
    );
    this.cardElement = findObjectWithValRepresentation(
      this.element.body,
      '1240',
      7,
      []
    )[0];
    if (isNotPresent(this.cardElement)) {
      this.cardElement = findObjectWithValRepresentation(
        this.element.body,
        '1240',
        52,
        []
      )[0];
    }
    const allWidgetData = structuredClone(
      this.commonService.getWidgetInformation()
    );
    console.log(
      'allWidgetData',
      allWidgetData,
      this.policy._id,
      this.cardElement
    );
    if (!this.isPreview) {
      this.widgetInformation = allWidgetData.find((widget: any) => {
        // console.log('$widgetInfo ', widget.widgetCardId, this.policy._id);
        return widget.widgetCardId == this.policy._id;
      });
    }
    console.log('$widgetInformation ', this.widgetInformation);
    this.widgetId = this.widgetInformation._id;
    this.widgetDataSubscription = this.commonService
      .getWidgetDataSubscription()
      .subscribe((data: any) => {
        // console.log('#getWidgetDataSubscription ', data);
        // return
        // const keys = Object.keys(data);
        // console.log('Keys for policy id', keys);
        // this.widgetData = data[this.policy._id];
        // const bodyElement = document.getElementById(
        //   this.policy._id + 'rendererBody',
        // );
        // if (this.widgetData) {
        //   console.log('$widgetData ', this.widgetData);
        //   this.widgetId = this.widgetData['_id'];
        // }
        // const headerElement = document.getElementById(
        //   this.policy._id + 'header',
        // );
        // if (this.widgetData?.theme?.cardBodyColor) {
        //   this.renderer.setStyle(
        //     bodyElement,
        //     'background',
        //     `${this.widgetData.theme.cardBodyColor}`,
        //   );
        // }
        // if (this.widgetData?.theme?.cardHeaderColor) {
        //   this.renderer.setStyle(
        //     headerElement,
        //     'background',
        //     `${this.widgetData.theme.cardHeaderColor}`,
        //   );
        // }
        // console.log(
        //   'Widget data subscription ',
        //   data,
        //   this.widgetData,
        //   'policy id: ',
        //   this.policy._id,
        //   'id:',
        //   this.widgetData['_id'],
        // );
      });

    // let widgetData = this.commonService.getWidgetData()[this.policy._id];

    this.ctaListener = this.commonService
      .getCtaListener()
      .subscribe((ctaData: any) => {
        if (ctaData.cta) {
          if (ctaData.cta['click']?.type == 0) {
            this.ctaFunctionCaller(ctaData);
          }
        }
      });
    this.editMode = this.commonService.getCanvasState(
      this.policy.key as string
    );

    this.socketDataListener = this.socketService
      .getEmitDataListener()
      .pipe(
        filter((data) => {
          return this.widgetInformation.realtimeupdate
            ? this.widgetInformation.mathOperation === 'last' ||
                (this.widgetInformation.timeRange &&
                  this.widgetInformation.timeRange[1] === 'C_1_D_X')
            : false;
        })
      )
      .subscribe((data) => {
        console.log(
          'Socket data listener is here ',
          data,
          ' element ',
          this.element,
          ' widgetData ',
          this.widgetData,
          ' parameterFields ',
          this.parameterFields
        );
        // if(this.parameterFields){
        // let parameterExists: any = {}
        // for(let parameterField of this.parameterFields){
        //   if(data[parameterField['key']]){
        //     parameterExists[parameterField['key']] = data[parameterField['key']]
        //   }
        // }
        if (
          this.widgetInformation.key === 'card' ||
          this.widgetInformation.key === 'digitaltwin'
        ) {
          if (this.widgetInformation.resourceId.includes(data._id)) {
            const dataKey = Object.keys(data);
            const exisitingData = this.widgetData.series.data;
            for (let dK of dataKey) {
              const keyIndex = exisitingData.findIndex(
                (existData: any) => dK === existData.key
              );
              console.log(
                'Socket data listener is here keyIndex ',
                keyIndex,
                ' widgetData on index ',
                this.widgetData.series.data[keyIndex]
              );
              function formatDateFromEpoch(epoch: number): string {
                const date = new Date(epoch * 1000); // Convert seconds to milliseconds

                const day = date.getDate();
                const month = date.toLocaleString('en-GB', { month: 'long' }); // Full month name
                const year = date.getFullYear();

                let hours = date.getHours();
                const minutes = date.getMinutes().toString().padStart(2, '0');
                const ampm = hours >= 12 ? 'PM' : 'AM';

                hours = hours % 12 || 12; // Convert 24-hour format to 12-hour format

                return `${day} ${month} ${year} ${hours}:${minutes} ${ampm}`;
              }
              if (keyIndex != -1) {
                if (data[this.widgetData.series.data[keyIndex].key] != null) {
                  this.widgetData.series.data[keyIndex].value =
                    data[this.widgetData.series.data[keyIndex].key];
                  if (data._time) {
                    const formatedDate = formatDateFromEpoch(data._time);
                    this.widgetData.series.data[keyIndex].time = formatedDate;
                  }
                }
              }
            }
          }
        } else if (this.widgetInformation.key === 'image') {
          const dataKey = Object.keys(data);
          const parameterIndex = this.parameterFields.findIndex(
            (parameterField: any) => dataKey.includes(parameterField.key)
          );
          if (parameterIndex != -1) {
            this.widgetData.series.data.push({
              ...data,
              createdAt: data._time,
            });
            this.widgetData.series.data.sort(
              (a: any, b: any) => b.createdAt - a.createdAt
            );
          }
        }
        // console.log("Parameter exists ", parameterExists)

        // for(let body in this.element.body){
        //   if(Array.isArray(this.element.body[body]['fValue'])){
        //     this.element.body[body]['fValue'].push(parameterExists)
        //   }else{

        //   }
        // }
        // }
        // this.element.fValue.push(data)
      });

    this.pageListenerSubscription = this.commonService
      .getGroupbyPagination()
      .pipe(debounceTime(300))
      .subscribe((page_data) => {
        console.log('Page Listener Subscription ', page_data);
        if (page_data.group.widget_id === this.widgetInformation['_id']) {
          this.activePageNumber = page_data.page;
          this.callReadWidget(this.widgetInformation);
        }
      });
  }
  ngOnDestroy(): void {
    if (this.ctaListener) this.ctaListener?.unsubscribe();
    if (this.widgetDataSubscription) this.widgetDataSubscription.unsubscribe();
    if (this.socketDataListener) this.socketDataListener.unsubscribe();
    if (this.pageListenerSubscription)
      this.pageListenerSubscription.unsubscribe();
    this.socketService.leaveRoom(this.roomId, this.socketConnected);
    this.socketConnected = undefined;
    this.commonService.setSocketConnected(this.socketConnected);
    this.observer.disconnect();
    if (this.previewWidgetListener) {
      this.previewWidgetListener?.unsubscribe();
    }
  }

  callReadWidget(matchingWidget: any) {
    console.log('$callReadWidget ', matchingWidget);

    const userCredentials = this.commonService.getUserCredentials();

    const readData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      widgetId: matchingWidget?._id,
      // fields: {},
      viewmapId: this.viewMapId,
    };
    if (matchingWidget.timeRangeChanged) {
      readData.data = {};
      if (matchingWidget.timeRange[0] == 0) {
        readData.data['timeRange'] = matchingWidget?.timeRange;
      } else {
        readData.data['timeRange'] = [
          matchingWidget.timeRange[0],
          matchingWidget.timeRange[1],
          matchingWidget.timeRange[2],
        ];
      }
    }
    if (matchingWidget.preview) {
      readData.data = {};
      PREVIEW_FIELDS.BE.forEach((key: string) => {
        readData.data[key] = matchingWidget[key];
      });
    }
    this.isError = false;

    if (
      matchingWidget.periodicInterval != undefined &&
      matchingWidget.periodicInterval != null &&
      matchingWidget.periodicInterval != 0 &&
      !this.isPreview
    ) {
      this.periodicReadWidget(readData, matchingWidget);
    } else {
      this._backendService.readWidget(readData).subscribe(
        (read) => {
          this.processReadWidget(read, matchingWidget);
          //Connect Socket
          // setTimeout(() => {
          this.connectWidgetSocket(matchingWidget);
          // }, 500)e
        },
        (err) => {
          this.isLoading = false;
          this.isError = true;
          this.commonService.setWidgetOptions({}, this.widgetId);
        }
      );
    }
  }
  periodicReadWidget(readData: any, matchingWidget: any) {
    this.periodicCall(readData, matchingWidget.periodicInterval).subscribe(
      (data) => {
        // console.log('$periodicCall output ', data, this.widgetInformation);
        this.isError = false;
        if (isNotPresent(data)) {
          // throw new Error('periodic call failed')
          this.isError = true;
          this.isLoading = false;
          this.commonService.setWidgetOptions({}, this.widgetId);
        } else {
          this.processReadWidget(data, matchingWidget);
        }
      },
      (err) => {
        this.isLoading = false;
        this.isError = true;
        this.commonService.setWidgetOptions({}, this.widgetId);
      }
    );
  }
  periodicCall(data: any, periodicInterval: number) {
    return this._backendService.periodicReadWidget(data, periodicInterval);
  }
  processReadWidget(read: any, matchingWidget: any) {
    // read=structuredClone(read);

    let options = read.body.result.data[this.policy.key];
    if (isNotPresent(options?.series)) {
      options = { ...options, series: { data: {} } };
    }
    console.log(
      '$$ output of second read',
      read.body.result.data,
      matchingWidget
    );
    this.widgetData = structuredClone(
      read.body.result.data[matchingWidget['widgetField']['key']]
    );
    // console.log('$widgetDATA ', this.widgetData);
    if (
      this.widgetData &&
      this.widgetData?.theme &&
      this.widgetData?.theme?.area
    ) {
      this.widgetData.theme.area = this.adjustCardLayout(
        this.widgetData?.theme?.area,
        this.widgetData?.series?.data?.length
      );
    }
    this.commonService.setWidgetOptions(this.widgetData, this.widgetId);
    this.renderOptions();
    if (
      this.widgetInformation.builderType === 2 &&
      this.widgetData?.series?.data?.length > 1
    ) {
      this.showIcon = false;
    }
    if (this.widgetData.parameterFields) {
      this.parameterFields = this.widgetData.parameterFields;
    }
    if (this.isUiBuilder) {
      // console.log('$UIBUILder ', this.element.body, this.widgetData);
      const headerIds = Object.keys(this.element.header);
      headerIds.forEach((id: string) => {
        if (
          this.element.header[id].key === 'tablePaginator' &&
          this.element.header[id].fType === REV_TYPE_ENUM['COUNT']
        ) {
          console.log('Header paginator key ', this.element.header[id]);
          this.element.header[id].fValue = this.widgetData.series.paginator;
          this.element.header[id].itemPerPage = 10;
          this.element.header[id].pageNumber = this.activePageNumber;
          this.element.header[id]['1240'].fValue =
            this.widgetData.series.paginator;
          this.element.header[id]['1240'].itemPerPage =
            matchingWidget.dataLimit;
          this.element.header[id]['1240'].pageNumber = this.activePageNumber;
          this.element.header[id]['1240'].widget_id = matchingWidget['_id'];
          this.element.header[id]['1240'].page_type = 'group';
          this.element.header = structuredClone(this.element.header);
        }
      });
      const bodyIds = Object.keys(this.element.body);
      bodyIds.forEach((id: string) => {
        // console.log('$setFVUALE ', this.element.body[id]);
        if (this.element.body[id].key == matchingWidget['widgetField']['key']) {
          this.element.body[id].widget_id = matchingWidget['_id'];
          this.element.body[id].fValue = structuredClone(
            this.widgetData?.series?.data
          );
          this.element.body[id]['1240'].fValue = structuredClone(
            this.widgetData?.series?.data
          );
        }
      });
    }
    // this.isLoading = false;
    console.log('$processReadWidget ', this.isLoading);
  }
  renderOptions() {
    const headerElement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'header'
    );
    const bodyElement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'rendererBody'
    );
    if (this.widgetData?.theme?.cardBodyColor) {
      this.renderer.setStyle(
        bodyElement,
        'background',
        `${this.widgetData.theme.cardBodyColor}`
      );
    }
    if (this.widgetData?.theme?.cardHeaderColor) {
      this.renderer.setStyle(
        headerElement,
        'background',
        `${this.widgetData.theme.cardHeaderColor}`
      );
    }
    this.isLoading = false;
    this.isError = false;
  }
  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        // console.log('FUNCTION: ', functionName, element);
        switch (functionName) {
          case 'removeWidget':
            this.removeWidget(element);
            break;
          case 'toggleEditWidget':
            this.toggleEditWidget(element);
            break;
          case 'changeTimeRange':
            if (element['resourceId'] == this.widgetInformation._id) {
              this.widgetInformation.timeRange = element.fValue;

              this.widgetInformation.timeRangeChanged = true;
              this.isLoading = true;
              this.callReadWidget(this.widgetInformation);
            }
            break;
          case 'callUpdateApi':
            this.updateApi(element);
            break;
          case 'download':
            this.downloadFile(element);
            break;
        }
      }
    }
  }
  updateApi(element: any) {
    const userCredentials = this.commonService.getUserCredentials();
    const selectedElementDbConfig = this.commonService.getDbConfig();

    const commands: any[] = [];
    let value = element.fValue;
    console.log(
      'widgetData ',
      structuredClone(this.widgetData),
      structuredClone(this.widgetInformation)
    );
    if (
      this.widgetData.parameterFields &&
      this.widgetData.parameterFields[0].valueType != 0 &&
      this.widgetData.parameterFields[0].valueOptions
    ) {
      if (element.fValue) {
        value = this.widgetData.parameterFields[0].valueOptions[1].key;
      } else {
        value = this.widgetData.parameterFields[0].valueOptions[0].key;
      }
    }
    this.widgetInformation?.resourceId?.forEach((resourceId: string) => {
      if (this.widgetData.parameterFields) {
        commands.push({
          _id: resourceId,
          [this.widgetData.parameterFields[0].key]: value,
        });
      }
    });

    // const dataKeys = Object.keys(data);
    // dataKeys.forEach((key) => {
    //   if (isNotPresent(data[key])) {
    //     delete data[key];
    //   }
    // });
    // data['_id'] = this.commonService.getResourceID();
    const updateData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: commands,
      collection: 'devices',
      typeId: this.widgetInformation.deviceType[0],
      action: 1,
      viewMapId: this.viewMapId,
    };

    this.isLoading = true;
    this._backendService.updateAPI(updateData).subscribe(
      (result: any) => {
        console.log('UPDATE API RESULTS ', result);
        this.isLoading = false;
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus(
            result.data || [{ isSuccess: true }],
            result.message,
            'Update'
          )
        );
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.isLoading = false;

        if (this.isUiBuilder) {
          const bodyIds = Object.keys(this.element.body);
          bodyIds.forEach((id: string) => {
            if (
              this.element.body[id].key ==
              this.widgetInformation['widgetField']['key']
            ) {
              this.element.body[id].fValue = !element.fValue;
              this.element.body[id]['1240'].fValue = !element.fValue;
              // this.element.body=structuredClone(this.element.body)
            }
          });
        }
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], 'An error occured', 'Update')
        );
      }
    );
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              const options = this.commonService.getWidgetOptions(
                this.widgetId
              );
              console.log(
                'Widget information is here ',
                this.widgetInformation
              );
              if (
                this.widgetInformation.buildertype === 2 ||
                this.widgetInformation.builderType === 2
              ) {
                this.isCard = true;
              } else if (
                this.widgetInformation.buildertype === 3 ||
                this.widgetInformation.builderType === 3
              ) {
                this.isUiBuilder = true;
              } else if (
                this.widgetInformation.buildertype === 4 ||
                this.widgetInformation.builderType === 4
              ) {
                this.isImageWidget = true;
              }
              if (isNotPresent(options)) {
                // this.isLoading=true
                // this.isError = true;
                this.callReadWidget(this.widgetInformation);
                // this.periodicReadWidget(this.widgetInformation)
              } else if (Object.keys(options || {}).length == 0) {
                this.widgetData = {};
                this.isError = true;
                this.isLoading = false;
              } else {
                this.isLoading = false;
                this.widgetData = options;
                if (
                  this.widgetInformation.builderType === 2 &&
                  this.widgetData.series.data.length > 1
                ) {
                  this.showIcon = false;
                }
                this.renderOptions();
              }
            }, 1000);
          }
        });
      },
      {
        root: null, // Observe within the viewport
        threshold: 0.1, // Trigger if 10% of the element is visible
      }
    );

    this.observer.observe(this.widgetElement.nativeElement);

    this.initializeGridStack();
    // setTimeout(() => {

    // }, 500);
  }
  toggleEditWidget(element: FieldInterface) {
    this.editMode = element.fValue;

    this.commonService.setCanvasState(
      this.policy.key as string,
      element.fValue
    );
  }

  private initializeGridStack(): void {
    console.log('initializeGridStack ', this.element);

    let headerElement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'header'
    );

    if (headerElement) {
      if (this.gridHeader) {
        this.gridHeader.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }

      this.headerOptions = {
        animate: false,
        handle: '.drag',
        staticGrid: false,
        disableDrag: true,
        disableResize: true,
        cellHeight: '48px',
        margin: 0,
        minRow: 1,
        maxRow: 1,
        float: true,
        acceptWidgets: function (el) {
          let id = el.getAttribute('id') || '0';
          return false;
        },
        draggable: {
          handle: '.drag',
          scroll: true,
        },
        resizable: {
          handles: 'e, se, s, sw, w',
        },
      };

      this.gridHeader = GridStack.init(this.headerOptions, headerElement);
      // this.grid.disable()

      this.gridHeader.column(12, 'none');

      // this.gridInitialized = true;
      // this.renderer.setStyle(
      //   element,
      //   'background-size',
      //   `100px 62px, calc(${
      //     100 / (this.grid.getColumn() as number)
      //   }% + 0px) 100px, 20px 20px, 20px 20px`
      // );

      // // if (this.magicModeEnabled && !this.listeningGridEvents) {
      // //   setTimeout(() => {
      this.gridstackHeaderEventListeners();
      // // }, 1500);
      // // }
      // // this.applyCustomColumnStyles(60);
    }

    let bodyELement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'body'
    );
    if (bodyELement) {
      if (this.gridBody) {
        this.gridBody.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }

      this.bodyOptions = {
        animate: false,
        handle: '.drag',
        staticGrid: false,
        disableDrag: true,
        disableResize: true,
        cellHeight: 16,
        margin: 0,
        minRow: 5,
        maxRow: 5,
        float: true,
        acceptWidgets: function (el) {
          let id = el.getAttribute('id') || '0';
          return false;
        },
        draggable: {
          handle: '.drag',
          scroll: true,
        },
        resizable: {
          handles: 'e, se, s, sw, w',
        },
      };

      this.gridBody = GridStack.init(this.bodyOptions, bodyELement);
      // this.grid.disable()

      this.gridBody.column(12, 'none');

      // this.renderer.setStyle(
      //   element,
      //   'background-size',
      //   `100px 62px, calc(${
      //     100 / (this.grid.getColumn() as number)
      //   }% + 0px) 100px, 20px 20px, 20px 20px`
      // );

      // // if (this.magicModeEnabled && !this.listeningGridEvents) {
      // //   setTimeout(() => {
      this.gridstackBodyEventListeners();
      this.gridInitialized = true;

      // // }, 1500);
      // // }
      // // this.applyCustomColumnStyles(60);
    }
  }
  gridstackHeaderEventListeners() {
    if (this.magicModeEnabled && this.gridHeader) {
      this.listeningGridEvents = true;
      this.gridHeader.setStatic(false);

      this.gridHeader.opts.disableDrag = false;

      this.gridHeader.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        console.log('These are changed items', changedItems);
      });

      this.gridHeader.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode
        ) => {}
      );
      this.gridHeader.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          console.log('entered grid dragstart', event, el);

          let node: GridStackNode = el.gridstackNode || {};
          let newClassStyles = '';
          const newClassName = 'grid-stack-placeholder';
          newClassStyles =
            ALLOWED_PLACEHOLDER +
            `
            height: 32px !important;
          `;
          const styleElement = this.renderer.createElement('style');
          styleElement.innerHTML = `.graphicalBody > .${newClassName} { ${newClassStyles} }`;
          this.renderer.appendChild(this.gridHeader.el, styleElement);

          this.dynamicallyAddedStyle = styleElement;
          // this.commonService.setWidgetDragStart(event, el);
        }
      );
      this.gridHeader.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          // if (
          //   this.dynamicallyAddedStyle &&
          //   this.dynamicallyAddedStyle.parentNode === this.grid.el
          // ) {
          //   this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          //   this.dynamicallyAddedStyle = null; // Reset reference
          //   console.log('removed reorder placeholder');
          // }
        }
      );
    }
  }
  gridstackBodyEventListeners() {
    if (this.magicModeEnabled && this.gridBody) {
      setTimeout(() => {
        this.setBodyHeight();
      }, 0);

      this.listeningGridEvents = true;
      this.gridBody.setStatic(false);

      this.gridBody.opts.disableDrag = false;

      this.gridBody.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items?.forEach((item: GridStackNode) => {
          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        console.log('These are changed items', changedItems);
      });

      this.gridBody.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode
        ) => {}
      );
      this.gridBody.on('dragstart', (event: Event, el: GridItemHTMLElement) => {
        console.log('entered grid dragstart', event, el);

        let node: GridStackNode = el.gridstackNode || {};
        let newClassStyles = '';
        const newClassName = 'grid-stack-placeholder';
        newClassStyles =
          ALLOWED_PLACEHOLDER +
          `
            height: 32px !important;
          `;
        const styleElement = this.renderer.createElement('style');
        styleElement.innerHTML = `.graphicalBody > .${newClassName} { ${newClassStyles} }`;

        this.renderer.appendChild(this.gridBody.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;
        // this.commonService.setWidgetDragStart(event, el);
      });
      this.gridBody.on('dragstop', (event: Event, el: GridItemHTMLElement) => {
        // if (
        //   this.dynamicallyAddedStyle &&
        //   this.dynamicallyAddedStyle.parentNode === this.grid.el
        // ) {
        //   this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
        //   this.dynamicallyAddedStyle = null; // Reset reference
        //   console.log('removed reorder placeholder');
        // }
      });
    }
  }

  removeWidget(element: FieldInterface) {
    console.log('These are the info', element, this.widgetId, this.canvasId);
    if (
      element.resourceId == this.widgetId &&
      element.canvasId == this.canvasId
    ) {
      let widgetCardObject = structuredClone(this.policy);
      widgetCardObject['resourceId'] = this.widgetId;
      widgetCardObject['canvasId'] = this.canvasId;
      this.commonService.setWidgetDeleteListener(widgetCardObject);
    }
  }
  calculateHeight(heightPercentage: number, id: string): number {
    // Get the body element which has the chart/widget
    const bodyElement = document.getElementById(
      this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'rendererBody'
    );
    // const headerElement =document.getElementById(this.policy._id + 'header')
    // Get the widget element whose height has to be fixed.
    // console.log("$headerElement ",headerElement)
    const widgetElement = document.querySelector(`[widgetId="${id}"]`);
    // widgetElement?.setStyle('height', `${heightPercentage}%`);
    const cellHeight = 16;
    if (!bodyElement) {
      console.error('Element with ID "rendererBody" not found');
      return 0;
    }
    const bodyHeight = bodyElement.clientHeight;
    const newHeight = Math.floor((bodyHeight * heightPercentage) / 100);
    if (widgetElement) {
      //Apply styles to the widget
      this.renderer.setStyle(widgetElement, 'height', `${newHeight}px`);
    }

    return 1;
  }

  trackByFieldView(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.fieldviews_id;
  }

  connectWidgetSocket(widgetDetails: any) {
    if (widgetDetails.realtimeupdate) {
      if (
        widgetDetails.mathOperation === 'last' ||
        (widgetDetails.timeRange && widgetDetails.timeRange[1] === 'C_1_D_X')
      ) {
        const navbarPolicy = this.commonService.getNavbarPolicy();
        let source!: string;
        if (navbarPolicy['body']) {
          for (let id in navbarPolicy['body']) {
            if (id == widgetDetails.source) {
              source = navbarPolicy['body'][id]['key'] as string;
            }
          }
        }
        if (source) {
          this.roomId = source;
          this.socketConnected = this.commonService.getSocketConnected();
          if (!this.socketConnected) {
            this.socketConnected = this.socketService.connect(
              this.commonService,
              source
            );
            this.commonService.setSocketConnected(this.socketConnected);
          } else {
            this.socketService.joinRoom(source, this.socketConnected);
          }
        }
        console.log(
          'Widget details in connectWidgetSocket ',
          widgetDetails,
          ' navbar policy ',
          navbarPolicy,
          ' source ',
          source
        );
      }
    }
  }

  downloadFile(element: FieldInterface) {
    if (this.widgetInformation['_id'] === (element as any).widget_id) {
      const resourceId = element.resourceId;
      console.log(
        'Download File is here ',
        resourceId,
        ' recordByResourceId ',
        this.widgetInformation,
        ' element ',
        element
      );
      const recordByResourceId = this.widgetData.series.data.find(
        (d: any) => d._id === resourceId
      );
      // if(recordByResourceId){
      const url =
        recordByResourceId.faultimageurl != undefined
          ? recordByResourceId.faultimageurl
          : recordByResourceId.videourl != undefined
          ? recordByResourceId.videourl
          : null;
      if (url) {
        this._backendService.downloadFile(url).subscribe((blob) => {
          saveAs(
            blob,
            `${recordByResourceId.name}${recordByResourceId.ts}${url.slice(
              url.lastIndexOf('.')
            )}`
          );
        });
      } else {
        console.log('URL not present');
      }
      // }
    }
  }
}
