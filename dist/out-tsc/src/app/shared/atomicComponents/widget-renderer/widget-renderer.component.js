import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { GridStack, } from 'gridstack';
import { filter, debounceTime } from 'rxjs';
import { ALLOWED_PLACEHOLDER, VAL_REPRESENTATION, REV_VAL_REPRESENTATION, REV_TYPE_ENUM, PREVIEW_FIELDS, } from 'src/app/utilities/constants/constants';
import { findObjectWithValRepresentation, getNewValuesForDifferingKeys, hasMatchingKeyGroup, isNotPresent, makeGridsterPolicy, mergeOldandNewValue, showAPIStatus, } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
import { saveAs } from 'file-saver';
let WidgetRendererComponent = class WidgetRendererComponent {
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
    constructor(commonService, renderer, _backendService, snackBar, socketService) {
        this.commonService = commonService;
        this.renderer = renderer;
        this._backendService = _backendService;
        this.snackBar = snackBar;
        this.socketService = socketService;
        this.viewMapId = '';
        this.isMagicModal = false;
        this.isLoading = true;
        this.isError = true;
        this.readWidgetCalled = false;
        this.isImageWidget = false;
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.REV_VAL_REPRESENTATION = REV_VAL_REPRESENTATION;
        this.magicModeEnabled = true;
        this.widgetId = '';
        this.showIcon = true;
        this.isCard = false;
        this.isUiBuilder = false;
        this.activePageNumber = 1;
    }
    getObjectValues(obj) {
        // return policy as array
        if (obj != undefined) {
            // console.log('Object values in widget renderer', Object.values(obj));
            return Object.values(obj);
        }
        else {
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
    adjustCardLayout(layout, noOfParams) {
        // console.log('$adjustCardLayout ', layout);
        if (layout != undefined) {
            let layoutArray = this.parseInputString(layout);
            layoutArray.forEach((layoutRow, layoutRowIndex) => {
                let newLayoutRow = [];
                layoutRow.forEach((layoutCell, layoutCellIndex) => {
                    if (this.hasNumberGreaterThan(layoutCell, noOfParams)) {
                        layoutCell = '.';
                    }
                    else if (layoutCell.includes('icon') &&
                        this.widgetData?.theme?.showIcon != true) {
                        layoutCell = '.';
                    }
                    newLayoutRow.push(layoutCell);
                });
                layoutArray[layoutRowIndex] = newLayoutRow;
            });
            if (this.widgetData?.theme?.showIcon === true) {
                if (layoutArray[0][0] != 'icon')
                    layoutArray[0].unshift('icon');
            }
            layoutArray = this.removeExcessDots(layoutArray);
            // Remove consecutive dots at the end
            layoutArray = this.removeTrailingDots(layoutArray);
            const newArea = this.reverseParseInputString(layoutArray);
            // console.log('$newLayoutRow ', layoutArray, newArea);
            return newArea;
        }
        else {
            return null;
        }
    }
    removeTrailingDots(layoutArray) {
        for (let i = layoutArray.length - 1; i >= 0; i--) {
            // Check if all elements in the row are dots
            const allDots = layoutArray[i].every((cell) => cell === '.');
            if (allDots) {
                layoutArray.pop(); // Remove the last row
            }
            else {
                break; // Stop when a row with non-dot elements is found
            }
        }
        return layoutArray;
    }
    removeExcessDots(input) {
        // First, we need to identify which columns have non-dot elements
        const columnsWithNonDot = new Set(); // To track columns that have non-dot elements
        // Identify columns with non-dot elements
        let removeIndex = [];
        input.forEach((row, idex) => {
            row.forEach((cell, index) => {
                if (cell !== '.') {
                    columnsWithNonDot.add(index); // Mark this column as having a non-dot element
                }
            });
            const RemoveRow = row.every((column) => {
                return column == '.';
            });
            if (RemoveRow) {
                removeIndex.push(idex);
            }
        });
        removeIndex.forEach((idex) => {
            input.splice(idex, 1);
        });
        // Now, process the layout and remove dots in columns that don't have non-dot elements
        return input.map((row) => {
            const newRow = [];
            row.forEach((cell, index) => {
                // Only add the dot if the column has non-dot elements
                if (cell !== '.' || columnsWithNonDot.has(index)) {
                    newRow.push(cell);
                }
            });
            return newRow;
        });
    }
    hasNumberGreaterThan(input, threshold) {
        // Extract numbers from the string using regex
        const matches = input.match(/\d+/g); // Finds all sequences of digits in the string
        if (!matches)
            return false; // Return false if no numbers are found
        // Check if any of the numbers is greater than the threshold
        return matches.some((num) => parseInt(num, 10) >= threshold);
    }
    parseInputString(input) {
        // Step 1: Match strings inside single quotes and store them as an array
        const matches = input.match(/'([^']+)'/g); // Finds all single-quoted substrings
        if (!matches)
            return []; // Return empty array if no matches found
        // Step 2: Remove quotes and split each substring into components
        const cleanedMatches = matches.map((match) => match.slice(1, -1)); // Remove single quotes
        const finalResult = cleanedMatches.map((subString) => subString.split(' ')); // Split into arrays
        return finalResult;
    }
    reverseParseInputString(parsedArray) {
        // Step 1: Combine the elements of each sub-array into a single string with spaces
        const combinedStrings = parsedArray.map((innerArray) => innerArray.join(' '));
        // Step 2: Add single quotes around each combined string
        const quotedStrings = combinedStrings.map((str) => `'${str}'`);
        // Step 3: Join all the quoted strings to form the final result
        const finalResult = quotedStrings.join('');
        return finalResult;
    }
    getClasses(key) {
        const area = this.widgetData?.theme?.area;
        const areaInArray = this.parseInputString(area);
        // console.log('$area', areaInArray);
        let isLastColumn = true;
        let isLastRow = true;
        const rowsLength = areaInArray.length;
        areaInArray.forEach((row, rowIndex) => {
            // console.log('$area key ',row ,key);
            const colLength = row.length;
            row.forEach((col, index) => {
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
        const bodyElement = document.getElementById(this.policy._id +
            (this.isMagicModal ? 'fullScreen' : '') +
            'rendererBody');
        const bodyHeight = bodyElement.clientHeight;
        this.gridBody.cellHeight(bodyHeight / 5, true);
    }
    ngOnInit() {
        if (this.isPreview) {
            this.previewWidgetListener = this.commonService
                .getPreviewWidgetListener()
                .subscribe((value) => {
                console.log('$previewSUbSCITPIOn removing ', value);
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
                        if (key.includes('graphType')) {
                            this.updateGraphType(key, value);
                        }
                        else if (key.includes('showBaseline')) {
                            this.updateShowBaseline(key, value);
                        }
                        else if (key.includes('baselineType')) {
                            this.updateBaselineType(key, value);
                        }
                        else if (key.includes('baselineValue')) {
                            this.updateBaselineValue(key, value);
                        }
                        // Updating the theme and widget data with the modified value
                        this.widgetData.theme = { ...this.widgetData.theme, ...value };
                        this.widgetData = { ...this.widgetData, ...value };
                        // Adjusting the card layout if applicable
                        this.widgetData.theme.area = this.adjustCardLayout(this.widgetData?.theme?.area, this.widgetData?.series?.data?.length);
                    }
                    // Checking if the key is in the BE (Back-End) fields
                    else if (PREVIEW_FIELDS.BE.includes(key)) {
                        // Updating the widget information for the BE field
                        this.widgetInformation[key] = value[key];
                        // Getting the global form value from the common service
                        const globalValue = this.commonService.getGlobalFormValue();
                        // Merging old and new values from global form
                        let latestValue = structuredClone(this.widgetData);
                        latestValue = {
                            ...latestValue,
                            ...mergeOldandNewValue(globalValue.oldValue, globalValue.newValue),
                        };
                        console.log('$valuekeys ', key, latestValue, PREVIEW_FIELDS.BE_DEPENDENT[key]);
                        // Checking if the BE field's value matches any dependent key group
                        if (hasMatchingKeyGroup(latestValue, PREVIEW_FIELDS.BE_DEPENDENT[key])) {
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
        }
        console.log('init of widget rendererer', this.policy, this.element, this.viewMapId, this.canvasId);
        const allWidgetData = structuredClone(this.commonService.getWidgetInformation());
        console.log('allWidgetData', allWidgetData, this.policy._id, this.cardElement);
        if (!this.isPreview) {
            // this.widgetInformation = allWidgetData?.find((widget: any) => {
            //   // console.log('$widgetInfo ', widget.widgetCardId, this.policy._id);
            //   return widget.widgetCardId == this.policy._id;
            // });
            this.widgetInformation = allWidgetData[this.policy._id];
        }
        console.log('$widgetInformation ', this.widgetInformation);
        this.widgetId = this.widgetInformation?._id;
        this.widgetDataSubscription = this.commonService
            .getWidgetDataSubscription()
            .subscribe((data) => {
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
            .subscribe((ctaData) => {
            if (ctaData.cta) {
                if (ctaData.cta['click']?.type == 0) {
                    this.ctaFunctionCaller(ctaData);
                }
            }
        });
        this.editMode = this.commonService.getCanvasState(this.policy.key);
        this.socketDataListener = this.socketService
            .getEmitDataListener()
            .pipe(filter((data) => {
            return this.widgetInformation.realtimeupdate
                ? this.widgetInformation.mathOperation === 'last' ||
                    (this.widgetInformation.timeRange &&
                        this.widgetInformation.timeRange[1] === 'C_1_D_X')
                : false;
        }))
            .subscribe((data) => {
            console.log('Socket data listener is here ', data, ' element ', this.element, ' widgetData ', this.widgetData, ' parameterFields ', this.parameterFields);
            // if(this.parameterFields){
            // let parameterExists: any = {}
            // for(let parameterField of this.parameterFields){
            //   if(data[parameterField['key']]){
            //     parameterExists[parameterField['key']] = data[parameterField['key']]
            //   }
            // }
            if (this.widgetInformation.key === 'card' ||
                this.widgetInformation.key === 'digitaltwin') {
                if (this.widgetInformation.resourceId.includes(data._id)) {
                    const dataKey = Object.keys(data);
                    const exisitingData = this.widgetData.series.data;
                    for (let dK of dataKey) {
                        const keyIndex = exisitingData.findIndex((existData) => dK === existData.key);
                        console.log('Socket data listener is here keyIndex ', keyIndex, ' widgetData on index ', this.widgetData.series.data[keyIndex]);
                        function formatDateFromEpoch(epoch) {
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
            }
            else if (this.widgetInformation.key === 'image') {
                const dataKey = Object.keys(data);
                const parameterIndex = this.parameterFields.findIndex((parameterField) => dataKey.includes(parameterField.key));
                if (parameterIndex != -1) {
                    this.widgetData.series.data.push({
                        ...data,
                        createdAt: data._time,
                    });
                    this.widgetData.series.data.sort((a, b) => b.createdAt - a.createdAt);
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
            // console.log('Page Listener Subscription ', page_data);
            // if (page_data.group.widget_id === this.widgetInformation['_id']) {
            //   this.activePageNumber = page_data.page;
            //   this.callReadWidget(this.widgetInformation);
            // }
        });
    }
    updateGraphType(key, value) {
        if (!key.startsWith('graphType'))
            return;
        const index = parseInt(key.replace('graphType', '')) - 1;
        if (isNaN(index) || index < 0)
            return;
        const graphType = value[key];
        // Ensure the series index exists
        if (!this.widgetData.series[index]) {
            this.widgetData.series[index] = { data: [] }; // Initialize if missing
        }
        if (graphType === 'area') {
            this.widgetData.series[index].type = 'line';
            this.widgetData.series[index].areaStyle = {};
        }
        else {
            console.log(`Removing areaStyle from series ${index + 1}`);
            this.widgetData.series[index].type = graphType;
            delete this.widgetData.series[index].areaStyle;
        }
    }
    updateShowBaseline(key, value) {
        if (!key.startsWith('showBaseline'))
            return;
        const index = parseInt(key.replace('showBaseline', '')) - 1;
        if (isNaN(index) || index < 0)
            return;
        const globalFormValue = this.commonService.getGlobalFormValue();
        const differingValue = getNewValuesForDifferingKeys(globalFormValue.oldValue, globalFormValue.newValue);
        const differingValueKeys = Object.keys(differingValue);
        const latestValue = mergeOldandNewValue(globalFormValue.oldValue, globalFormValue.newValue);
        const showBaseline = value[`showBaseline${index + 1}`] ?? false;
        const marklineType = latestValue[`baselineType${index + 1}`] ?? 'average';
        // Ensure the series index exists
        if (!this.widgetData.series[index]) {
            this.widgetData.series[index] = { data: [] };
        }
        if (showBaseline) {
            this.widgetData.series[index].markLine = {
                data: [{ type: marklineType, name: 'MarkLine' }],
            };
        }
        else {
            delete this.widgetData.series[index].markLine;
        }
    }
    updateBaselineValue(key, value) {
        if (!key.startsWith('baselineValue'))
            return;
        console.log('$baseLIneTYpe ', key);
        const index = parseInt(key.replace('baselineValue', '')) - 1;
        if (isNaN(index) || index < 0)
            return;
        const globalFormValue = this.commonService.getGlobalFormValue();
        const differingValue = getNewValuesForDifferingKeys(globalFormValue.oldValue, globalFormValue.newValue);
        const differingValueKeys = Object.keys(differingValue);
        const latestValue = mergeOldandNewValue(globalFormValue.oldValue, globalFormValue.newValue);
        const showBaseline = latestValue[`showBaseline${index + 1}`] ?? false;
        const marklineType = latestValue[`baselineType${index + 1}`] ?? 'average';
        const fixed = value[`baselineValue${index + 1}`] ?? 0;
        // Ensure the series index exists
        if (!this.widgetData.series[index]) {
            this.widgetData.series[index] = { data: [] };
        }
        console.log('$baseLIneTYpe ', marklineType);
        if (showBaseline && marklineType == 'fixedvalue') {
            this.widgetData.series[index].markLine = {
                data: [{ yAxis: fixed }],
            };
        }
        else if (showBaseline) {
            this.widgetData.series[index].markLine = {
                data: [{ type: marklineType, name: 'MarkLine' }],
            };
        }
        else {
            delete this.widgetData.series[index].markLine;
        }
    }
    updateBaselineType(key, value) {
        if (!key.startsWith('baselineType'))
            return;
        console.log('$baseLIneTYpe ', key);
        const index = parseInt(key.replace('baselineType', '')) - 1;
        if (isNaN(index) || index < 0)
            return;
        const globalFormValue = this.commonService.getGlobalFormValue();
        const differingValue = getNewValuesForDifferingKeys(globalFormValue.oldValue, globalFormValue.newValue);
        const differingValueKeys = Object.keys(differingValue);
        const latestValue = mergeOldandNewValue(globalFormValue.oldValue, globalFormValue.newValue);
        const showBaseline = latestValue[`showBaseline${index + 1}`] ?? false;
        const marklineType = value[`baselineType${index + 1}`] ?? 'average';
        // Ensure the series index exists
        if (!this.widgetData.series[index]) {
            this.widgetData.series[index] = { data: [] };
        }
        console.log('$baseLIneTYpe ', marklineType);
        if (showBaseline && marklineType == 'fixedvalue') {
            this.widgetData.series[index].markLine = {
                data: [{ yAxis: latestValue[`baselineValue${index + 1}`] || 0 }],
            };
        }
        else if (showBaseline) {
            this.widgetData.series[index].markLine = {
                data: [{ type: marklineType, name: 'MarkLine' }],
            };
        }
        else {
            delete this.widgetData.series[index].markLine;
        }
    }
    ngOnDestroy() {
        if (this.ctaListener)
            this.ctaListener?.unsubscribe();
        if (this.widgetDataSubscription)
            this.widgetDataSubscription.unsubscribe();
        if (this.socketDataListener)
            this.socketDataListener.unsubscribe();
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
    callReadWidget(matchingWidget) {
        console.log('$callReadWidget ', matchingWidget);
        const userCredentials = this.commonService.getUserCredentials();
        const readData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            widgetId: matchingWidget?._id !== 'readResource' &&
                matchingWidget?._id !== 'addResource'
                ? matchingWidget?._id
                : undefined,
            // fields: {},
            widgetTypeId: matchingWidget?._id == 'readResource' ||
                matchingWidget?._id == 'addResource'
                ? matchingWidget.type
                : undefined,
            timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            viewmapId: this.viewMapId,
        };
        if (matchingWidget?.timeRangeChanged) {
            readData.data = {};
            if (matchingWidget.timeRange[0] == 0) {
                readData.data['timeRange'] = matchingWidget?.timeRange;
            }
            else {
                readData.data['timeRange'] = [
                    matchingWidget.timeRange[0],
                    matchingWidget.timeRange[1],
                    matchingWidget.timeRange[2],
                ];
            }
        }
        if (matchingWidget?.preview) {
            readData.data = {};
            PREVIEW_FIELDS.BE.forEach((key) => {
                readData.data[key] = matchingWidget[key];
            });
        }
        this.isError = false;
        console.log('matchingWidget ', matchingWidget);
        // if (
        //   matchingWidget?.periodicInterval != undefined &&
        //   matchingWidget?.periodicInterval != null &&
        //   matchingWidget?.periodicInterval != 0 &&
        //   !this.isPreview
        // ) {
        //   this.periodicReadWidget(readData, matchingWidget);
        // } else {
        this._backendService.readWidget(readData).subscribe((read) => {
            console.log('redada ', read);
            //Connect Socket
            // setTimeout(() => {
            this.processReadWidget(read, matchingWidget);
            // }, 5000);
            // this.connectWidgetSocket(matchingWidget);
            console.log('$cALLPERIODIC ', read.body.result.widgetData?.periodicInterval);
            if (read.body.result.widgetData?.periodicInterval != undefined &&
                read.body.result.widgetData?.periodicInterval != null &&
                read.body.result.widgetData?.periodicInterval != 0 &&
                !this.isPreview) {
                console.log('$cALLPERIODIC ', this.isPreview);
                setTimeout(() => {
                    this.periodicReadWidget(readData, read.body.result.widgetData);
                }, read.body.result.widgetData.periodicInterval * 1000);
            }
        }, (err) => {
            this.isLoading = false;
            this.isError = true;
            this.commonService.setWidgetOptions({}, this.widgetId);
        });
        // }
    }
    periodicReadWidget(readData, matchingWidget) {
        this.periodicCall(readData, matchingWidget?.periodicInterval).subscribe((data) => {
            console.log('$periodicCall output ', data, this.widgetInformation);
            this.isError = false;
            this.processReadWidget(data, matchingWidget);
        }, (err) => {
            this.isLoading = false;
            this.isError = true;
            this.commonService.setWidgetOptions({}, this.widgetId);
        });
    }
    periodicCall(data, periodicInterval) {
        return this._backendService.periodicReadWidget(data, periodicInterval);
    }
    calculateBuilder() {
        console.log('$calcylate Builder ', this.widgetInformation);
        if (this.widgetInformation?.builderType == 2 ||
            this.widgetInformation?.buildertype == 2) {
            this.isCard = true;
        }
        else if (this.widgetInformation?.builderType === 3 ||
            this.widgetInformation?.buildertype == 3) {
            this.isUiBuilder = true;
        }
        else if (this.widgetInformation?.builderType === 4 ||
            this.widgetInformation?.buildertype == 4) {
            this.isImageWidget = true;
        }
    }
    processReadWidget(read, matchingWidget) {
        this.widgetInformation = {
            ...read.body.result,
            ...read.body.result.widgetData,
            ...this.widgetInformation,
        };
        if (!this.isPreview) {
            this.commonService.updateWidgetInformation({
                ...this.widgetInformation,
                _id: this.policy._id,
            });
        }
        this.calculateBuilder();
        // read=structuredClone(read);
        if (this.isCard) {
            makeGridsterPolicy(this.element.header, structuredClone(read.body.result.fields), structuredClone(this.widgetInformation.fieldViews), this.widgetInformation, 
            // read.body.result.data,
            0, 0, 0, this.commonService, null, null, null, 'widgetHeader');
            makeGridsterPolicy(this.element.body, structuredClone(read.body.result.fields), structuredClone(this.widgetInformation.fieldViews), 
            // { cardIconV2: 'users' },
            this.widgetInformation, 
            // read.body.result.data,
            0, 0, 0, this.commonService, null, null, null, 'widgetBody');
            this.cardElement = findObjectWithValRepresentation(this.element.body, '1240', 52, [])[0];
        }
        let options = read.body.result.data[this.policy.key];
        if (isNotPresent(options?.series)) {
            options = { ...options, series: { data: {} } };
        }
        let widgetFieldKey = '';
        read.body.result.fields.forEach((field) => {
            if (field.fType == 109) {
                widgetFieldKey = field.key;
            }
        });
        // console.log('$$ output of second read', read.body.result.data);
        this.widgetData = structuredClone(read.body.result.data[matchingWidget['widgetField']
            ? matchingWidget['widgetField']['key']
            : widgetFieldKey]);
        this.widgetData = { ...this.widgetData, ...read.body.result.widgetData };
        // console.log('$widgetDATA ', this.widgetData);
        if (this.widgetData &&
            this.widgetData?.theme &&
            this.widgetData?.theme?.area) {
            this.widgetData.theme.area = this.adjustCardLayout(this.widgetData?.theme?.area, this.widgetData?.series?.data?.length);
        }
        this.commonService.setWidgetOptions(this.widgetData, this.widgetId);
        this.renderOptions();
        if (this.widgetInformation.builderType === 2 &&
            this.widgetData?.series?.data?.length > 1) {
            this.showIcon = false;
        }
        if (this.widgetData.parameterFields) {
            this.parameterFields = this.widgetData.parameterFields;
        }
        if (this.isUiBuilder) {
            // console.log('$UIBUILder ', this.element.body, this.widgetData);
            const headerIds = Object.keys(this.element.header);
            headerIds.forEach((id) => {
                if (this.element.header[id].key === 'tablePaginator' &&
                    this.element.header[id].fType === REV_TYPE_ENUM['COUNT']) {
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
            bodyIds.forEach((id) => {
                // console.log('$setFVUALE ', this.element.body[id]);
                if (this.element.body[id].key == matchingWidget['widgetField']['key']) {
                    this.element.body[id].widget_id = matchingWidget['_id'];
                    this.element.body[id].fValue = structuredClone(this.widgetData?.series?.data);
                    this.element.body[id]['1240'].fValue = structuredClone(this.widgetData?.series?.data);
                }
            });
        }
        // this.isLoading = false;
    }
    renderOptions() {
        const headerElement = document.getElementById(this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'header');
        const bodyElement = document.getElementById(this.policy._id +
            (this.isMagicModal ? 'fullScreen' : '') +
            'rendererBody');
        if (this.widgetData?.theme?.cardBodyColor && this.renderer) {
            this.renderer.setStyle(bodyElement, 'background', `${this.widgetData.theme.cardBodyColor}`);
        }
        if (this.widgetData?.theme?.cardHeaderColor &&
            !this.isPreview &&
            this.renderer) {
            this.renderer.setStyle(headerElement, 'background', `${this.widgetData.theme.cardHeaderColor}`);
        }
        // setTimeout(() => {
        this.isLoading = false;
        // }, 10000);
        this.isError = false;
    }
    ctaFunctionCaller(element) {
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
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
    updateApi(element) {
        const userCredentials = this.commonService.getUserCredentials();
        const selectedElementDbConfig = this.commonService.getDbConfig();
        const commands = [];
        let value = element.fValue;
        console.log('widgetData ', structuredClone(this.widgetData), structuredClone(this.widgetInformation));
        if (this.widgetData.parameterFields &&
            this.widgetData.parameterFields[0].valueType != 0 &&
            this.widgetData.parameterFields[0].valueOptions) {
            if (element.fValue) {
                value = this.widgetData.parameterFields[0].valueOptions[1].key;
            }
            else {
                value = this.widgetData.parameterFields[0].valueOptions[0].key;
            }
        }
        this.widgetInformation?.resourceId?.forEach((resourceId) => {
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
        const updateData = {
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
        this._backendService.updateAPI(updateData).subscribe((result) => {
            console.log('UPDATE API RESULTS ', result);
            this.isLoading = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
        }, (error) => {
            console.log('!! error from updateAPI', error);
            this.isLoading = false;
            if (this.isUiBuilder) {
                const bodyIds = Object.keys(this.element.body);
                bodyIds.forEach((id) => {
                    if (this.element.body[id].key ==
                        this.widgetInformation['widgetField']['key']) {
                        this.element.body[id].fValue = !element.fValue;
                        this.element.body[id]['1240'].fValue = !element.fValue;
                        // this.element.body=structuredClone(this.element.body)
                    }
                });
            }
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'An error occured', 'Update'));
        });
    }
    ngAfterViewInit() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        const options = this.commonService.getWidgetOptions(this.widgetId);
                        console.log('Widget information is here ', this.widgetInformation);
                        // this.calculateBuilder();
                        if (isNotPresent(options)) {
                            // this.isLoading=true
                            // this.isError = true;
                            this.callReadWidget(this.widgetInformation);
                            // this.periodicReadWidget(this.widgetInformation)
                        }
                        else if (Object.keys(options || {}).length == 0) {
                            this.widgetData = {};
                            this.isError = true;
                            this.isLoading = false;
                        }
                        else {
                            this.isLoading = false;
                            this.widgetData = options;
                            if (this.widgetInformation.builderType === 2 &&
                                this.widgetData.series.data.length > 1) {
                                this.showIcon = false;
                            }
                            this.renderOptions();
                            this.calculateBuilder();
                            if (this.isCard) {
                                makeGridsterPolicy(this.element.body, structuredClone(this.widgetInformation.fields), structuredClone(this.widgetInformation.fieldViews), 
                                // { cardIconV2: 'users' },
                                this.widgetInformation, 
                                // read.body.result.data,
                                0, 0, 0, this.commonService, null, null, null, 'widgetBody');
                                this.cardElement = findObjectWithValRepresentation(this.element.body, '1240', 52, [])[0];
                                console.log('$cardEleemtnt ', this.cardElement);
                            }
                        }
                    }, 1000);
                }
            });
        }, {
            root: null, // Observe within the viewport
            threshold: 0.1, // Trigger if 10% of the element is visible
        });
        this.observer.observe(this.widgetElement.nativeElement);
        this.initializeGridStack();
        // setTimeout(() => {
        // }, 500);
    }
    toggleEditWidget(element) {
        this.editMode = element.fValue;
        this.commonService.setCanvasState(this.policy.key, element.fValue);
    }
    initializeGridStack() {
        console.log('initializeGridStack ', this.element);
        let headerElement = document.getElementById(this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'header');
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
        let bodyELement = document.getElementById(this.policy._id + (this.isMagicModal ? 'fullScreen' : '') + 'body');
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
                    handles: ' se',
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
            this.gridHeader.on('change', (event, items) => {
                let changedItems = {};
                items.forEach((item) => {
                    let node = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
                    let contentElement = item.el?.querySelector('.grid-stack-content');
                    let id = contentElement
                        ? contentElement.id.substring(0, 8)
                        : '';
                    changedItems[id] = node;
                });
                console.log('These are changed items', changedItems);
            });
            this.gridHeader.on('dropped', (event, previousWidget, newWidget) => { });
            this.gridHeader.on('dragstart', (event, el) => {
                console.log('entered grid dragstart', event, el);
                let node = el.gridstackNode || {};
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
            });
            this.gridHeader.on('dragstop', (event, el) => {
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
    gridstackBodyEventListeners() {
        if (this.magicModeEnabled && this.gridBody) {
            setTimeout(() => {
                this.setBodyHeight();
            }, 0);
            this.listeningGridEvents = true;
            this.gridBody.setStatic(false);
            this.gridBody.opts.disableDrag = false;
            this.gridBody.on('change', (event, items) => {
                let changedItems = {};
                items?.forEach((item) => {
                    let node = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
                    let contentElement = item.el?.querySelector('.grid-stack-content');
                    let id = contentElement
                        ? contentElement.id.substring(0, 8)
                        : '';
                    changedItems[id] = node;
                });
                console.log('These are changed items', changedItems);
            });
            this.gridBody.on('dropped', (event, previousWidget, newWidget) => { });
            this.gridBody.on('dragstart', (event, el) => {
                console.log('entered grid dragstart', event, el);
                let node = el.gridstackNode || {};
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
            this.gridBody.on('dragstop', (event, el) => {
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
    removeWidget(element) {
        console.log('These are the info', element, this.widgetId, this.canvasId);
        if (element.resourceId == this.widgetId &&
            element.canvasId == this.canvasId) {
            let widgetCardObject = structuredClone(this.policy);
            widgetCardObject['resourceId'] = this.widgetId;
            widgetCardObject['canvasId'] = this.canvasId;
            this.commonService.setWidgetDeleteListener(widgetCardObject);
        }
    }
    calculateHeight(heightPercentage, id) {
        // Get the body element which has the chart/widget
        const bodyElement = document.getElementById(this.policy._id +
            (this.isMagicModal ? 'fullScreen' : '') +
            'rendererBody');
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
    trackByFieldView(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.fieldviews_id;
    }
    connectWidgetSocket(widgetDetails) {
        if (widgetDetails.realtimeupdate) {
            if (widgetDetails.mathOperation === 'last' ||
                (widgetDetails.timeRange && widgetDetails.timeRange[1] === 'C_1_D_X')) {
                const navbarPolicy = this.commonService.getNavbarPolicy();
                let source;
                if (navbarPolicy['body']) {
                    for (let id in navbarPolicy['body']) {
                        if (id == widgetDetails.source) {
                            source = navbarPolicy['body'][id]['key'];
                        }
                    }
                }
                if (source) {
                    this.roomId = source;
                    this.socketConnected = this.commonService.getSocketConnected();
                    if (!this.socketConnected) {
                        this.socketConnected = this.socketService.connect(this.commonService, source);
                        this.commonService.setSocketConnected(this.socketConnected);
                    }
                    else {
                        this.socketService.joinRoom(source, this.socketConnected);
                    }
                }
                console.log('Widget details in connectWidgetSocket ', widgetDetails, ' navbar policy ', navbarPolicy, ' source ', source);
            }
        }
    }
    downloadFile(element) {
        if (this.widgetInformation['_id'] === element.widget_id) {
            const resourceId = element.resourceId;
            console.log('Download File is here ', resourceId, ' recordByResourceId ', this.widgetInformation, ' element ', element);
            const recordByResourceId = this.widgetData.series.data.find((d) => d._id === resourceId);
            // if(recordByResourceId){
            const url = recordByResourceId.faultimageurl != undefined
                ? recordByResourceId.faultimageurl
                : recordByResourceId.videourl != undefined
                    ? recordByResourceId.videourl
                    : null;
            if (url) {
                this._backendService.downloadFile(url).subscribe((blob) => {
                    saveAs(blob, `${recordByResourceId.name}${recordByResourceId.ts}${url.slice(url.lastIndexOf('.'))}`);
                });
            }
            else {
                console.log('URL not present');
            }
            // }
        }
    }
};
__decorate([
    Input()
], WidgetRendererComponent.prototype, "element", void 0);
__decorate([
    Input()
], WidgetRendererComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], WidgetRendererComponent.prototype, "policy", void 0);
__decorate([
    Input()
], WidgetRendererComponent.prototype, "canvasId", void 0);
__decorate([
    Input()
], WidgetRendererComponent.prototype, "isMagicModal", void 0);
__decorate([
    ViewChild('rendererBody', { static: true })
], WidgetRendererComponent.prototype, "widgetElement", void 0);
__decorate([
    Input()
], WidgetRendererComponent.prototype, "isPreview", void 0);
__decorate([
    Input()
], WidgetRendererComponent.prototype, "widgetInformation", void 0);
WidgetRendererComponent = __decorate([
    Component({
        selector: 'app-widget-renderer',
        templateUrl: './widget-renderer.component.html',
        styleUrls: ['./widget-renderer.component.scss'],
    })
], WidgetRendererComponent);
export { WidgetRendererComponent };
//# sourceMappingURL=widget-renderer.component.js.map