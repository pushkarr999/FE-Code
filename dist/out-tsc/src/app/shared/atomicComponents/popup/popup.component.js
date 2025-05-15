import { __decorate, __param } from "tslib";
import { Component, Inject, ViewChild, } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DisplayGrid, GridType, CompactType, } from 'angular-gridster2';
import { REV_VAL_REPRESENTATION, } from 'src/app/utilities/constants/constants';
import { isNotPresent, showAPIStatus } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
let PopupComponent = class PopupComponent {
    constructor(elementData, dialogRef, snackBar, commonService, backendService, socketService) {
        this.elementData = elementData;
        this.dialogRef = dialogRef;
        this.snackBar = snackBar;
        this.commonService = commonService;
        this.backendService = backendService;
        this.socketService = socketService;
        this.noOfColumns = 30;
        this.fixedRowHeight = 16;
        this.headerFooterRowHeight = 40;
        this.magicModeEnabled = false;
        this.inMagicModal = this.elementData.inMagicModal;
        this.inputValue = this.elementData.theme;
        this.currentInputValue = structuredClone(this.inputValue);
        // title = this.elementData?.selectedElement?.name && this.elementData.key=="Change theme"?this.elementData?.selectedElement?.name + ' Theme':this.elementData?.selectedElement?.name?this.elementData?.selectedElement?.name:this.elementData?.key
        this.title = '';
        this.buttonLabel = this.elementData.buttonLabel;
        this.buttonIcon = this.elementData.buttonIcon;
        this.bodyPolicy = this.elementData.modalPolicy;
        this.headerPolicy = {
            layout: {
                x: 2,
                y: 2,
                rows: 20,
                cols: 20,
            },
            theme: {
                color: 'white !important',
                'font-weight': '600',
                cursor: 'default',
            },
            visible: {
                isVisible: true,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            valRepresentation: 28,
            fIcon: 'edit theme',
            name: this.title,
            cta: {
                click: {
                    type: 1,
                    detail: {
                        url: '',
                        view: '',
                        data: {
                            params: {
                                collection: '',
                            },
                        },
                    },
                },
            },
            visibility: 1,
            edit: { isEditable: true },
            key: 'devices',
            _id: '00000303',
            fieldviews_id: '00001303',
            stroke: false,
            // TEXT2: {
            //   valRepresentation: 0,
            //   visible: {
            //     isVisible: true,
            //   },
            //   layout: {
            //     x: 0,
            //     y: 0,
            //     rows: 1,
            //     cols: 2,
            //   },
            //   label: 'Text',
            //   key: 'Text123',
            //   theme: {
            //     display: 'flex',
            //     'align-items': 'center',
            //     height: '100%',
            //   },
            // },
            // "close": {
            //   valRepresentation: 7,
            //   isVisible: {
            //     '1400': true
            //   },
            //   fValue:'modalcross',
            //   layout:{
            //     x:8,
            //     y:0,
            //     rows:1,
            //     cols:2
            //   },
            //   key: 'close'
            //    }
        };
        this.headerPolicyUC = {
            layout: {
                x: 2,
                y: 2,
                rows: 20,
                cols: 20,
            },
            theme: {
                color: '#354669 !important',
                'font-weight': '600',
                cursor: 'default',
            },
            visible: {
                isVisible: true,
                condition: {
                    dependentField: [],
                    expr: '',
                },
            },
            valRepresentation: 28,
            fIcon: 'edit theme',
            name: this.title,
            cta: {
                click: {
                    type: 1,
                    detail: {
                        url: '',
                        view: '',
                        data: {
                            params: {
                                collection: '',
                            },
                        },
                    },
                },
            },
            '1240': { isVisible: true },
            visibility: 1,
            edit: { isEditable: true },
            key: 'devices',
            _id: '00000303',
            fieldviews_id: '00001303',
            stroke: false,
            // TEXT2: {
            //   valRepresentation: 0,
            //   visible: {
            //     isVisible: true,
            //   },
            //   layout: {
            //     x: 0,
            //     y: 0,
            //     rows: 1,
            //     cols: 2,
            //   },
            //   label: 'Text',
            //   key: 'Text123',
            //   theme: {
            //     display: 'flex',
            //     'align-items': 'center',
            //     height: '100%',
            //   },
            // },
            // "close": {
            //   valRepresentation: 7,
            //   isVisible: {
            //     '1400': true
            //   },
            //   fValue:'modalcross',
            //   layout:{
            //     x:8,
            //     y:0,
            //     rows:1,
            //     cols:2
            //   },
            //   key: 'close'
            //    }
        };
        this.closePolicy = {
            theme: {
                color: '#6C757D',
                '--button-background-color': '#EAF1F8',
                '--button-hover-color': '#DEE2E6',
                '--button-click-color': '#CED4DA',
                '--button-disabled-color': '#636363',
            },
            // theme: {
            //   'background-color': '#282B2E',
            //   color: 'red',
            //   'margin-right': '1rem',
            // },
            valRepresentation: 2,
            fIcon: 'modalcross',
            name: '',
            visibility: 1,
            edit: { isEditable: true },
            stroke: false,
            elementType: 11,
        };
        this.closePolicyUC = {
            '1240': {
                theme: {
                    color: '#6C757D',
                    '--button-background-color': '#EAF1F8',
                    '--button-hover-color': '#DEE2E6',
                    '--button-click-color': '#CED4DA',
                    '--button-disabled-color': '#636363',
                },
                // theme: {
                //   'background-color': '#282B2E',
                //   color: 'red',
                //   'margin-right': '1rem',
                // },
                valRepresentation: 2,
                fIcon: 'modalcross',
                name: '',
                visibility: 1,
                edit: { isEditable: true },
                stroke: false,
                elementType: 11,
            },
            edit: { isEditable: true },
            name: '',
        };
        this.footerPolicy = {
            edit: { isEditable: true },
            key: 'reportsSidebarLink',
            _id: '00000302',
            fieldviews_id: '00001302',
            name: this.buttonLabel,
            '1240': {
                layout: {
                    x: 0,
                    y: 4,
                    rows: 2,
                    cols: 1,
                },
                theme: this.elementData.buttonStyle,
                // theme: {
                //   'background-color': '#282B2E',
                //   color: 'red',
                //   'margin-right': '1rem',
                // },
                isVisible: true,
                visible: {
                    isVisible: true,
                    condition: {
                        dependentField: [],
                        expr: '',
                    },
                },
                valRepresentation: 2,
                fIcon: this.buttonIcon,
                name: this.buttonLabel,
                cta: {
                    click: {
                        type: 0,
                        detail: {
                            url: '',
                            view: '',
                        },
                    },
                },
                visibility: 1,
                edit: { isEditable: true },
                key: 'reportsSidebarLink',
                _id: '00000302',
                fieldviews_id: '00001302',
                stroke: false,
            },
        };
        this.headerAndFooterGridsterOptions = {
            gridType: GridType.Fixed,
            compactType: CompactType.None,
            margin: 0,
            outerMargin: true,
            outerMarginTop: null,
            outerMarginRight: null,
            outerMarginBottom: null,
            outerMarginLeft: null,
            useTransformPositioning: true,
            mobileBreakpoint: 2,
            minCols: this.noOfColumns,
            maxCols: this.noOfColumns,
            minRows: 1,
            maxRows: 1,
            maxItemCols: this.noOfColumns,
            minItemCols: 1,
            maxItemRows: 100,
            minItemRows: 1,
            maxItemArea: 50000,
            minItemArea: 1,
            defaultItemCols: 1,
            defaultItemRows: 1,
            fixedRowHeight: this.headerFooterRowHeight,
            fixedColWidth: 10,
            keepFixedHeightInMobile: false,
            keepFixedWidthInMobile: false,
            scrollSensitivity: 10,
            scrollSpeed: 20,
            enableEmptyCellClick: false,
            enableOccupiedCellDrop: true,
            enableEmptyCellContextMenu: true,
            enableEmptyCellDrop: true,
            enableEmptyCellDrag: false,
            emptyCellDragMaxCols: 50,
            emptyCellDragMaxRows: 50,
            ignoreMarginInRow: false,
            draggable: {
                enabled: true,
            },
            resizable: {
                enabled: true,
            },
            swap: true,
            pushItems: true,
            disablePushOnDrag: false,
            disablePushOnResize: false,
            pushDirections: { north: true, east: true, south: true, west: true },
            pushResizeItems: false,
            displayGrid: DisplayGrid.OnDragAndResize,
            disableWindowResize: false,
            disableWarnings: false,
            scrollToNewItems: false,
        };
        this.bodyGridsterOptions = {
            gridType: GridType.Fixed,
            compactType: CompactType.None,
            margin: 0,
            outerMargin: true,
            outerMarginTop: null,
            outerMarginRight: null,
            outerMarginBottom: null,
            outerMarginLeft: null,
            useTransformPositioning: true,
            mobileBreakpoint: 2,
            minCols: 10,
            maxCols: 10,
            minRows: 1,
            maxRows: 1,
            maxItemCols: 10,
            minItemCols: 1,
            maxItemRows: 100,
            minItemRows: 1,
            maxItemArea: 50000,
            minItemArea: 1,
            defaultItemCols: 1,
            defaultItemRows: 1,
            fixedRowHeight: 8,
            fixedColWidth: 48,
            keepFixedHeightInMobile: false,
            keepFixedWidthInMobile: false,
            scrollSensitivity: 10,
            scrollSpeed: 20,
            enableEmptyCellClick: false,
            enableOccupiedCellDrop: true,
            enableEmptyCellContextMenu: true,
            enableEmptyCellDrop: true,
            enableEmptyCellDrag: false,
            emptyCellDragMaxCols: 50,
            emptyCellDragMaxRows: 50,
            ignoreMarginInRow: false,
            draggable: {
                enabled: true,
            },
            resizable: {
                enabled: true,
            },
            swap: true,
            pushItems: true,
            disablePushOnDrag: false,
            disablePushOnResize: false,
            pushDirections: { north: true, east: true, south: true, west: true },
            pushResizeItems: false,
            displayGrid: DisplayGrid.Always,
            disableWindowResize: false,
            disableWarnings: false,
            scrollToNewItems: false,
        };
        this.rowOptions = {
            animate: false,
            handle: '.drag',
            disableDrag: true,
            disableResize: true,
            cellHeight: 32,
            margin: 0,
            float: false,
            staticGrid: true,
            minRow: 1,
            // maxRow: 1000,
            acceptWidgets: false,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
        };
    }
    ngOnInit() {
        this.magicModeEnabled = this.commonService.getMagicMode();
        console.log('$popupComponent ', this.elementData, this.inMagicModal);
    }
    ngAfterViewInit() {
        setTimeout(() => {
            const screenWidth = this.popupContainer?.nativeElement?.offsetWidth;
            const screenHeight = this.popupContainer?.nativeElement?.offsetHeight - 80;
            const columnWidth = screenWidth / this.noOfColumns;
            const noOfRows = screenHeight / this.fixedRowHeight;
            this.setHeaderOptions(columnWidth);
            this.setBodyOptions(noOfRows, columnWidth);
            this.headerPolicy = structuredClone(this.headerPolicy);
            this.headerPolicy['name'] = this.elementData.title;
            this.headerPolicyUC['name'] = this.elementData.title;
            this.bodyPolicy = structuredClone(this.bodyPolicy);
            this.footerPolicy = structuredClone(this.footerPolicy);
        }, 20);
        // if(this.popupContainer.nativeElement&& this.popupContainer.nativeElement.offsetWidth){
        //   }
    }
    setHeaderOptions(colWidth) {
        this.headerAndFooterGridsterOptions = {
            gridType: GridType.Fixed,
            compactType: CompactType.None,
            margin: 0,
            outerMargin: true,
            outerMarginTop: null,
            outerMarginRight: null,
            outerMarginBottom: null,
            outerMarginLeft: null,
            useTransformPositioning: true,
            mobileBreakpoint: 2,
            minCols: this.noOfColumns,
            maxCols: this.noOfColumns,
            minRows: 1,
            maxRows: 1,
            maxItemCols: this.noOfColumns,
            minItemCols: 1,
            maxItemRows: 100,
            minItemRows: 1,
            maxItemArea: 50000,
            minItemArea: 1,
            defaultItemCols: 1,
            defaultItemRows: 1,
            fixedRowHeight: this.headerFooterRowHeight,
            fixedColWidth: colWidth,
            keepFixedHeightInMobile: false,
            keepFixedWidthInMobile: false,
            scrollSensitivity: 10,
            scrollSpeed: 20,
            enableEmptyCellClick: false,
            enableOccupiedCellDrop: true,
            enableEmptyCellContextMenu: true,
            enableEmptyCellDrop: true,
            enableEmptyCellDrag: false,
            emptyCellDragMaxCols: 50,
            emptyCellDragMaxRows: 50,
            ignoreMarginInRow: false,
            draggable: {
                enabled: true,
            },
            resizable: {
                enabled: true,
            },
            swap: true,
            pushItems: true,
            disablePushOnDrag: false,
            disablePushOnResize: false,
            pushDirections: { north: true, east: true, south: true, west: true },
            pushResizeItems: false,
            displayGrid: DisplayGrid.OnDragAndResize,
            disableWindowResize: false,
            disableWarnings: false,
            scrollToNewItems: false,
        };
    }
    setBodyOptions(noOfRows, colWidth) {
        this.bodyGridsterOptions = {
            gridType: GridType.Fixed,
            compactType: CompactType.None,
            margin: 0,
            outerMargin: true,
            outerMarginTop: null,
            outerMarginRight: null,
            outerMarginBottom: null,
            outerMarginLeft: null,
            useTransformPositioning: true,
            mobileBreakpoint: 2,
            minCols: this.noOfColumns,
            maxCols: this.noOfColumns,
            minRows: noOfRows,
            maxRows: noOfRows,
            maxItemCols: this.noOfColumns,
            minItemCols: 1,
            maxItemRows: 100,
            minItemRows: 1,
            maxItemArea: 50000,
            minItemArea: 1,
            defaultItemCols: 1,
            defaultItemRows: 1,
            fixedRowHeight: this.fixedRowHeight,
            fixedColWidth: colWidth,
            keepFixedHeightInMobile: false,
            keepFixedWidthInMobile: false,
            scrollSensitivity: 10,
            scrollSpeed: 20,
            enableEmptyCellClick: false,
            enableOccupiedCellDrop: true,
            enableEmptyCellContextMenu: true,
            enableEmptyCellDrop: true,
            enableEmptyCellDrag: false,
            emptyCellDragMaxCols: 50,
            emptyCellDragMaxRows: 50,
            ignoreMarginInRow: false,
            draggable: {
                enabled: false,
            },
            resizable: {
                enabled: false,
            },
            swap: true,
            pushItems: true,
            disablePushOnDrag: false,
            disablePushOnResize: false,
            pushDirections: { north: true, east: true, south: true, west: true },
            pushResizeItems: false,
            displayGrid: DisplayGrid.Always,
            disableWindowResize: false,
            disableWarnings: false,
            scrollToNewItems: false,
        };
    }
    cssStringToJson(styleString) {
        // Remove the surrounding curly braces and trim any leading/trailing whitespace
        styleString = styleString?.replace(/^\{|\}$/g, '').trim();
        // Split the input string by semicolons to get individual style properties
        const styleArray = styleString.split(';');
        // Initialize an empty object to hold the style properties
        const styleObject = {};
        // Iterate over the styleArray to process each property
        styleArray.forEach((style) => {
            // Split each property by the colon to separate key and value
            const [key, value] = style.split(':');
            // Check if key and value exist to avoid adding empty properties
            if (key && value) {
                // Trim whitespace from key and value
                const trimmedKey = key.trim();
                let trimmedValue = value.trim();
                // Handle important flag by splitting and reconstructing the value
                const importantFlag = trimmedValue.includes('!important');
                trimmedValue = trimmedValue.replace('!important', '').trim();
                // Add back the !important flag if it was present
                trimmedValue = `${trimmedValue}${importantFlag ? ' !important' : ''}`;
                // Add the key-value pair to the styleObject
                styleObject[trimmedKey] = trimmedValue;
            }
        });
        // Return the object as a JSON string
        return JSON.stringify(styleObject);
    }
    action() {
        if (this.elementData.elementType == 6) {
            // save
            let newCode = this.bodyPolicy['00000123'].fValue;
            let id = this.commonService.getResourceID();
            if (this.elementData.apiData.key.includes('magicModal')) {
                id = this.commonService.getMagicModalData().resourceId;
            }
            // if (
            //   this.elementData.valRepresentation ===
            //   REV_VAL_REPRESENTATION['CSS_EDITOR']
            // ) {
            //   newCode = this.cssStringToJson(newCode);
            //   newCode = JSON.parse(newCode);
            // }
            if (this.elementData?.apiData && this.elementData.apiData != undefined) {
                const userCredentials = this.commonService.getUserCredentials();
                let fieldData = [];
                if (this.magicModeEnabled &&
                    this.elementData.valRepresentation ==
                        REV_VAL_REPRESENTATION['CSS_EDITOR'] &&
                    this.elementData.apiData.key == '1240.theme') {
                    newCode = this.cssStringToJson(newCode);
                    newCode = JSON.parse(newCode);
                    console.log('DATA FOR NAVBAR CSS EDITOR', typeof newCode);
                    this.commonService.setCodeUpdate(newCode);
                    this.commonService.setDatainMagicNavbar(this.elementData.key, newCode, 'update');
                    this.dialogRef.close();
                    return;
                }
                else {
                    console.log('NEW CODE BEFORE PARSE', structuredClone(newCode), typeof structuredClone(newCode));
                    let value;
                    if (this.elementData.valRepresentation ===
                        REV_VAL_REPRESENTATION['CODE_EDITOR']) {
                        if (typeof newCode != 'string')
                            value = JSON.stringify(newCode);
                        else {
                            value = newCode;
                        }
                    }
                    else if (this.elementData.valRepresentation ===
                        REV_VAL_REPRESENTATION['CSS_EDITOR']) {
                        if (typeof newCode != 'string')
                            value = JSON.stringify(newCode);
                        else {
                            value = newCode;
                        }
                        console.log('Value for newCOde', value);
                    }
                    else if (typeof newCode === 'string') {
                        value = JSON.parse(newCode);
                    }
                    else {
                        value = newCode;
                    }
                    fieldData = [
                        {
                            [this.elementData.apiData.key.includes('magicModal')
                                ? this.elementData.apiData.key.replace('magicModal', '')
                                : this.elementData.apiData.key]: value,
                            _id: id,
                        },
                    ];
                    console.log('NEW CODE BEFORE PARSE', structuredClone(newCode), typeof structuredClone(newCode));
                }
                let data = {
                    orgs_id: userCredentials.orgId,
                    // departments_id: '00000001',
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    data: fieldData,
                    collection: this.elementData.apiData.collection,
                    action: 1,
                };
                let navbarFieldsData = this.commonService.getNavbarFieldsData();
                const collectionField = navbarFieldsData.find((field) => {
                    return field.key == this.elementData.apiData.collection;
                });
                console.log('LOGGING COLLECTION FIELDS DATA FOR POPUP', collectionField);
                if (this.elementData?.apiData?.typeId != null &&
                    collectionField &&
                    collectionField.dbConfig?.collectionType == true) {
                    data = {
                        ...data,
                        typeId: this.elementData?.apiData?.typeId + '',
                    };
                }
                if (this.elementData.viewmapId != null) {
                    data = {
                        ...data,
                        viewMapId: parseInt(this.elementData?.viewmapId ? this.elementData?.viewmapId : '')
                            .toString()
                            .padStart(8, '0'),
                    };
                }
                console.log('On save of popup', this.elementData, data, typeof structuredClone(newCode), structuredClone(newCode), this.inputValue, typeof this.inputValue);
                if ((this.inputValue == undefined ||
                    Object.entries(this.inputValue).length == 0) &&
                    (newCode == undefined || newCode == '')) {
                    console.log('NEW CODE AND OLD CODE', typeof newCode, newCode, typeof this.inputValue, this.inputValue);
                    this.dialogRef.close();
                    this.commonService.setCodeUpdate(newCode);
                }
                // else if (
                //   (typeof this.inputValue === 'string' && this.inputValue.trim() !== '') || // Not an empty string
                //   (typeof this.inputValue === 'object' && this.inputValue !== null && Object.keys(this.inputValue).length > 0)
                // ) {
                //   if (newCode === undefined || newCode === null || newCode === '') {
                //     this.dialogRef.close();
                //   }
                // }
                else if (((typeof this.inputValue === 'string' &&
                    this.inputValue.trim() !== '') || // Not an empty string
                    (typeof this.inputValue === 'object' &&
                        this.inputValue !== null &&
                        Object.keys(this.inputValue).length > 0)) &&
                    typeof newCode === 'string' // Not an empty object
                ) {
                    if (newCode === undefined || newCode === null) {
                        this.dialogRef.close();
                    }
                    else if (typeof newCode === 'string') {
                        let isDifferent = false;
                        try {
                            // Attempt to parse inputValue and newCode if they are valid JSON
                            const parsedInputValue = JSON.parse(JSON.stringify(this.inputValue));
                            const parsedNewCode = JSON.parse(newCode);
                            console.log('NEW CODE AND OLD CODE', typeof newCode, newCode, typeof this.inputValue, this.inputValue, isDifferent);
                            // Compare the parsed objects
                            isDifferent =
                                JSON.stringify(parsedInputValue) !==
                                    JSON.stringify(parsedNewCode);
                        }
                        catch (e) {
                            // Fallback to string/object comparison if parsing fails (e.g., functions present)
                            if (typeof newCode === 'string' &&
                                typeof this.inputValue === 'string') {
                                isDifferent = newCode !== this.inputValue;
                            }
                            else if (typeof newCode === 'object' &&
                                typeof this.inputValue === 'object') {
                                isDifferent =
                                    JSON.stringify(newCode) !== JSON.stringify(this.inputValue);
                            }
                            else if (typeof newCode === 'string' &&
                                typeof this.inputValue === 'object') {
                                isDifferent = newCode !== JSON.stringify(this.inputValue);
                            }
                            else if (typeof newCode == 'object' &&
                                typeof this.inputValue == 'string') {
                                isDifferent = JSON.stringify(newCode) !== this.inputValue;
                            }
                        }
                        if (isDifferent) {
                            this.backendService.updateAPI(data).subscribe((result) => {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message, 'Update'));
                                this.dialogRef.close(fieldData);
                                this.commonService.setUpdateModalData(structuredClone(fieldData[0]));
                                this.commonService.setCodeUpdate(newCode);
                                let key = this.elementData.apiData.key.includes('magicModal')
                                    ? this.elementData.apiData.key.replace('magicModal', '')
                                    : this.elementData.apiData.key;
                                this.commonService.mergeNewValueIntoGlobalForm(key, newCode);
                                if (this.magicModeEnabled) {
                                    this.commonService.setUpdateDataInPolicyListener({
                                        type: 'form_global_' + data.collection,
                                        data: fieldData[0],
                                    });
                                }
                                this.socketService.emitData((fieldData = {
                                    [this.elementData.apiData.key]: newCode,
                                    _id: id,
                                }));
                            }, (error) => {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Update'));
                            });
                        }
                        else {
                            this.dialogRef.close();
                            this.commonService.setCodeUpdate(newCode);
                        }
                    }
                }
                else if (((typeof this.inputValue === 'string' &&
                    this.inputValue.trim() == '') || // Not an empty string
                    (typeof this.inputValue === 'object' && this.inputValue == null)) &&
                    //  && Object.keys(this.inputValue).length == 0 //!NEED TO CHECK IF WE NEED EMPTY OBJECT OF INPUT VALUE ANYWHERE
                    (newCode != undefined || newCode != '')) {
                    console.log('For css editor', data, this.elementData);
                    if (data.data[0]._id == 'addRecord') {
                        this.dialogRef.close(fieldData);
                        this.commonService.setUpdateModalData(fieldData[0]);
                        this.commonService.setCodeUpdate(newCode);
                    }
                    else {
                        this.backendService.updateAPI(data).subscribe((result) => {
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message, 'Update'));
                            this.dialogRef.close(fieldData);
                            this.commonService.setUpdateModalData(fieldData[0]);
                            this.commonService.setCodeUpdate(newCode);
                            let key = this.elementData.apiData.key.includes('magicModal')
                                ? this.elementData.apiData.key.replace('magicModal', '')
                                : this.elementData.apiData.key;
                            this.commonService.mergeNewValueIntoGlobalForm(key, newCode);
                        }),
                            (error) => {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Update'));
                            };
                    }
                }
                else if (typeof newCode === 'object') {
                    let isDifferent = false;
                    console.log('NEW CODE AND OLD CODE', typeof newCode, newCode, typeof this.inputValue, this.inputValue, isDifferent);
                    try {
                        // Attempt to parse inputValue and newCode if they are valid JSON
                        const parsedInputValue = JSON.parse(JSON.stringify(this.inputValue));
                        const parsedNewCode = JSON.parse(newCode);
                        // Compare the parsed objects
                        isDifferent =
                            JSON.stringify(parsedInputValue) !==
                                JSON.stringify(parsedNewCode);
                    }
                    catch (e) {
                        // Fallback to string/object comparison if parsing fails (e.g., functions present)
                        if (typeof newCode === 'string' &&
                            typeof this.inputValue === 'string') {
                            isDifferent = newCode !== this.inputValue;
                        }
                        else if (typeof newCode === 'object' &&
                            typeof this.inputValue === 'object') {
                            isDifferent =
                                JSON.stringify(newCode) !== JSON.stringify(this.inputValue);
                        }
                        else if (typeof newCode === 'string' &&
                            typeof this.inputValue === 'object') {
                            isDifferent = newCode !== JSON.stringify(this.inputValue);
                        }
                        else if (typeof newCode == 'object' &&
                            typeof this.inputValue == 'string') {
                            isDifferent = JSON.stringify(newCode) !== this.inputValue;
                        }
                    }
                    if (isDifferent) {
                        // this.dialogRef.close();
                        //   this.commonService.setCodeUpdate(newCode);//!remove these two lines
                        console.log('Checking for if condition', structuredClone(newCode));
                        if (this.magicModeEnabled &&
                            this.elementData.valRepresentation ==
                                REV_VAL_REPRESENTATION['CSS_EDITOR'] &&
                            this.elementData.apiData.key == '1240.theme') {
                            this.commonService.setCodeUpdate(newCode);
                            this.commonService.setDatainMagicNavbar(this.elementData.key, newCode, 'update');
                            this.dialogRef.close();
                        }
                        else {
                            this.backendService.updateAPI(data).subscribe((result) => {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message, 'Update'));
                                this.dialogRef.close(fieldData);
                                this.commonService.setUpdateModalData(fieldData[0]);
                                console.log('For css editor', newCode, typeof newCode);
                                this.commonService.setCodeUpdate(newCode);
                            }),
                                (error) => {
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Update'));
                                };
                        }
                    }
                    else {
                        this.dialogRef.close();
                        this.commonService.setCodeUpdate(newCode);
                    }
                }
                else if (newCode === undefined) {
                    this.dialogRef.close();
                }
                else if ((this.inputValue != undefined ||
                    Object.entries(this.inputValue).length != 0) &&
                    (newCode == undefined || newCode == '')) {
                    if (typeof newCode === 'string') {
                        let isDifferent = false;
                        try {
                            // Attempt to parse inputValue and newCode if they are valid JSON
                            const parsedInputValue = JSON.parse(JSON.stringify(this.inputValue));
                            const parsedNewCode = JSON.parse(newCode);
                            console.log('NEW CODE AND OLD CODE', typeof newCode, newCode, typeof this.inputValue, this.inputValue, isDifferent);
                            // Compare the parsed objects
                            isDifferent =
                                JSON.stringify(parsedInputValue) !==
                                    JSON.stringify(parsedNewCode);
                        }
                        catch (e) {
                            // Fallback to string/object comparison if parsing fails (e.g., functions present)
                            if (typeof newCode === 'string' &&
                                typeof this.inputValue === 'string') {
                                isDifferent = newCode !== this.inputValue;
                            }
                            else if (typeof newCode === 'object' &&
                                typeof this.inputValue === 'object') {
                                isDifferent =
                                    JSON.stringify(newCode) !== JSON.stringify(this.inputValue);
                            }
                            else if (typeof newCode === 'string' &&
                                typeof this.inputValue === 'object') {
                                isDifferent = newCode !== JSON.stringify(this.inputValue);
                            }
                            else if (typeof newCode == 'object' &&
                                typeof this.inputValue == 'string') {
                                isDifferent = JSON.stringify(newCode) !== this.inputValue;
                            }
                        }
                        if (isDifferent) {
                            this.backendService.updateAPI(data).subscribe((result) => {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message, 'Update'));
                                this.dialogRef.close(fieldData);
                                this.commonService.setUpdateModalData(fieldData[0]);
                                this.commonService.setCodeUpdate(newCode);
                                this.socketService.emitData((fieldData = {
                                    [this.elementData.apiData.key]: newCode,
                                    _id: id,
                                }));
                            }, (error) => {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Update'));
                            });
                        }
                        else {
                            this.dialogRef.close();
                            this.commonService.setCodeUpdate(newCode);
                        }
                    }
                }
            }
            else {
                console.log('In Else of popup');
                this.dialogRef.close();
                this.commonService.setCodeUpdate(newCode);
            }
            // this.commonService.setCodeUpdate(JSON.stringify(newCode));
        }
        else if (this.elementData.elementType == 7) {
            // delete
            this.dialogRef.close(this.elementData.fType);
        }
    }
    convertObjectToFormattedString(styleObject) {
        // Convert object entries to formatted CSS properties
        const formattedStyles = Object.entries(styleObject)
            .map(([key, value]) => `    ${key}:${value};`) // Indentation and semicolon
            .join('\n');
        // Wrap with curly braces and return as a formatted string
        return `"{\n${formattedStyles}\n}"`;
    }
    close() {
        console.log('close called..');
        this.dialogRef.close();
    }
    callCta(item) {
        if (item['cta'] && item?.cta['click']) {
            this.commonService.callCta(item);
        }
        if (!isNotPresent(item.cta) &&
            (!this.magicModeEnabled || this.inMagicModal)) {
            this.commonService.callCta(item);
        }
    }
};
__decorate([
    ViewChild('popupContainer')
], PopupComponent.prototype, "popupContainer", void 0);
PopupComponent = __decorate([
    Component({
        selector: 'app-popup',
        templateUrl: './popup.component.html',
        styleUrls: ['./popup.component.scss'],
    }),
    __param(0, Inject(MAT_DIALOG_DATA))
], PopupComponent);
export { PopupComponent };
//# sourceMappingURL=popup.component.js.map