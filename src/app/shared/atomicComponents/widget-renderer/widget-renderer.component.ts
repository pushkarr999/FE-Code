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
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ALLOWED_PLACEHOLDER,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import {
  findObjectWithValRepresentation,
  insertOptionsAndDataIntoWidget,
  isNotPresent,
  showAPIStatus,
} from 'src/app/utilities/helpers';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';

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
  @ViewChild('rendererBody', { static: true }) widgetElement!: ElementRef;
  private observer!: IntersectionObserver;
  isLoading: boolean = true;
  isError: boolean = true;
  editMode!: boolean;
  readWidgetCalled: boolean = false;
  isUiBuilder: boolean = false;
  ctaListener!: Subscription;

  VAL_REPRESENTATION = VAL_REPRESENTATION;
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
  widgetInformation!: any;
  listeningGridEvents!: boolean;
  showIcon: boolean = true;
  isCard: boolean = false;
  cardElement!: FieldInterface;
  cardsLayout!: any;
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

  adjustCardLayout(layout: string, noOfParams: number): any {
    console.log('$adjustCardLayout ', layout);
    if (layout != undefined) {
      let layoutArray = this.parseInputString(layout);
      console.log(
        '$adjustCardLayout ',
        layoutArray,
        noOfParams,
        this.widgetInformation.name,
      );

      layoutArray.forEach((layoutRow: any, layoutRowIndex: any) => {
        let newLayoutRow: any = [];

        layoutRow.forEach((layoutCell: any, layoutCellIndex: number) => {
          if (this.hasNumberGreaterThan(layoutCell, noOfParams)) {
            console.log('$replacingWithDot', layoutCell);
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
        console.log(
          '$newLayoutRow ',
          newLayoutRow,
          this.widgetInformation.name,
        );
      });
      layoutArray = this.removeExcessDots(layoutArray);
      const newArea = this.reverseParseInputString(layoutArray);
      console.log('$newLayoutRow ', layoutArray, newArea);
      return newArea;
    } else {
      return null;
    }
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
    console.log('$remove excess dots ', input);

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
      innerArray.join(' '),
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
      this.policy._id + 'rendererBody',
    ) as HTMLElement;

    const bodyHeight = bodyElement.clientHeight;
    console.log(
      'setBodyHeight',
      bodyHeight,
      bodyHeight / 5,
      this.gridBody.getColumn(),
      this.gridBody.getRow(),
    );
    this.gridBody.cellHeight(bodyHeight / 5, true);
  }

  ngOnInit() {
    // setInterval(() => {
    //   this.dynamicLayoutIndex=Math.floor(Math.random() * 3)
    //   console.log('Math.floor(Math.random() * 3) ',this.dynamicLayoutIndex);
    // }, 10000)

    this.cardElement = findObjectWithValRepresentation(
      this.element.body,
      '1240',
      7,
      [],
    )[0];
    const allWidgetData = structuredClone(
      this.commonService.getWidgetInformation(),
    );
    console.log(
      'Body element in widget renderer',
      // (widgetInformation),
      this.policy._id,
      this.element.header,
    );

    this.widgetInformation = allWidgetData.find((widget: any) => {
      console.log('$widgetInfo ', widget.widgetCardId, this.policy._id);
      return widget.widgetCardId == this.policy._id;
    });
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
      this.policy.key as string,
    );
    console.log('Widget renderer init', this.element.header);
  }
  ngOnDestroy(): void {
    if (this.ctaListener) this.ctaListener?.unsubscribe();
    if (this.widgetDataSubscription) this.widgetDataSubscription.unsubscribe();
    this.observer.disconnect();
  }

  callReadWidget(matchingWidget: any) {
    console.log('$callReadWidget ', matchingWidget);

    const userCredentials = this.commonService.getUserCredentials();

    const readData: any = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      resourceId: matchingWidget?._id,
      fields: {},
    };

    readData.fields[matchingWidget['widgetField']['key']] = 1;

    let parameter = `[${matchingWidget?.parameters
      ?.map((item: any) => `'${item}'`)
      .join(',')}]`;
    let resourceId = `[${matchingWidget?.resourceId
      ?.map((item: any) => `'${item}'`)
      .join(',')}]`;
    console.log('TIme range parameter', matchingWidget?.timeRange);
    //!THESE KEYS ARE SUPPOSEDLY HARDCODED IN BACKEND AS WELL THAT IS WHY HARDCODING ON FRONTEND TOO
    readData.fields['query'] =
      `parameters in ${parameter} and resourceId in ${resourceId} and source eq '${matchingWidget?.source}' `;
    if (!isNotPresent(matchingWidget.timeRange)) {
      if (matchingWidget.timeRange[0] == 0) {
        readData.fields['query'] +=
          ` and timeRange in [${matchingWidget?.timeRange}]`;
      } else {
        readData.fields['query'] +=
          ` and timeRange in [${matchingWidget.timeRange[0]}, '${matchingWidget.timeRange[1]}', ${matchingWidget.timeRange[2]}]`;
      }
      // readData.fields['query'] +=
      //   ` and timeRange in [1, P_1_D_X, null]`;
    }
    if (!isNotPresent(matchingWidget?.mathOperation)) {
      readData.fields['query'] +=
        ` and mathOperation eq '${matchingWidget?.mathOperation}'`;
    }
    const currentDate = new Date();
    const timeZoneOffset = currentDate.getTimezoneOffset();
    readData.fields['query'] += ` and timeZone eq ${timeZoneOffset}`;
    console.log('Second Read Mock Payload', readData, matchingWidget);
    this.isError = false;

    if (
      matchingWidget.periodicInterval != undefined &&
      matchingWidget.periodicInterval != null &&
      matchingWidget.periodicInterval != 0
    ) {
      this.periodicReadWidget(readData, matchingWidget);
    } else {
      this._backendService.readWidget(readData).subscribe(
        (read) => {
          this.processReadWidget(read, matchingWidget);
        },
        (err) => {
          this.isLoading = false;
          this.isError = true;
          this.commonService.setWidgetOptions({}, this.widgetId);
        },
      );
    }
  }
  periodicReadWidget(readData: any, matchingWidget: any) {
    this.periodicCall(readData, matchingWidget.periodicInterval).subscribe(
      (data) => {
        console.log('$periodicCall output ', data, this.widgetInformation);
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
      },
    );
  }
  periodicCall(data: any, periodicInterval: number) {
    return this._backendService.periodicReadWidget(data, periodicInterval);
  }
  processReadWidget(read: any, matchingWidget: any) {
    // read=structuredClone(read);
    this.isLoading = false;
    console.log('$processReadWidget ');
    let options = read.body.result.data[this.policy.key];
    if (isNotPresent(options?.series)) {
      options = { ...options, series: { data: {} } };
    }
    console.log('$$ output of second read', read.body.result.data);
    this.widgetData = structuredClone(
      read.body.result.data[matchingWidget['widgetField']['key']],
    );
    console.log('$widgetDATA ', this.widgetData);
    if (
      this.widgetData &&
      this.widgetData?.theme &&
      this.widgetData?.theme?.area
    ) {
      this.widgetData.theme.area = this.adjustCardLayout(
        this.widgetData?.theme?.area,
        this.widgetData?.series?.data?.length,
      );
    }
    this.commonService.setWidgetOptions(this.widgetData, this.widgetId);
    this.renderOptions();
    console.log(
      'showIcon ',
      this.widgetInformation,
      this.widgetData?.series?.data,
    );
    if (
      this.widgetInformation.builderType === 2 &&
      this.widgetData?.series?.data?.length > 1
    ) {
      this.showIcon = false;
    }
    if (this.isUiBuilder) {
      console.log('$UIBUILder ', this.element.body, this.widgetData);
      const bodyIds = Object.keys(this.element.body);
      bodyIds.forEach((id: string) => {
        console.log('$setFVUALE ', this.element.body[id]);
        if (this.element.body[id].key == matchingWidget['widgetField']['key']) {
          this.element.body[id].fValue = this.widgetData.series.data;
          this.element.body[id]['1240'].fValue = this.widgetData.series.data;
        }
      });
    }
  }
  renderOptions() {
    console.log('$widgetOpts in rendrere ', this.widgetData);
    const headerElement = document.getElementById(this.policy._id + 'header');
    const bodyElement = document.getElementById(
      this.policy._id + 'rendererBody',
    );
    if (this.widgetData?.theme?.cardBodyColor) {
      this.renderer.setStyle(
        bodyElement,
        'background',
        `${this.widgetData.theme.cardBodyColor}`,
      );
    }
    if (this.widgetData?.theme?.cardHeaderColor) {
      this.renderer.setStyle(
        headerElement,
        'background',
        `${this.widgetData.theme.cardHeaderColor}`,
      );
    }
    this.isLoading = false;
    this.isError = false;
  }
  ctaFunctionCaller(element: FieldInterface) {
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;
        console.log('FUNCTION: ', functionName, element);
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
              this.isLoading = true;
              console.log(
                'widgetInformation ',
                this.widgetInformation._id,
                element['resourceId'],
              );
              this.callReadWidget(this.widgetInformation);
            }
            break;
          case 'callUpdateApi':
            this.updateApi(element);
            break;
        }
      }
    }
  }
  updateApi(element: any) {
    const userCredentials = this.commonService.getUserCredentials();
    const selectedElementDbConfig = this.commonService.getDbConfig();
    console.log(
      '$callingUPDATEAPI ',
      this.widgetInformation,
      this.widgetData,
      element,
    );

    const commands: any[] = [];
    let value = element.fValue;
    if (
      this.widgetData.parameterFields[0].valueType != 0 &&
      this.widgetData.parameterFields[0].valueOptions
    ) {
      console.log(
        '$valueTypeSTring ',
        this.widgetData.parameterFields[0].valueOptions,
      );
      if (element.fValue) {
        value = this.widgetData.parameterFields[0].valueOptions[1].key;
      } else {
        value = this.widgetData.parameterFields[0].valueOptions[0].key;
      }
    }
    this.widgetInformation?.resourceId?.forEach((resourceId: string) => {
      commands.push({
        _id: resourceId,
        [this.widgetData.parameterFields[0].key]: value,
      });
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
            'Update',
          ),
        );
      },
      (error) => {
        console.log('!! error from updateAPI', error);
        this.isLoading = false;

        if (this.isUiBuilder) {
          console.log('$UIBUILder ', this.element.body, this.widgetData);
          const bodyIds = Object.keys(this.element.body);
          bodyIds.forEach((id: string) => {
            console.log(
              '$setFVUALE ',
              this.element.body[id],
              structuredClone(this.widgetData.series.data),
            );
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
          showAPIStatus([], 'An error occured', 'Update'),
        );
      },
    );
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              console.log(
                '$lazyLoading Widget Renderer is visible in the viewport! ',
                this.widgetData,
                this.widgetInformation,
              );

              const options = this.commonService.getWidgetOptions(
                this.widgetId,
              );
              console.log(
                'WIDGETOPTION_ON_LOAD  ',
                options,
                this.widgetInformation,
              );
              if (this.widgetInformation.builderType === 2) {
                this.isCard = true;
              }
              if (this.widgetInformation.builderType === 3) {
                this.isUiBuilder = true;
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
          } else {
            console.log(
              '$lazyLoading Widget Renderer is out of the viewport! ',
              this.widgetData,
            );
          }
        });
      },
      {
        root: null, // Observe within the viewport
        threshold: 0.5, // Trigger if 10% of the element is visible
      },
    );
    console.log('$lazyLoading ', this.widgetElement);
    this.observer.observe(this.widgetElement.nativeElement);

    this.initializeGridStack();
    // setTimeout(() => {

    // }, 500);
  }
  toggleEditWidget(element: FieldInterface) {
    this.editMode = element.fValue;

    this.commonService.setCanvasState(
      this.policy.key as string,
      element.fValue,
    );
  }

  private initializeGridStack(): void {
    console.log('initializeGridStack ', this.element);

    let headerElement = document.getElementById(this.policy._id + 'header');

    console.log(
      'This is the gridstack initializeGridStack in widget',
      headerElement,
    );

    if (headerElement) {
      if (this.gridHeader) {
        this.gridHeader.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }
      console.log('This is the gridHeader initializeGridStack', headerElement);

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
      console.log(
        'Initializing gridstack initializeGridStack',
        this.gridHeader,
      );

      // // if (this.magicModeEnabled && !this.listeningGridEvents) {
      // //   setTimeout(() => {
      this.gridstackHeaderEventListeners();
      // // }, 1500);
      // // }
      // // this.applyCustomColumnStyles(60);
    }

    let bodyELement = document.getElementById(this.policy._id + 'body');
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
      console.log('Initializing gridstack initializeGridStack', this.gridBody);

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
      console.log('Listening to events in form');
      this.listeningGridEvents = true;
      this.gridHeader.setStatic(false);

      this.gridHeader.opts.disableDrag = false;

      this.gridHeader.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          console.log('This is change', item);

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
          newWidget: GridStackNode,
        ) => {},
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

          console.log('This is the grid', this.gridHeader.el);

          this.renderer.appendChild(this.gridHeader.el, styleElement);

          this.dynamicallyAddedStyle = styleElement;
          // this.commonService.setWidgetDragStart(event, el);
        },
      );
      this.gridHeader.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          console.log('entered dragstop placeholder');
          // if (
          //   this.dynamicallyAddedStyle &&
          //   this.dynamicallyAddedStyle.parentNode === this.grid.el
          // ) {
          //   this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          //   this.dynamicallyAddedStyle = null; // Reset reference
          //   console.log('removed reorder placeholder');
          // }
        },
      );
    }
  }
  gridstackBodyEventListeners() {
    if (this.magicModeEnabled && this.gridBody) {
      console.log('Listening to events in form');
      setTimeout(() => {
        this.setBodyHeight();
      }, 0);

      this.listeningGridEvents = true;
      this.gridBody.setStatic(false);

      this.gridBody.opts.disableDrag = false;

      this.gridBody.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          console.log('This is change', item);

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
          newWidget: GridStackNode,
        ) => {},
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

        console.log('This is the grid', this.gridBody.el);

        this.renderer.appendChild(this.gridBody.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;
        // this.commonService.setWidgetDragStart(event, el);
      });
      this.gridBody.on('dragstop', (event: Event, el: GridItemHTMLElement) => {
        console.log('entered dragstop placeholder');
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
      this.policy._id + 'rendererBody',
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
}
