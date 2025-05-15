import { __decorate } from "tslib";
import { applyAffectedv2, applyAffectee, flattenObj, flattenObject2, getBifurcatedDataFromField, getCSSRuleValue, getObjectKeys, parseTypeSelectionAndM2MField, removeFromViewMap, returnAPIStatus, showAPIStatus, unflattenObject, } from './../../../utilities/helpers';
import { Component, Input, ViewChild, HostListener, } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { AFFECTED_ACTION, ALLOWED_PLACEHOLDER, DEFAULT_VALREPS_FOR_TABLE, GRID_TYPES, NEW_COMPONENT_DATA, NEW_FIELDS_DATA, VAL_REPRESENTATION, } from 'src/app/utilities/constants/constants';
import { ToasterComponent } from '../toaster/toaster.component';
import { GridStack, } from 'gridstack';
import { AddRecourceModalComponent } from '../addResourceModal/add-resource-modal.component';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import { RelatedModalComponent } from '../relatedModal/relatedModal.component';
import { NewFieldModalComponent } from '../new-field-modal/new-field-modal.component';
let TableComponent = class TableComponent {
    //!EXP
    constructor(commonService, backendService, snackBar, renderer, activatedRoute, dialog, socketService, router) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.renderer = renderer;
        this.activatedRoute = activatedRoute;
        this.dialog = dialog;
        this.socketService = socketService;
        this.router = router;
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.magicModeEnabled = false;
        this.isGroupBy = false;
        this.dataType = 'list';
        this.childWidth = 0;
        this.selectedKey = '';
        this.defaultCols = 5;
        this.minCols = 5;
        this.totalCols = 60;
        this.numberOfEvents = -1;
        this.minWidthOfTable = 5;
        this.maxWidthOfTable = 100;
        this.clickedCheckBoxes = [];
        this.callResize = false;
        this.autoResizing = false;
        this.columnReordering = false;
        this.tableSelected = false;
        this.loading = false;
        this.emptyTable = false;
        this.selectAllCheckBox = false;
        this.gridsterScrollContainer = null;
        this.columns = {};
        this.appliedGroup = false;
        this.calledFromTableGroupby = false;
        this.isInsideTableCard = false;
        this.sourceFieldView = '';
        this.showHiddenElements = false;
        this.childOfArray = {};
        this.checkKey = '00000122';
        this.hamburger = {
            key: 'hamburger' + '123',
            fValue: 'hamburger',
        };
        this.moveIcon = {
            key: 'moveIcon' + '123',
            fValue: 'move',
            theme: {
                height: '16px',
            },
        };
        this.observer = null;
        this.currentView = '';
        this.selectAllToGroupby = { value: false };
        this.numberOfRows = 0;
        this.viewPortColumns = 60;
        this.totalColumnsInTable = 0;
        this.cellWidth = 10;
        this.maxColumnsInTable = 100;
        this.totalUpdateCallsAfterDrop = 0;
        this.droppedFieldKey = '';
        this.droppedFieldViewId = '';
        this.fieldDropped = false;
        this.fieldDroppedCompleted = false;
        this.originalWidthBeforeStart = 0;
        this.itemSelected = false;
        this.conditionMet = false;
        this.changedItems = {};
        this.resizedItems = {};
        this.gridInitialized = false;
        this.isLoading = false;
        this.tableFieldDragStop = false;
        this.tableFieldResizeStop = false;
        this.tableFieldDelete = false;
        this.emptyColumnsInTable = 0;
        this.socketsConnected = [];
        this.previousStateOfGridHashMapForResize = [];
        this.clonedPreviousStateOfGridHashMapForResize = [];
        this.sortedPreviousStateOfGridHashMapForResize = [];
        this.listeningGridEvents = false;
        this.rowOptions = {
            animate: false,
            handle: '.drag',
            disableDrag: false,
            disableResize: false,
            cellHeight: '2000px',
            margin: 0,
            float: true,
            acceptWidgets: true,
            draggable: {
                handle: '.drag',
                scroll: true,
            },
            resizable: {
                handles: 'e',
            },
        };
        //!THESE ARE FOR RESIZE EXP
        this.gridstackWidth = 0;
        this.singlePercentWidth = 0;
        this.gridstackItemStartWidth = 0;
        this.finalWidthAfterResize = 0;
        this.tableFullToasterShown = true;
        this.developerMode = false;
        this.eventHandlers = new Map();
        this.devicePixelRatio = 1;
        // Start observing the element with the given ID
        this.startObserving = (elementId) => {
            const targetElement = document.getElementById(elementId); // Get the specific element by ID
            if (!targetElement) {
                console.error(`Element with ID ${elementId} not found`);
                return;
            }
            // Create the MutationObserver if it doesn't already exist
            if (!this.observer) {
                this.observer = new MutationObserver((mutationsList) => {
                    mutationsList.forEach((mutation) => {
                        if (mutation.type === 'attributes' &&
                            mutation.attributeName === 'style') {
                            const target = mutation.target;
                            const currentWidth = target.clientWidth;
                            // If there was a width change
                            if (this.gridstackItemStartWidth !== 0 &&
                                currentWidth !== this.gridstackItemStartWidth) {
                                const widthChange = currentWidth - this.gridstackItemStartWidth;
                                // Check if the resize is within allowed limits
                                if (this.isResizeAllowed(widthChange)) {
                                    let emptySpace = document.getElementById('emptyTableSpace');
                                    if (emptySpace) {
                                        let width = emptySpace.offsetWidth;
                                        let colWidth = width - widthChange;
                                        this.renderer.setStyle(emptySpace, 'width', `${colWidth}px`);
                                    }
                                    // Move all subsequent grid items based on the width change
                                    this.finalWidthAfterResize = currentWidth;
                                    this.moveSubsequentItems(target, widthChange);
                                    this.gridstackItemStartWidth = currentWidth; // Update previous width
                                }
                                else {
                                    if (!this.tableFullToasterShown) {
                                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Table full, cannot resize further'));
                                        this.tableFullToasterShown = true;
                                    }
                                    console.log('Resize prevented due to exceeding max allowed width.');
                                    this.finalWidthAfterResize = currentWidth;
                                    // Prevent resize by setting the width back to the previous allowed width
                                    target.style.width = `${this.gridstackItemStartWidth}px`;
                                }
                            }
                        }
                    });
                });
            }
            // Start observing the target element for changes to the 'style' attribute
            this.observer.observe(targetElement, {
                attributes: true,
                attributeFilter: ['style'],
            });
        };
        // Stop observing changes
        this.stopObserving = () => {
            if (this.observer) {
                this.observer.disconnect(); // Disconnect the observer
                console.log('Stopped observing changes');
            }
        };
        // Move subsequent items forward/backward based on the width change
        this.moveSubsequentItems = (resizedItem, widthChange) => {
            let startMoving = false;
            let keysOfGrids = Object.keys(this.previousStateOfGridHashMapForResize);
            keysOfGrids.forEach((key) => {
                let item = this.previousStateOfGridHashMapForResize[key]
                    .el;
                if (startMoving) {
                    const gridItem = item;
                    const currentLeft = gridItem.offsetLeft; // Get the current left position
                    const newLeft = currentLeft + widthChange; // Calculate the new left position based on widthChange
                    gridItem.style.left = `${newLeft}px`; // Move the item forward or backward
                }
                if (item === resizedItem) {
                    startMoving = true;
                }
            });
        };
        // Check if the resize is allowed based on the total width of all items
        this.isResizeAllowed = (widthChange) => {
            let totalWidth = 0;
            let keysOfGrids = Object.keys(this.previousStateOfGridHashMapForResize);
            keysOfGrids.forEach((key) => {
                let item = this.previousStateOfGridHashMapForResize[key]
                    .el;
                totalWidth += item.clientWidth; // Sum up the width of all grid items
            });
            const newTotalWidth = totalWidth + widthChange; // Total width after applying the width change
            // Check if the new total width exceeds the max allowed width
            if (newTotalWidth > this.gridstackWidth) {
                return false; // Disallow resizing
            }
            return true; // Allow resizing
        };
    }
    isTextEllipsis(element) {
        return element.offsetWidth < element.scrollWidth;
    }
    compareFn(a, b) {
        return a?.value[1240]?.layout.x - b?.value[1240]?.layout.x;
    }
    initializeGridStack(toggle) {
        let element = document.getElementById(this.element._id + this.gridKey + 'table');
        console.log('$TABLE HEIGHt ', element, element?.clientHeight);
        let emptySpace = document.getElementById('emptyTableSpace');
        //if an element is already selected then draw a border around it
        const selectedElement = this.commonService.getSelectedElementKey();
        console.log('THIS IS THE SELECTED ELEMENT', selectedElement);
        if (this.gridKey == selectedElement.gridKey && this.magicModeEnabled) {
            this.commonService.handleSelect({
                field: this.columns[selectedElement.key],
                action: 'edit',
                parentGrid: 'table',
                gridType: selectedElement.grid,
            });
            // this.commonService.setMagicModeLoaderListener(true);
            this.itemSelected = true;
            this.commonService.setSelectedElementKey(selectedElement);
            const element = document.getElementById(selectedElement.key + this.gridKey + 'column');
            if (element !== undefined) {
                this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
            }
        }
        if (element) {
            if (this.grid) {
                this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
            }
            // console.log('Initialising gridstack', this.dataSource.data.length);
            let height = this.dataSource.data.length * 32 + 32;
            //Minus 6 because the vertical scroll is of that width
            let width = element.offsetWidth - 6;
            this.totalColumnsInTable = 0;
            let columnKeys = Object.keys(this.columns || {});
            if (columnKeys.length > 0 && this.columns !== undefined) {
                const visibleCol = {};
                //Calculate total number of columns occupied by the table
                columnKeys
                    .sort((a, b) => this.columns[a]['1240'].layout.x -
                    this.columns[b]['1240'].layout.x)
                    .forEach((key, index) => {
                    if (this.columns !== undefined) {
                        let column = this.columns[key];
                        // (column.key === '_id' ||
                        //   column.key === 'name' ||
                        if (column['1240'].isVisible && !this.magicModeEnabled) {
                            this.totalColumnsInTable += column['1240']?.layout.cols || 5;
                        }
                        else if (this.magicModeEnabled) {
                            //In magic mode setting width of old column if column width are changed in magic mode
                            this.totalColumnsInTable =
                                this.totalColumnsInTable +
                                    (column['1240'].oldCol
                                        ? column['1240'].oldCol
                                        : column['1240']?.layout.cols);
                            column['1240'].layout.cols = column['1240'].oldCol
                                ? column['1240'].oldCol
                                : column['1240'].layout.cols;
                        }
                        //Maintaining visible column object
                        // column.key === '_id' ||
                        // column.key === 'name' ||
                        if (column['1240'].isVisible) {
                            visibleCol[key] = structuredClone(column);
                        }
                    }
                });
                //Setting last column reamining width to occupy viewPortColumn width
                const visibleColKeys = Object.keys(visibleCol);
                if (visibleColKeys.length > 0 &&
                    columnKeys.length > 0 &&
                    this.totalColumnsInTable < this.viewPortColumns &&
                    !this.magicModeEnabled) {
                    visibleColKeys
                        .sort((a, b) => visibleCol[a]['1240'].layout.x - visibleCol[b]['1240'].layout.x)
                        .forEach((visibleKey, index) => {
                        if (index === visibleColKeys.length - 1) {
                            visibleCol[visibleKey]['1240'].oldCol =
                                visibleCol[visibleKey]['1240'].layout.cols;
                            visibleCol[visibleKey]['1240'].layout.cols =
                                visibleCol[visibleKey]['1240'].layout.cols +
                                    (this.viewPortColumns - this.totalColumnsInTable);
                        }
                    });
                }
                //Setting totalColumn to viewPortColumn when totalColumn is less than 60
                if (this.totalColumnsInTable < this.viewPortColumns &&
                    columnKeys.length > 0 &&
                    !this.magicModeEnabled) {
                    this.totalColumnsInTable = this.viewPortColumns;
                }
                // this.totalColumnsInTable = 100;
                let widthScroll = Math.ceil(((this.magicModeEnabled && !this.isInsideTableCard
                    ? this.maxColumnsInTable
                    : this.totalColumnsInTable) *
                    width) /
                    this.viewPortColumns);
                this.rowOptions = {
                    staticGrid: false,
                    animate: false,
                    column: this.magicModeEnabled && !this.isInsideTableCard
                        ? this.maxColumnsInTable
                        : this.totalColumnsInTable,
                    handle: '.drag',
                    disableDrag: true,
                    disableResize: false,
                    cellHeight: height + 'px',
                    margin: 0,
                    float: true,
                    minRow: 1,
                    maxRow: 1,
                    columnOpts: {
                        columnMax: 100,
                        layout: 'none',
                        breakpoints: [],
                    },
                    acceptWidgets: false,
                    draggable: {
                        handle: '.drag',
                        scroll: true,
                    },
                    resizable: {
                        handles: 'e',
                    },
                };
                console.log('Gridstack element ', element);
                this.grid = GridStack.init(this.rowOptions, element);
                if (!this.magicModeEnabled) {
                    if (visibleColKeys.length > 0) {
                        let updatedWidth = 0;
                        visibleColKeys
                            .sort((a, b) => visibleCol[a]['1240'].layout.x -
                            visibleCol[b]['1240'].layout.x)
                            .forEach((visibleC, index) => {
                            const getGridItems = document.getElementById(`${visibleCol[visibleC].fieldviews_id}${this.gridKey}${visibleC}`);
                            if (index === 0 && visibleCol[visibleC]['1240'].layout.x != 0) {
                                visibleCol[visibleC]['1240'].layout.x = 0;
                            }
                            if (visibleCol[visibleColKeys[index - 1]] &&
                                visibleCol[visibleColKeys[index - 1]]['1240'].layout.x !=
                                    undefined &&
                                visibleCol[visibleColKeys[index - 1]]['1240'].layout.cols !=
                                    undefined) {
                                visibleCol[visibleC]['1240'].layout.x =
                                    visibleCol[visibleColKeys[index - 1]]['1240'].layout.x +
                                        (visibleCol[visibleColKeys[index - 1]]['1240'].layout
                                            .cols >= 3
                                            ? visibleCol[visibleColKeys[index - 1]]['1240'].layout
                                                .cols
                                            : 5);
                            }
                            //Calculating x of visible column for proper layout
                            if (!!getGridItems) {
                                this.grid.update(getGridItems, {
                                    x: visibleCol[visibleC]['1240'].layout.x,
                                    y: visibleCol[visibleC]['1240'].layout.y,
                                    w: visibleCol[visibleC]['1240'].layout.cols || 5,
                                    h: visibleCol[visibleC]['1240'].layout.rows,
                                });
                                setTimeout(() => {
                                    //Getting css style of viewPortColumn and setting it to container
                                    const gridItemWidth = getCSSRuleValue(`.gs-${this.viewPortColumns} > .grid-stack-item[gs-w="${visibleCol[visibleC]['1240'].layout.cols || 5}"]`, 'width');
                                    if (gridItemWidth) {
                                        const parseWidth = parseFloat(gridItemWidth?.slice(0, gridItemWidth.length - 1));
                                        updatedWidth += parseWidth;
                                        if (index === visibleColKeys.length - 1) {
                                            //Set width to grid-stack container
                                            if (updatedWidth > 0) {
                                                let styleUpdatedWidth = `${updatedWidth}%`;
                                                if (this.magicModeEnabled) {
                                                    styleUpdatedWidth = `calc(${updatedWidth}% - 6px)`;
                                                }
                                                this.renderer.setStyle(element, 'width', styleUpdatedWidth);
                                            }
                                        }
                                    }
                                    if (element) {
                                        //Remove all gs-<totalColumns> class because it takes width of higher totalColumns
                                        let updatedClass = '';
                                        element
                                            .getAttribute('class')
                                            ?.split(' ')
                                            .forEach((c) => {
                                            if (!c.match(/^gs-[0-9]{1,3}$/)) {
                                                updatedClass += c;
                                                updatedClass += ' ';
                                            }
                                        });
                                        //Setting grid-stack class to current totalColumns
                                        if (updatedClass) {
                                            updatedClass += `gs-${this.totalColumnsInTable}`;
                                            element.setAttribute('class', updatedClass);
                                        }
                                    }
                                    //stop loader after this--------
                                    if (visibleColKeys.length - 1 == index) {
                                        this.commonService.setGridInitialized('table');
                                    }
                                }, 50);
                            }
                        });
                    }
                    // this.grid.compact('compact');
                }
                else {
                    // this.grid.compact('list');
                    //Updating layout to magic mode
                    if (columnKeys.length > 0 && this.columns != undefined) {
                        this.commonService.setGridInitialized('table');
                        columnKeys.forEach((colKey) => {
                            const getGridItems = document.getElementById(`${this.columns[colKey].fieldviews_id}${this.columns[colKey]._id}`);
                            if (!!getGridItems) {
                                this.grid.update(getGridItems, {
                                    x: this.columns[colKey]['1240'].layout.x,
                                    y: this.columns[colKey]['1240'].layout.y,
                                    w: this.columns[colKey]['1240'].layout.cols || 5,
                                    h: this.columns[colKey]['1240'].layout.rows,
                                });
                            }
                        });
                    }
                }
                this.gridInitialized = true;
                //Calculate the width for empty space
                if (this.magicModeEnabled && !this.isInsideTableCard) {
                    setTimeout(() => {
                        let totalOccupied = this.totalColumnsInTable +
                            columnKeys.length * this.emptyColumnsInTable;
                        let emptySpaceInPixels = this.maxColumnsInTable * this.cellWidth -
                            totalOccupied * this.cellWidth;
                        this.renderer.setStyle(emptySpace, 'width', `${emptySpaceInPixels}px`);
                        let emptyColumnInPx = totalOccupied * this.cellWidth;
                    }, 100);
                }
                else {
                    this.renderer.setStyle(emptySpace, 'width', '0px');
                }
                //--------------------------
                //! Not using because in above visible column loop we are setting width in percentage
                if (this.magicModeEnabled)
                    this.renderer.setStyle(element, 'width', `${widthScroll}px`);
                this.previousStateOfGridHashMapForResize = this.grid
                    .getGridItems()
                    .reduce((acc, item) => {
                    const gridItem = {
                        x: parseInt(item.getAttribute('gs-x') || '1'),
                        y: parseInt(item.getAttribute('gs-y') || '1'),
                        h: item.getAttribute('gs-h'),
                        id: item.getAttribute('gs-id'),
                        w: parseInt(item.getAttribute('gs-w') || '1'),
                        el: item,
                    };
                    if (gridItem.id)
                        acc[gridItem.id] = gridItem;
                    return acc;
                }, {});
                this.sortedPreviousStateOfGridHashMapForResize = Object.keys(this.previousStateOfGridHashMapForResize).sort((a, b) => {
                    const valueA = this.previousStateOfGridHashMapForResize[a].x;
                    const valueB = this.previousStateOfGridHashMapForResize[b].x;
                    return valueA - valueB;
                });
                if (this.magicModeEnabled) {
                    this.grid.opts.disableResize = false;
                    this.grid.enableResize(true, true);
                    this.gridstackEventListeners();
                }
                else {
                    this.gridstackBlockEventListeners();
                }
            }
        }
        // this.applyAffecteeInTable();
    }
    applyAffecteeInTable() {
        console.log('$tablecard applyAffecteeInTable', this.columns);
        for (let pol in this.columns) {
            const perPol = this.columns[pol];
            console.log('$tablecard perPOl ', perPol);
            if (this.element._id == '00062011')
                if ((!!perPol.affectee && perPol.affectee.length != 0) ||
                    (!!perPol['1240'] &&
                        !!perPol['1240'].affectee &&
                        perPol['1240'].affectee.length != 0)) {
                    const affectee = perPol.affectee;
                    console.log('$tablecard Per pol affectee is here $tablecard', affectee);
                    for (let aff of affectee) {
                        if (!!aff.action &&
                            aff.action.includes(AFFECTED_ACTION['onLoad'])) {
                            console.log('Logging the state of componentPolicy', this.columns);
                            // const tableField = structuredClone(
                            //   findObjectByKey(
                            //     this. this.columns['body'],
                            //     this.tableKeys[0].key
                            //   )
                            // );
                            this.element?.fValue?.find((rowValue) => {
                                // commonService.setApplyAffectee(aff);
                                if (this.columns != null && aff) {
                                    // setTimeout(() => {
                                    rowValue = applyAffectedv2({ field: aff }, this.columns, this.commonService, false, true, rowValue);
                                    this.element.fValue = this.element.fValue.map((row) => {
                                        if (row.idx == rowValue.idx) {
                                            row = rowValue;
                                        }
                                        return row;
                                    });
                                    console.log('$tablecard $rowID ', this.element._id, rowValue);
                                    this.commonService.setTableCardAffectedChanges(this.element);
                                    // }, 5000);
                                }
                            });
                            // if (!!genericPolicy) {
                            //   applyAffectedv2({ field: aff }, genericPolicy);
                            // }
                        }
                    }
                }
        }
    }
    //this function checks if there are overlaps or extra gaps after resizing
    checkRestoreCondition(resizedItems) {
        let isOverLapOrGaps = false;
        let keys = Object.keys(resizedItems);
        let currentColumnSpan = this.previousStateOfGridHashMapForResize[keys[0]].x +
            this.previousStateOfGridHashMapForResize[keys[0]].w;
        if (keys.length > 1) {
            for (let i = 1; i < keys.length - 1; i++) {
                let currentX = this.previousStateOfGridHashMapForResize[keys[i]].x;
                if (currentX != currentColumnSpan + this.emptyColumnsInTable) {
                    isOverLapOrGaps = true;
                    break;
                }
                currentColumnSpan =
                    this.previousStateOfGridHashMapForResize[keys[i]].x +
                        this.previousStateOfGridHashMapForResize[keys[i]].w;
            }
            if (isOverLapOrGaps) {
                console.log('OVERLAP FOUND');
                for (let i = 1; i < keys.length - 1; i++) {
                    this.previousStateOfGridHashMapForResize[keys[i]].x =
                        this.previousStateOfGridHashMapForResize[keys[i - 1]].x +
                            this.previousStateOfGridHashMapForResize[keys[i - 1]].w;
                }
            }
        }
        this.callUpdateAPI(resizedItems);
    }
    //These are update API calls after resize
    callUpdateAPI(resizedItems) {
        let keys = Object.keys(resizedItems);
        let lastColumnKey = this.sortedPreviousStateOfGridHashMapForResize[this.sortedPreviousStateOfGridHashMapForResize.length - 1];
        let totalOccupiedColumnsAfterResize = 0;
        let emptyColumnsInTableAfterResize = 0;
        this.sortedPreviousStateOfGridHashMapForResize.forEach((key) => {
            totalOccupiedColumnsAfterResize +=
                this.previousStateOfGridHashMapForResize[key].w;
        });
        //Empty VIEWPORT columns in table after resize
        emptyColumnsInTableAfterResize =
            this.viewPortColumns - totalOccupiedColumnsAfterResize;
        if (emptyColumnsInTableAfterResize < 0) {
            emptyColumnsInTableAfterResize = 0;
        }
        console.log('These are the keys for resize', resizedItems);
        this.commonService.setMagicModeLoaderListener(true);
        let changedData = [];
        keys.forEach((key, index) => {
            let indexOfKey = this.sortedPreviousStateOfGridHashMapForResize.indexOf(key);
            let item = this.previousStateOfGridHashMapForResize[key];
            let fieldview_id = item.id;
            let contentElement = item.el.querySelector('.grid-stack-content');
            let field_id = contentElement
                ? contentElement.id.substring(0, 8)
                : '';
            if (this.columns !== undefined && this.columns[field_id] !== undefined) {
                let fields = {};
                let fieldViews = {};
                let extra = {};
                getBifurcatedDataFromField(flattenObj(this.columns[field_id]), fields, fieldViews, extra);
                fieldViews = unflattenObject(fieldViews);
                if (fieldViews['1240'].layout !== undefined) {
                    fieldViews['1240'].layout.x =
                        this.previousStateOfGridHashMapForResize[key].x -
                            this.emptyColumnsInTable * indexOfKey;
                    fieldViews['1240'].layout.y = item.y;
                    fieldViews['1240'].layout.rows = item.h || 1;
                    fieldViews['1240'].layout.cols =
                        this.previousStateOfGridHashMapForResize[key].w || 1;
                }
                //This is for autoResize
                if (key == lastColumnKey) {
                    fieldViews['1240'].layout.cols += emptyColumnsInTableAfterResize;
                }
                if (this.columns[field_id].fieldviews_id != undefined) {
                    changedData.push({
                        view: { ...fieldViews },
                        _id: this.columns[field_id].fieldviews_id,
                    });
                }
            }
        });
        console.log('THIS IS THE CHANGED DATA', changedData);
        if (changedData.length > 0) {
            const userCredentials = this.commonService.getUserCredentials();
            const fieldViewData = {
                orgs_id: userCredentials.orgId,
                action: 1,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                data: changedData,
                collection: 'fieldviews',
                // "viewMapId": "00000001",
                // query: [['_id', 'in', [this.columns[field_id].fieldviews_id]]],
            };
            this.previousStateOfGridHashMapForResize = this.grid
                .getGridItems()
                .reduce((acc, item) => {
                const gridItem = {
                    x: parseInt(item.getAttribute('gs-x') || '1'),
                    y: parseInt(item.getAttribute('gs-y') || '1'),
                    h: item.getAttribute('gs-h'),
                    id: item.getAttribute('gs-id'),
                    w: parseInt(item.getAttribute('gs-w') || '1'),
                    el: item,
                };
                if (gridItem.id)
                    acc[gridItem.id] = gridItem;
                return acc;
            }, {});
            this.sortedPreviousStateOfGridHashMapForResize = Object.keys(this.previousStateOfGridHashMapForResize).sort((a, b) => {
                const valueA = this.previousStateOfGridHashMapForResize[a].x;
                const valueB = this.previousStateOfGridHashMapForResize[b].x;
                return valueA - valueB;
            });
            this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                let apiResponse = returnAPIStatus(fieldViewResult.data);
                if (apiResponse.success === true) {
                    console.log('!! response from updateAPI');
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                    //re-render when all api calls are completed
                    this.commonService.changePage(0);
                    this.commonService.handleSelect({
                        field: {},
                        action: 'deselect',
                        parentGrid: 'table',
                    });
                }
                else {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message));
                }
            }, (error) => {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                console.log('error while updating', error);
            });
        }
    }
    gridstackBlockEventListeners() {
        if (!this.magicModeEnabled && this.grid) {
            console.log('Blocking events');
            this.listeningGridEvents = false;
            this.grid.enableResize(false, true);
        }
    }
    gridstackEventListeners() {
        // if (this.magicModeEnabled && this.grid) {
        this.listeningGridEvents = true;
        // this.grid.disable(false);
        this.grid.opts.disableResize = false;
        this.grid.enableResize(true, true);
        this.grid.update(this.previousStateOfGridHashMapForResize[this.checkKey]?.el, {
            noResize: true,
        });
        this.grid.on('dragstop', (event, items) => {
            this.tableFieldDragStop = true;
        });
        this.grid.on('resizestart', (event, items) => {
            let gridstackElement = document.getElementById(this.element._id + this.gridKey + 'table');
            items.style.pointerEvents = 'none';
            this.gridstackWidth = gridstackElement?.offsetWidth || 0;
            this.gridstackItemStartWidth = items.offsetWidth;
            this.resizedItem = items;
            let itemWidth = items.getAttribute('gs-w');
            this.singlePercentWidth = this.gridstackItemStartWidth / itemWidth;
            this.tableFullToasterShown = false;
            this.startObserving(items.id);
        });
        this.grid.on('resizestop', (event, items) => {
            // this.gridInitialized = false;
            this.tableFullToasterShown = false;
            this.stopObserving();
            this.tableFieldResizeStop = true;
            // this.checkRestoreCondition(this.resizedItems);
            console.log('These are grid items', this.grid.getGridItems());
            let allGridItems = this.grid.getGridItems();
            this.resizedItems = {};
            let startResizing = false;
            let currentX = 0;
            let previousSpan = 0;
            allGridItems.forEach((gridItem) => {
                if (gridItem == this.resizedItem) {
                    startResizing = true;
                    let id = gridItem.getAttribute('gs-id') || '';
                    let newWidth = Math.ceil((this.finalWidthAfterResize / this.gridstackWidth) * 100);
                    currentX = previousSpan + newWidth;
                    this.previousStateOfGridHashMapForResize[id].x = previousSpan;
                    this.previousStateOfGridHashMapForResize[id].w = newWidth;
                    this.resizedItems[id] = {
                        x: previousSpan,
                        y: 0,
                        w: newWidth,
                        h: 1,
                    };
                    setTimeout(() => {
                        gridItem.style.width = newWidth + '%';
                    }, 100);
                }
                if (startResizing && gridItem != this.resizedItem) {
                    let id = gridItem.getAttribute('gs-id') || '';
                    let w = gridItem.getAttribute('gs-w') || '1';
                    this.previousStateOfGridHashMapForResize[id].x = currentX;
                    this.previousStateOfGridHashMapForResize[id].w = parseInt(w);
                    currentX = currentX + parseInt(w);
                    this.resizedItems[id] = {
                        x: currentX,
                        y: 0,
                        w: parseInt(w),
                        h: 1,
                    };
                }
                if (!startResizing) {
                    let x = gridItem.getAttribute('gs-x') || '1';
                    let w = gridItem.getAttribute('gs-w') || '1';
                    previousSpan = parseInt(x) + parseInt(w);
                }
            });
            console.log('Changed Items', this.resizedItems);
            //!UNCOMMENT THIS IS THE FINAL PUSH
            this.checkRestoreCondition(this.resizedItems);
            items.style.pointerEvents = 'auto';
        });
    }
    ngOnInit() {
        const navigateData = this.router.getCurrentNavigation();
        this.isListView = this.router.url.includes('list');
        this.selectIcon = {
            key: 'selectIcon' + this.element.key,
            fValue: 'select',
            theme: {
                width: '16px',
                cursor: 'pointer',
                // scale: '0.7',
            },
        };
        this.numberOfRows = Object.keys(this.columnData).length;
        this.devicePixelRatio = window.devicePixelRatio;
        // this.element.fValue = [];
        this.hamburgerItems = structuredClone(this.columns) || {};
        Object.keys(this.hamburgerItems).forEach((item) => {
            if (this.hamburgerItems[item].key == 'check') {
                this.checkKey = this.hamburgerItems[item].fieldviews_id || '';
            }
        });
        let IDKey = '';
        Object.keys(this.hamburgerItems).forEach((item) => {
            if (this.hamburgerItems[item].key == '_id') {
                IDKey = this.hamburgerItems[item]._id || '';
            }
        });
        this.idColumnPolicyForCTA = this.columns[IDKey];
        //softcode this key later
        delete this.hamburgerItems[this.checkKey];
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
            if (params['magic'] != undefined &&
                params['magic'] == 'true' &&
                this.commonService.getMagicModeAccess() == true) {
                this.magicModeEnabled = true;
            }
            else {
                this.magicModeEnabled = false;
            }
            if (this.router.url.includes('list?')) {
                this.currentView = 'list';
            }
            else if (this.router.url.includes('detail?')) {
                this.currentView = 'detail';
            }
        });
        const colIds = Object.keys(this.columns);
        const tableCol = [];
        colIds.forEach((colId) => {
            tableCol.push({
                key: this.columns[colId].key,
                label: this.columns[colId].name,
            });
        });
        // this.commonService
        //   .getHiddenELementListener()
        //   .subscribe((hidden: boolean) => {
        //     this.showHiddenElements = hidden;
        //   });
        this.commonService.setTableColums(tableCol);
        if (this.element.fValue == undefined ||
            this.element.childs == undefined ||
            (this.element.fValue != undefined && this.element.fValue.length == 0)) {
            this.emptyTable = true;
        }
        else {
            this.emptyTable = false;
        }
        console.log('THIS IS THE VALUE NOW', structuredClone(this.magicModeEnabled));
        if (this.emptyTable && this.magicModeEnabled) {
            // let fValue = [];
            // for (let i = 0; i < 3; i++) {
            //   let obj: any = { check: false };
            //   fValue.push(obj);
            // }
            this.element.fValue = [
                {
                    ' _id': '--',
                    check: false,
                    name: '--',
                },
                {
                    ' _id': '--',
                    check: false,
                    name: '--',
                },
                {
                    ' _id': '--',
                    check: false,
                    name: '--',
                },
            ];
        }
        this.cloneColumns = structuredClone(this.columns);
        this.lastColumn =
            this.columns[Object.keys(this.columns)[0]];
        this.setGridsterOptions();
        this.magicModeEnabled = this.commonService.getMagicMode();
        this.subscription = this.commonService
            .getCtaListener()
            .subscribe((element) => {
            if (element.cta) {
                if (element.cta['click']?.type == 0) {
                    this.ctaFunctionCaller(element);
                }
            }
        });
        if (!this.isInsideTableCard) {
            this.widgetDragStartSubscription = this.commonService
                .getWidgetDragStart()
                .subscribe((obj) => {
                console.log('This is widget drag start');
                this.grid.batchUpdate(true);
                let element = document.getElementById(this.element._id + this.gridKey + 'table');
                if (element) {
                    const column = element.querySelectorAll('.grid-stack-item');
                    column.forEach((userItem) => {
                        const columnKey = userItem.id.substring(8, 16);
                        const mouseOverHandler = (event) => this.onMouseOver(event, userItem);
                        const mouseLeaveHandler = (event) => this.onMouseLeave(event, userItem);
                        userItem.addEventListener('mouseover', mouseOverHandler);
                        userItem.addEventListener('mouseleave', mouseLeaveHandler);
                        // Store the handlers to remove them later
                        this.eventHandlers.set(userItem, {
                            mouseover: mouseOverHandler,
                            mouseleave: mouseLeaveHandler,
                        });
                    });
                }
                let gridItems = this.grid.getGridItems();
                gridItems.forEach((item) => {
                    this.grid.update(item, {
                        noMove: true,
                        locked: true,
                    });
                });
                this.grid.batchUpdate(false);
                let contentElement = obj.element.querySelector('.grid-stack-content');
                let id = contentElement
                    ? contentElement.id.substring(0, 8)
                    : '';
                const newClassName = 'grid-stack-placeholder';
                let newClassStyles = ALLOWED_PLACEHOLDER;
                const styleElement = this.renderer.createElement('style');
                styleElement.innerHTML = `.tableClass > .${newClassName} { ${newClassStyles} }`;
                this.renderer.appendChild(this.grid.el, styleElement);
                this.dynamicallyAddedStyle = styleElement;
            });
        }
        this.magicModeToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean')
                this.magicModeEnabled = element['isMagicEnabled'];
            if (this.magicModeEnabled) {
                // this.grid.column(this.maxColumnsInTable);
                // setTimeout(() => {
                //   this.updateX(this.checkKey, this.emptyColumnsInTable, 'magic');
                // }, 100);
                //! change this later
                this.initializeGridStack();
                // this.gridstackEventListeners();
                if (this.emptyTable) {
                    // let fValue = [];
                    // for (let i = 0; i < 3; i++) {
                    //   let obj: any = { check: false };
                    //   fValue.push(obj);
                    // }
                    setTimeout(() => {
                        this.initializeGridStack();
                    }, 1000);
                    this.element.fValue = [
                        {
                            ' _id': '--',
                            check: false,
                            name: '',
                        },
                        {
                            ' _id': '--',
                            check: false,
                            name: '',
                        },
                        {
                            ' _id': '--',
                            check: false,
                            name: '',
                        },
                    ];
                }
            }
            else {
                //remove borders if any
                // this.initializeGridStack(true);
                // this.element.fValue = '';
                //!THIS IS A TEMPORARY FIX
                //> Need to check why we are using. Commented for because after existing from magic mode change page is called and due to which one extra API is called
                // this.commonService.changePage(0);
                this.gridInitialized = false;
                let preSelectedElement = this.commonService.getSelectedElementKey();
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[2] &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'table');
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[6] &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'column');
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
                if (this.element.childs !== undefined &&
                    this.element.fValue !== undefined) {
                    let objectKeys = Object.keys(this.element.fValue);
                    if (objectKeys.length == 1) {
                        this.element.fValue = [];
                        this.emptyTable = true;
                    }
                }
                setTimeout(() => {
                    this.initializeGridStack();
                }, 100);
            }
            if (this.element &&
                this.element.fValue &&
                Array.isArray(this.element.fValue)) {
                this.element.fValue?.forEach((value, index) => {
                    this.element.fValue[index] = flattenObject2(value);
                    // !dangerous hardcode for checkbox in table
                    this.element.fValue[index]['check'] = false;
                });
            }
            this.columnData = this.element.fValue;
            // if (this.columnData['type'] == 'list')
            // ! edit this for groupBy later
            this.dataSource = new MatTableDataSource(this.element.fValue);
            this.lastColumn = undefined;
        });
        //used for auto resize on delete
        this.widgetDeletedSubscription = this.commonService
            .getWidgetDeleted()
            .subscribe((element) => {
            let widgets = this.grid.getGridItems();
            console.log('THIS IS THE DELETED WIDGET', element);
            widgets.forEach((widget) => {
                if (widget.gridstackNode.id == element.fieldviews_id) {
                    if (this.columns !== undefined) {
                        let columnKeys = Object.keys(this.columns);
                        columnKeys.forEach((columnKey) => {
                            if (this.columns !== undefined &&
                                this.columns[columnKey].fieldviews_id == element.fieldviews_id) {
                                this.tableFieldDeleted(widget, element.fieldviews_id, element);
                            }
                        });
                    }
                    // this.grid.removeWidget(widget);
                }
            });
        });
        //used for auto resize on delete
        this.tableDataLoader = this.commonService
            .getTableDataLoader()
            .subscribe((emit) => {
            this.isLoading = emit;
        });
        this.widgetDragStopSubscription = this.commonService
            .getWidgetDragStop()
            .subscribe((obj) => {
            let element = document.getElementById(this.element._id + this.gridKey + 'table');
            this.grid.batchUpdate(true);
            if (this.droppedOnElement) {
                this.renderer.removeStyle(this.droppedOnElement, 'border-right');
            }
            if (this.droppedOnElement) {
                let lastColumn = this.previousStateOfGridHashMapForResize[this.sortedPreviousStateOfGridHashMapForResize[this.sortedPreviousStateOfGridHashMapForResize.length - 1]];
                if (lastColumn.x + lastColumn.w >
                    this.maxColumnsInTable - this.defaultCols - this.emptyColumnsInTable) {
                    console.log('No Empty spaces in table available');
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Table full, cannot drop'));
                }
                else {
                    let contentElement = obj.element.querySelector('.grid-stack-content');
                    let id = contentElement ? contentElement.id : '';
                    let dropId = obj.element.id;
                    //get info of element on which field is dropped
                    let droppedOver = {
                        x: this.droppedOnElement.getAttribute('gs-x'),
                        y: this.droppedOnElement.getAttribute('gs-y'),
                        w: this.droppedOnElement.getAttribute('gs-w'),
                        id: this.droppedOnElement.getAttribute('gs-id'),
                    };
                    let data = [];
                    let item = {};
                    let emptySpaces = this.sortedPreviousStateOfGridHashMapForResize.indexOf(droppedOver.id);
                    console.log('Dropped over this', id, dropId);
                    if (dropId == 'components') {
                        data = NEW_COMPONENT_DATA[id];
                        data[0].dbConfig.source = this.collection;
                        item = {
                            data: data,
                            action: 'create',
                        };
                    }
                    else if (dropId == 'newFields') {
                        if (id != '15') {
                            data = NEW_FIELDS_DATA[id];
                            data[0].dbConfig.source = this.collection;
                            if (this.element.fType == 19) {
                                data[0].childOf = [this.element._id];
                            }
                            item = {
                                data: data,
                                action: 'create',
                            };
                            let itemComponent = {
                                x: parseInt(droppedOver.x) +
                                    parseInt(droppedOver.w) -
                                    emptySpaces * this.emptyColumnsInTable,
                                y: parseInt(droppedOver.y),
                                cols: 5,
                                rows: 1,
                            };
                            if (data.length > 0 || item.key !== undefined) {
                                //calling modal to set name and key and then resuming usual flow ,calling onemptyCelltable in afterclosed of modal
                                this.openNewFieldDialog(item, itemComponent, id);
                                // this.onEmptyCellTable(item, itemComponent, id);
                                // this.fieldDropped = true;
                            }
                        }
                        else {
                            data = structuredClone(NEW_FIELDS_DATA[id][0]);
                            data['collection'] = this.collection;
                            data['isFieldList'] = true;
                            data['type'] = 'addExistingField';
                            data['gridKey'] = this.gridKey;
                            data['availableSpace'] =
                                this.maxColumnsInTable - this.totalColumnsInTable;
                            data['gridType'] = 'table';
                            data['layout'] = {
                                x: parseInt(droppedOver.x) +
                                    parseInt(droppedOver.w) -
                                    emptySpaces * this.emptyColumnsInTable,
                                y: parseInt(droppedOver.y),
                                cols: 5,
                                rows: 1,
                            };
                            const openDialog = this.dialog.open(AddRecourceModalComponent, {
                                height: '75vh',
                                width: '60vw',
                                data: { ...data, presentIds: getObjectKeys(this.columns) },
                            });
                        }
                    }
                }
            }
            if (element) {
                // Remove all event listeners
                this.eventHandlers.forEach((handlers, element) => {
                    element.removeEventListener('mouseover', handlers.mouseover);
                    element.removeEventListener('mouseleave', handlers.mouseleave);
                });
                // Clear the event handlers map
                this.eventHandlers.clear();
            }
            let gridItems = this.grid.getGridItems();
            gridItems.forEach((item) => {
                this.grid.update(item, {
                    noMove: false,
                    locked: false,
                });
            });
            this.grid.batchUpdate(false);
            if (this.dynamicallyAddedStyle &&
                this.dynamicallyAddedStyle.parentNode === this.grid.el) {
                this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
                this.dynamicallyAddedStyle = null; // Reset reference
            }
        });
        //this is to flatten the backend data like fields{desc} converts to fields.desc
        if (this.element.fValue && this.sfgData.sfg_type === 'list') {
            this.element.fValue.forEach((value, index) => {
                // !Need to check side effect this commented for now for groupby
                // this.element.fValue[index] = flattenObject2(value);
                // !dangerous hardcode for checkbox in table
                if (this.element.fValue[index]['check'] == undefined)
                    this.element.fValue[index]['check'] = false;
            });
            this.element.fValue.forEach((fV, index) => {
                Object.values(this.columns).forEach((col) => {
                    const valueReturn = parseTypeSelectionAndM2MField(col, fV, true);
                    fV[col.key] = valueReturn;
                });
                // console.log('EAZH TABLE ROW ', fV, index,this.element?.tempfValue[index]);
                if (this.element?.tempfValue &&
                    Array.isArray(this.element.tempfValue) &&
                    index < this.element.tempfValue.length &&
                    !this.isInsideTableCard) {
                    const socket = this.socketService.connect(this.commonService, this.collection, this.element.tempfValue[index]._id, this.element.tempfValue[index], fV, this.columns);
                    this.socketsConnected.push({
                        socket: socket,
                        _id: this.element.tempfValue[index]._id,
                    });
                }
            });
        }
        this.columnData = this.element.fValue;
        // if (this.columnData['type'] == 'list')
        // ! edit this for groupBy later
        this.dataSource = new MatTableDataSource(this.element.fValue);
        //This listener is for editing field and fieldView of selected element
        if (!this.isInsideTableCard) {
            this.selectedSubscription = this.commonService
                .getSelectedElement()
                .subscribe((elementKey) => {
                const preSelectedElement = this.commonService.getSelectedElementKey();
                //trying to select table
                if (this.magicModeEnabled &&
                    elementKey.grid == GRID_TYPES[2] &&
                    elementKey.gridKey == this.gridKey &&
                    preSelectedElement.key !== elementKey.key) {
                    console.log('Inside table selection');
                    this.commonService.handleSelect({
                        field: this.element,
                        action: 'edit',
                        parentGrid: 'table',
                    });
                    setTimeout(() => {
                        this.commonService.setSelectedElementKey(elementKey);
                    }, 100);
                    const element = document.getElementById(elementKey.key + this.gridKey + 'tableBorder');
                    this.tableSelected = true;
                    // this.commonService.setMagicModeLoaderListener(true);
                    if (element !== undefined) {
                        this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
                    }
                }
                if (this.magicModeEnabled &&
                    this.columns !== undefined &&
                    elementKey.grid == GRID_TYPES[6] &&
                    elementKey.gridKey == this.gridKey &&
                    preSelectedElement.key !== elementKey.key &&
                    this.columns[elementKey.key] !== undefined) {
                    this.commonService.handleSelect({
                        field: this.columns[elementKey.key],
                        action: 'edit',
                        gridType: elementKey.grid,
                        parentGrid: 'table',
                    });
                    // this.commonService.setMagicModeLoaderListener(true);
                    this.itemSelected = true;
                    setTimeout(() => {
                        this.commonService.setSelectedElementKey(elementKey);
                    }, 100);
                    const element = document.getElementById(elementKey.key + this.gridKey + 'column');
                    if (element !== undefined) {
                        this.renderer.setStyle(element, 'border', '1px solid #30D5C8');
                    }
                }
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[6] &&
                    elementKey.grid !== GRID_TYPES[6] &&
                    this.columns !== undefined &&
                    this.columns[elementKey.key] !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'column');
                    if (element !== undefined && element !== null) {
                        this.renderer.setStyle(element, 'border', 'none');
                    }
                }
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[6] &&
                    preSelectedElement.key !== elementKey.key &&
                    this.columns !== undefined &&
                    this.columns[preSelectedElement.key] !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'column');
                    if (element !== undefined && element !== null) {
                        this.renderer.setStyle(element, 'border', 'none');
                    }
                }
                //This condition de-selects selected element when selected element if clicked
                if (preSelectedElement.grid == GRID_TYPES[6] &&
                    preSelectedElement.grid == elementKey.grid &&
                    preSelectedElement.key == elementKey.key &&
                    this.columns !== undefined &&
                    this.columns[preSelectedElement.key] !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'column');
                    this.commonService.handleSelect({
                        field: this.columns[preSelectedElement.key],
                        action: 'deselect',
                        parentGrid: 'table',
                    });
                    this.itemSelected = false;
                    setTimeout(() => {
                        this.commonService.setSelectedElementKey({
                            key: '',
                            grid: '',
                            gridKey: '',
                        });
                    }, 100);
                    if (element !== undefined && element !== null) {
                        this.renderer.setStyle(element, 'border', 'none');
                    }
                }
                //this condition deselects item when add tab is clicked
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[6] &&
                    elementKey.grid !== GRID_TYPES[6] &&
                    elementKey.key == 'addTab') {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'column');
                    setTimeout(() => {
                        this.commonService.setSelectedElementKey({
                            key: '',
                            grid: '',
                            gridKey: '',
                        });
                    }, 100);
                    // console.log('add tab if', element);
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
                //These are for table
                if (this.magicModeEnabled &&
                    this.columns !== undefined &&
                    elementKey.grid == GRID_TYPES[2] &&
                    this.element !== undefined) {
                    this.commonService.handleSelect({
                        field: this.columns[elementKey.key],
                        action: 'edit',
                        parentGrid: 'table',
                    });
                    this.itemSelected = true;
                    setTimeout(() => {
                        this.commonService.setSelectedElementKey(elementKey);
                    }, 100);
                    const element = document.getElementById(elementKey.key + this.gridKey + 'tableBorder');
                    this.tableSelected = true;
                    if (element !== undefined)
                        this.renderer.setStyle(element, 'border', '4px solid #30D5C8');
                }
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[2] &&
                    elementKey.grid !== GRID_TYPES[2] &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'tableBorder');
                    this.tableSelected = false;
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
                // console.log('Before third if', preSelectedElement, this.gridsterPolicy);
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[2] &&
                    preSelectedElement.key !== elementKey.key &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'tableBorder');
                    this.tableSelected = false;
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
                //This condition de-selects selected element when selected element if clicked
                if (preSelectedElement.grid == GRID_TYPES[2] &&
                    preSelectedElement.grid == elementKey.grid &&
                    preSelectedElement.key == elementKey.key &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'tableBorder');
                    this.commonService.handleSelect({
                        field: this.element,
                        action: 'deselect',
                        parentGrid: 'table',
                    });
                    this.itemSelected = false;
                    setTimeout(() => {
                        this.commonService.setSelectedElementKey({
                            key: '',
                            grid: '',
                            gridKey: '',
                        });
                    }, 100);
                    this.tableSelected = false;
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
                //this condition deselects item when add tab is clicked
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[2] &&
                    elementKey.grid !== GRID_TYPES[2] &&
                    elementKey.key == 'addTab') {
                    const element = document.getElementById(preSelectedElement.key + this.gridKey + 'tableBorder');
                    setTimeout(() => {
                        this.commonService.setSelectedElementKey({
                            key: '',
                            grid: '',
                            gridKey: '',
                        });
                    }, 100);
                    this.tableSelected = false;
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
            });
        }
        // this.commonService.getApplyFilterListener().subscribe((obj: any) => {
        //   this.setGridsterOptions();
        //   this.initializeGridStack();
        // });
    }
    ngOnDestroy() {
        if (this.socketsConnected &&
            this.socketsConnected.length > 0 &&
            !this.isInsideTableCard) {
            this.socketsConnected.forEach((socket) => {
                this.socketService.leaveRoom(this.collection + '_' + socket._id, socket.socket);
            });
        }
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.tableDataLoader)
            this.tableDataLoader.unsubscribe();
        this.selectedSubscription && this.selectedSubscription.unsubscribe();
        this.widgetDragStartSubscription &&
            this.widgetDragStartSubscription.unsubscribe();
        this.widgetDragStopSubscription &&
            this.widgetDragStopSubscription.unsubscribe();
        this.autoResizeSubscription && this.autoResizeSubscription.unsubscribe();
        this.widgetDeletedSubscription &&
            this.widgetDeletedSubscription.unsubscribe();
        this.magicModeToggleSubscription &&
            this.magicModeToggleSubscription.unsubscribe();
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
        if (this.grid) {
            this.grid.destroy(false);
        }
    }
    ngAfterViewInit() {
        setTimeout(() => {
            // this.initializeGridStack();
        }, 100);
        // console.log("Last column before ", this.lastColumn)
        if (this.sfgData.sfg_type == 'list') {
            this.getLastColumn();
        }
        // console.log("Last column after ", this.lastColumn)
    }
    onMouseOver(event, target) {
        this.renderer.setStyle(target, 'border-right', '2px solid #30D5C8');
        this.droppedOnElement = target;
    }
    onMouseLeave(event, target) {
        this.renderer.removeStyle(target, 'border-right');
        this.droppedOnElement = undefined;
    }
    getLastColumn() {
        for (let col in this.columns) {
            if (this.lastColumn) {
                if (this.columns[col]['1240']['layout']['x'] >
                    this.lastColumn['1240']['layout']['x']) {
                    this.lastColumn = this.columns[col];
                }
            }
            else {
                this.lastColumn =
                    this.columns[Object.keys(this.columns)[0]];
            }
        }
    }
    setGridsterOptions() {
        this.cloneColumns = structuredClone(this.columns);
    }
    ngOnChanges(changes) {
        this.setGridsterOptions();
        if (changes['columnData']) {
            if (this.columnData['data'])
                this.dataSource = new MatTableDataSource(this.columnData['data']);
            if (this.columnData['type'])
                this.dataType = this.columnData['type'];
            setTimeout(() => {
                this.initializeGridStack();
            }, 100);
        }
    }
    //---handles resize events to resize table width
    onResize(event) {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            let element = document.getElementById(this.element._id + this.gridKey + 'table');
            let borderElement = document.getElementById(this.element._id + this.gridKey + 'tableBorder');
            let emptySpace = document.getElementById('emptyTableSpace');
            let columnKeys = Object.keys(this.columns || {});
            if (element && borderElement) {
                let width = borderElement.offsetWidth - 6;
                let widthScroll = Math.ceil(((this.magicModeEnabled && !this.isInsideTableCard
                    ? this.maxColumnsInTable
                    : this.totalColumnsInTable) *
                    width) /
                    this.viewPortColumns);
                this.renderer.setStyle(element, 'width', `${widthScroll}px`);
                if (this.magicModeEnabled && !this.isInsideTableCard) {
                    setTimeout(() => {
                        this.cellWidth = this.grid.cellWidth();
                        let totalOccupied = this.totalColumnsInTable +
                            columnKeys.length * this.emptyColumnsInTable;
                        let emptySpaceInPixels = this.maxColumnsInTable * this.cellWidth -
                            totalOccupied * this.cellWidth;
                        this.renderer.setStyle(emptySpace, 'width', `${emptySpaceInPixels}px`);
                        let emptyColumnInPx = totalOccupied * this.cellWidth;
                    }, 50);
                }
                else {
                    this.renderer.setStyle(emptySpace, 'width', '0px');
                }
            }
        }, 50);
    }
    callCta(column, row, index, event) {
        if (event != undefined)
            event.stopPropagation();
        if (!column.access_control ||
            (this.element.editMode && column.key !== 'check') ||
            row['_id'] == '--')
            return;
        const magicModeEnabled = this.commonService.getMagicMode();
        if (!magicModeEnabled) {
            let cta = column.cta;
            //this cta routes
            if (cta !== undefined &&
                column.key !== 'check' &&
                column.key !== 'kebabMenu' &&
                this.clickedCheckBoxes.length == 0 &&
                !this.isM2oCTA(column.cta) &&
                cta['click'].type == 1) {
                cta['click'].detail.url = row['_id'];
                cta['click'].detail.data.params.resourceId = row['_id'];
                column.name = row['name'] != undefined ? row['name'] : row['label']; //!
                this.commonService.callCta(column);
            }
            else if (column.key === 'check') {
                console.log('Check clicked ', column);
                if (column?.edit?.isEditable) {
                    if (index == -1) {
                        this.selectAllCheckBox = !this.selectAllCheckBox;
                        if (this.sfgData.sfg_type === 'group') {
                            this.selectAllToGroupby = structuredClone({
                                value: this.selectAllCheckBox,
                            });
                        }
                        else {
                            this.element.fValue.forEach((value, index) => {
                                this.element.fValue[index]['check'] = this.selectAllCheckBox;
                                if (this.selectAllCheckBox) {
                                    this.clickedCheckBoxes.push(index);
                                }
                                else {
                                    this.clickedCheckBoxes = this.clickedCheckBoxes.filter((v) => v !== index);
                                }
                            });
                        }
                    }
                    else {
                        this.element.fValue[index]['check'] =
                            !this.element.fValue[index]['check'];
                        //this is to get the active state
                        if (this.element.fValue[index]['check'] == true) {
                            this.clickedCheckBoxes.push(index);
                        }
                        else {
                            this.clickedCheckBoxes = this.clickedCheckBoxes.filter((v) => v !== index);
                        }
                        if (this.selectAllCheckBox &&
                            this.element.fValue[index]['check'] == false) {
                            this.selectAllCheckBox = false;
                        }
                        // check if all true
                        let allTrue = true;
                        this.element.fValue.forEach((value, ind) => {
                            if (!this.element.fValue[ind]['check']) {
                                allTrue = false;
                            }
                        });
                        if (allTrue) {
                            this.selectAllCheckBox = true;
                        }
                    }
                    this.dataSource = new MatTableDataSource(this.element.fValue);
                    const filteredIds = this.clickedCheckBoxes.map((index) => this.element.fValue[index]._id);
                    if (column.visible_edit_affectee) {
                        applyAffectee(column.visible_edit_affectee, this.commonService);
                    }
                    if (column.affectee) {
                        // applyAffectee(column.affectee as Array<string>, this.commonService);
                        for (let aff of column.affectee) {
                            if (!!aff &&
                                !!aff.action &&
                                aff.action.includes(AFFECTED_ACTION['onClick'])) {
                                this.commonService.setApplyAffectee(aff);
                            }
                        }
                    }
                    setTimeout(() => {
                        this.initializeGridStack();
                    }, 100);
                    this.commonService.setDeleteTableItems(filteredIds);
                }
            }
            else if (cta !== undefined && cta['click'].type == 0) {
                column.row = row;
                this.commonService.callCta(column);
            }
            else if (column.key !== 'kebabMenu' &&
                this.clickedCheckBoxes.length == 0
            // &&
            // cta !== undefined &&
            // cta['click'].type == 1
            ) {
                let idCTAPolicy = structuredClone(this.idColumnPolicyForCTA);
                if (idCTAPolicy) {
                    let idColumn = idCTAPolicy['1240'];
                    let idCTA = idColumn.cta;
                    idCTA['click'].detail.url = row['_id'];
                    idCTA['click'].detail.data.params.resourceId = row['_id'];
                    idColumn.name = row['name'] != undefined ? row['name'] : row['label'];
                    this.commonService.callCta(idColumn);
                }
            }
            //! dangerous hardcode for checkbox
        }
    }
    tableFieldDeleted(widget, fieldViewId, element) {
        const userCredentials = this.commonService.getUserCredentials();
        let fieldType = element['fieldType'];
        let data = {};
        if (fieldType == 'fieldview') {
            data = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                collection: 'fieldviews',
                // query: [
                //   ['_id', 'in', [element.fieldviews_id]],
                //   // more array can be added
                // ],
                resourceIds: [element.fieldviews_id],
            };
        }
        else if (fieldType == 'field') {
            data = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                collection: 'fields',
                // query: [
                //   ['_id', 'in', [element._id]],
                //   // more array can be added
                // ],
                resourceIds: [element._id],
            };
        }
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.delete(data).subscribe((result) => {
            let removedFieldViewId = false;
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], 'Deleted Successfully', ' Delete'));
            // this.completeViewMap = this.commonService.getCompleteViewMap();
            // this.getViewMap();
            if (this.viewMap != undefined) {
                removedFieldViewId = removeFromViewMap(this.viewMap['body'], fieldViewId);
                if (this.viewMap['header'] && !removedFieldViewId) {
                    removedFieldViewId = removeFromViewMap(this.viewMap['header'], fieldViewId);
                }
                if (this.viewMap['footer'] && !removedFieldViewId) {
                    removedFieldViewId = removeFromViewMap(this.viewMap['footer'], fieldViewId);
                }
            }
            if (removedFieldViewId) {
                this.commonService.setViewDetails(this.viewMap, this.viewMapId);
                const userCredentials = this.commonService.getUserCredentials();
                const viewMapToBeUpdated = {
                    orgs_id: userCredentials.orgId,
                    action: 1,
                    // departments_id: '00000001',
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    data: [
                        {
                            view: this.viewMap,
                            _id: this.viewMapId.substring(0, 8),
                        },
                    ],
                    collection: 'viewmaps',
                    // "viewMapId": "00000001",
                    // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
                };
                // update viewMap
                this.backendService.updateAPI(viewMapToBeUpdated).subscribe((result) => {
                    let apiResponse = returnAPIStatus(result.data);
                    if (apiResponse.success) {
                        console.log('!! response from updateAPI');
                        this.commonService.setCompleteViewMap(result.data[0].data);
                        this.grid.removeWidget(widget);
                        // this.grid.compact();
                        // this.commonService.changePage(0);
                        // this.notifyMain();
                        this.updateCorrespondingFieldViewAfterDelete(fieldViewId, result.data[0].data);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data, result.message));
                    }
                    else {
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Update'));
                    }
                }, (error) => {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                });
            }
        }, (error) => {
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message, 'Delete'));
        });
    }
    updateTableField(fieldId) {
        console.log('Update Table Field Now', fieldId, this.childOfArray);
        let updateData = [];
        for (let field of fieldId) {
            let childOf = [];
            let childOfArray = this.childOfArray[field['_id']];
            if (childOfArray == null || childOfArray == undefined) {
                childOfArray = [];
            }
            childOfArray.forEach((child) => {
                childOf.push(child._id);
            });
            childOf.push(this.element._id);
            updateData.push({
                childOf: childOf,
                _id: field['_id'],
            });
        }
        // let droppedElement = item;
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            action: 1,
            roles_id: userCredentials.roleId,
            data: updateData,
            collection: 'fields',
            // "viewMapId": "00000001",
        };
        this.backendService.updateAPI(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.commonService.changePage(0);
                // this.tableFieldChanged(this.changedItems);
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message, 'Update'));
            }
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
            console.log('search error: ', err);
        });
    }
    onEmptyCellTable(item, itemComponent, id) {
        console.log('DROPPED item', item, itemComponent);
        let droppedElement = item;
        let action = droppedElement['action'];
        const keysInPolicy = Object.keys(this.columns || {});
        if (action === 'create' && droppedElement.data !== undefined) {
            // droppedElement = droppedElement['1240'];
            let fieldViews = droppedElement.data[1];
            let fields = droppedElement.data[0];
            // !SCREEN SIZE HARDCODED
            fieldViews['1240']['layout'].x = itemComponent.x;
            fieldViews['1240']['layout'].y = itemComponent.y;
            fieldViews['1240']['layout'].rows = 1;
            fieldViews['1240']['layout'].cols = 5;
            fieldViews['1240'].visibility = 3;
            fieldViews['1240']['isVisible'] = true;
            fields['typeId'] = ['00000000'];
            let fType = fields['fType'];
            fieldViews['1240'].valRepresentation =
                DEFAULT_VALREPS_FOR_TABLE[fType].read;
            //for aoo fields should not be editable by default
            if (this.element.fType == 19) {
                fieldViews['1240'].readRepresentation =
                    DEFAULT_VALREPS_FOR_TABLE[fType].read;
                fieldViews['1240'].editRepresentation =
                    DEFAULT_VALREPS_FOR_TABLE[fType].edit;
            }
            if (id == '5' || id == '16') {
                this.openValOptionsDialog(fields, fieldViews, item.action);
            }
            else if (id == '6' || id == '7' || id == '8' || id == '9') {
                this.openRelatedDialog(fields, fieldViews, id);
            }
            else {
                this.commonService.setMagicModeLoaderListener(true);
                this.createFields(fields, fieldViews);
            }
        }
        else if (action === 'existingFields' &&
            !keysInPolicy.includes(item._id)) {
            this.createFieldViews(itemComponent, item, 'existingField');
        }
        else {
            this.throwError('Cannot add same field twice');
        }
    }
    throwError(message) {
        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], message));
    }
    openNewFieldDialog(item, itemComponent, id, type) {
        let modalheight;
        // id=='6'||id=='7'||id=='8'||id=='9'?height = '248px': '320px'
        // (id == '4' || id == '16')? '323px' : '248px'
        const openDialog = this.dialog.open(NewFieldModalComponent, {
            height: id == '5' || id == '16' ? '323px' : '248px',
            width: '320px',
            data: {
                id: id,
                item: item,
            },
        });
        openDialog.afterClosed().subscribe((result) => {
            console.log('afterclose of newfieldmodal', result);
            if (result != null || result != undefined) {
                // this.dialogFieldDropped = false
                let updatedItem = result.item;
                this.onEmptyCellTable(updatedItem, itemComponent, id);
                this.fieldDropped = true;
                // this.onEmptyCellTable(updatedItem, layout, id, type)
            }
        });
    }
    //opens related dialog for m2m,m2o
    openRelatedDialog(fields, fieldViews, buttonId) {
        const dialogRef = this.dialog.open(RelatedModalComponent, {
            height: '539px',
            width: '320px',
            data: { buttonId },
        });
        dialogRef.afterClosed().subscribe((result) => {
            if (result?.buttonId &&
                result.buttonId != undefined &&
                result.buttonId != null &&
                result?.object &&
                result?.object != undefined &&
                result?.object != null) {
                if (result.buttonId == '6') {
                    const relations = {
                        source: result.object['dbConfig.source'].key,
                        queryKey: result.object.key,
                        projectionKey: 'name',
                        localKey: '_id',
                    };
                    fields = { ...fields, relation: relations };
                }
                else if (result.buttonId == '7') {
                    const relations = {
                        source: result.object.key,
                        queryKey: '_id',
                        projectionKey: 'name',
                    };
                    fields = { ...fields, relation: relations };
                }
                else if (result.buttonId == '8') {
                    const relations = {
                        source: result.object.key,
                        queryKey: '_id',
                        projectionKey: 'name',
                    };
                    fields = { ...fields, relation: relations };
                }
                this.createFields(fields, fieldViews);
            }
            else {
            }
        });
    }
    //opens val Options dialog
    openValOptionsDialog(fields, fieldViews, action) {
        console.log('valOptions element', fields);
        const dialogRef = this.dialog.open(ValOptionsComponent, {
            height: '41.34rem',
            width: '20rem',
            data: { action, valueType: fields.valueType, title: fields.name },
        });
        dialogRef.afterClosed().subscribe((result) => {
            if (result?.labels &&
                result.labels != undefined &&
                result.labels != null &&
                result?.action &&
                result?.action != undefined &&
                result?.action != null) {
                if (result.action == 'create') {
                    //console.log(result.action, 'bro this is the action for modal');
                    const valOptions = result.labels.map((r) => ({
                        label: r.label,
                        key: r.key,
                    }));
                    //console.log('Fields ', fields, 'fieldViews', fieldViews);
                    //console.log(valOptions, 'The valoptions dialog was closed');
                    fields = { ...fields, valueOptions: valOptions };
                    this.commonService.setMagicModeLoaderListener(true);
                    this.createFields(fields, fieldViews);
                }
            }
        });
    }
    //This is for existing fields
    createFieldViews(itemComponent, item, action) {
        let fieldData = item.data;
        if (fieldData && fieldData.length > 0) {
            let fieldViewData = [];
            let currentX = itemComponent.x;
            for (let field of fieldData) {
                let fieldViews = {
                    name: field['name'],
                    '1240': {
                        layout: {
                            x: currentX,
                            y: 0,
                            rows: 1,
                            cols: 5,
                        },
                        visibility: 3,
                        isVisible: true,
                        valRepresentation: DEFAULT_VALREPS_FOR_TABLE[field['fType']].read,
                        readRepresentation: DEFAULT_VALREPS_FOR_TABLE[field['fType']].read,
                        editRepresentation: DEFAULT_VALREPS_FOR_TABLE[field['fType']].edit,
                        theme: {
                            // 'font-size': '12px !important',
                            'font-weight': '400',
                            color: '#5B6885',
                            cursor: 'pointer',
                        },
                    },
                };
                currentX += 5;
                fieldViewData.push({
                    name: field['key'],
                    fields_id: field['_id'],
                    view: fieldViews,
                });
            }
            const userCredentials = this.commonService.getUserCredentials();
            const data = {
                orgs_id: userCredentials.orgId,
                // departments_id: '00000001',
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                data: fieldViewData,
                action: 1,
                collection: 'fieldviews',
            };
            this.backendService.write(data).subscribe((result) => {
                let apiResponse = returnAPIStatus(result.data);
                if (apiResponse.success) {
                    let viewMapObjs = [];
                    let fieldIds = [];
                    for (let fieldView of result.data) {
                        let viewMapObj = {
                            key: fieldView.data.name,
                            fieldviews_id: fieldView.data._id,
                        };
                        const fieldObj = fieldData.find((obj) => obj._id == fieldView.data.fields_id);
                        viewMapObjs.push(viewMapObj);
                        fieldIds.push(fieldObj);
                    }
                    this.createdFieldView = result.data;
                    this.updateExistingFieldsViewMap(viewMapObjs, fieldIds, result.data);
                }
                else {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                }
            }, (err) => {
                this.commonService.setMagicModeLoaderListener(false);
            });
        }
    }
    updateExistingFieldsViewMap(viewMapObj, fields, fieldViews) {
        //! DANGEROUS HARDCODED FOR LIST VIEW TABLE
        let bodyKeys = Object.keys(this.viewMap.body);
        // console.log('[UPDATE] object received', viewMapObj, fields);
        if (this.viewMap.body[bodyKeys[0]].childs !== undefined) {
            let child = this.viewMap.body[bodyKeys[0]].childs;
            // child[fieldId] = insertObj;
            for (let index in fields) {
                child[fields[index]._id] = viewMapObj[index];
            }
        }
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            action: 1,
            roles_id: userCredentials.roleId,
            data: [
                {
                    view: this.viewMap,
                    _id: this.viewMapId.substring(0, 8),
                },
            ],
            collection: 'viewmaps',
            // "viewMapId": "00000001",
            // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
        };
        // console.log('[UPDATE] these are viewMap ', this.viewMap);
        this.backendService.updateAPI(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.commonService.setCompleteViewMap(result.data[0].data);
                let projection = this.commonService.getFieldProjection();
                let fieldView = this.commonService.getFieldViewsId();
                if (this.element.key)
                    projection[this.element.key][this.droppedFieldKey] = 1;
                fieldView.push(this.droppedFieldViewId);
                this.commonService.setFieldProjection(projection);
                this.commonService.setFieldViewsId(fieldView);
                //here the arguments are little irrelevant
                this.updateCorrespondingFieldView(fields, fieldViews[0].data.view, viewMapObj[0], 'existingField', result.data[0].data);
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
            // this.tableFieldChanged(this.changedItems);
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
        });
        this.callResize = false;
    }
    updateViewMap(fieldId, fieldKey, fieldviews_id, fieldViews, action) {
        //handle a case in if where the obj goes inside child
        let insertObj = {
            fieldviews_id: fieldviews_id,
            key: fieldKey,
        };
        //! DANGEROUS HARDCODED FOR LIST VIEW TABLE
        let bodyKeys = Object.keys(this.viewMap.body);
        if (this.viewMap.body[bodyKeys[0]].childs !== undefined &&
            fieldId !== undefined) {
            let child = this.viewMap.body[bodyKeys[0]].childs;
            child[fieldId] = insertObj;
        }
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            action: 1,
            roles_id: userCredentials.roleId,
            data: [
                {
                    view: this.viewMap,
                    _id: this.viewMapId.substring(0, 8),
                },
            ],
            collection: 'viewmaps',
            // "viewMapId": "00000001",
            // query: [['_id', 'in', [this.viewMapId.substring(0, 8)]]],
        };
        this.backendService.updateAPI(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.commonService.setCompleteViewMap(result.data[0].data);
                let projection = this.commonService.getFieldProjection();
                let fieldView = this.commonService.getFieldViewsId();
                if (this.element.key)
                    projection[this.element.key][this.droppedFieldKey] = 1;
                fieldView.push(this.droppedFieldViewId);
                this.commonService.setFieldProjection(projection);
                this.commonService.setFieldViewsId(fieldView);
                this.commonService.setSelectedElementKey({
                    key: fieldId,
                    grid: GRID_TYPES[6],
                    gridKey: this.gridKey,
                });
                this.updateCorrespondingFieldView(fieldId, fieldViews, fieldviews_id, action, result.data[0].data);
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
            // this.tableFieldChanged(this.changedItems);
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
            console.log('search error: ', err);
        });
        this.callResize = false;
    }
    updateCorrespondingFieldViewAfterDelete(fieldViewId, viewMap) {
        let deletedX = this.previousStateOfGridHashMapForResize[fieldViewId].x;
        let deletedW = this.previousStateOfGridHashMapForResize[fieldViewId].w;
        let lastColumnKey = this.sortedPreviousStateOfGridHashMapForResize[this.sortedPreviousStateOfGridHashMapForResize.length - 1];
        let totalUpdateCalls = 0;
        let totalOccupiedColumnsAfterDelete = 0;
        let emptyColumnsInTableAfterDelete = 0;
        for (let item in this.previousStateOfGridHashMapForResize) {
            let currentX = this.previousStateOfGridHashMapForResize[item].x;
            if (deletedX <= currentX) {
                totalUpdateCalls += 1;
            }
        }
        this.sortedPreviousStateOfGridHashMapForResize.forEach((key) => {
            if (key !== fieldViewId) {
                totalOccupiedColumnsAfterDelete +=
                    this.previousStateOfGridHashMapForResize[key].w;
            }
        });
        //Empty VIEWPORT columns in table after delete
        emptyColumnsInTableAfterDelete =
            this.viewPortColumns - totalOccupiedColumnsAfterDelete;
        if (emptyColumnsInTableAfterDelete < 0) {
            emptyColumnsInTableAfterDelete = 0;
        }
        if (totalUpdateCalls == 0) {
            //This condition auto-resizes second-last column if last column is deleted and there is need of auto-resizing
            if (emptyColumnsInTableAfterDelete > 0) {
                let secondLastColumnKey = this.sortedPreviousStateOfGridHashMapForResize[this.sortedPreviousStateOfGridHashMapForResize.length - 2];
                let contentElement = this.previousStateOfGridHashMapForResize[secondLastColumnKey].el.querySelector('.grid-stack-content');
                let field_id = contentElement
                    ? contentElement.id.substring(0, 8)
                    : '';
                if (this.columns[field_id] !== undefined) {
                    let fields = {};
                    let fieldViews = {};
                    let extra = {};
                    getBifurcatedDataFromField(flattenObj(this.columns[field_id]), fields, fieldViews, extra);
                    fieldViews = unflattenObject(fieldViews);
                    console.log('checking fieldviewId', fieldViewId, fieldViews, field_id);
                    fieldViews['1240'].layout.cols += emptyColumnsInTableAfterDelete;
                    if (this.columns[field_id].fieldviews_id != undefined) {
                        const userCredentials = this.commonService.getUserCredentials();
                        const fieldViewData = {
                            orgs_id: userCredentials.orgId,
                            // departments_id: '00000001',
                            users_id: userCredentials.userId,
                            roles_id: userCredentials.roleId,
                            action: 1,
                            data: [
                                {
                                    view: { ...fieldViews },
                                    _id: this.columns[field_id].fieldviews_id,
                                },
                            ],
                            collection: 'fieldviews',
                            // query: [['_id', 'in', [this.columns[field_id].fieldviews_id]]],
                        };
                        this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                            let apiResponse = returnAPIStatus(fieldViewResult.data);
                            if (apiResponse.success) {
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                                this.commonService.setMagicModeLoaderListener(false);
                                this.commonService.setUpdateDataInPolicyListener({
                                    type: 'delete',
                                    data: {
                                        viewMap: viewMap,
                                        fieldViews: fieldViewResult.data,
                                    },
                                });
                                // this.commonService.changePage(0);
                            }
                            else {
                                this.commonService.setMagicModeLoaderListener(false);
                                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0]
                                    .message));
                            }
                        }, (error) => {
                            this.commonService.setMagicModeLoaderListener(false);
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                        });
                    }
                }
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.commonService.setUpdateDataInPolicyListener({
                    type: 'delete',
                    data: {
                        viewMap: viewMap,
                        fieldViews: [],
                    },
                });
                // this.commonService.changePage(0);
            }
        }
        else {
            let changedData = [];
            for (let item in this.previousStateOfGridHashMapForResize) {
                let currentX = this.previousStateOfGridHashMapForResize[item].x;
                let fieldview_id = this.previousStateOfGridHashMapForResize[item].id;
                let contentElement = this.previousStateOfGridHashMapForResize[item].el.querySelector('.grid-stack-content');
                let field_id = contentElement
                    ? contentElement.id.substring(0, 8)
                    : '';
                if (deletedX <= currentX && field_id !== '' && this.columns) {
                    if (this.columns[field_id] !== undefined) {
                        let fields = {};
                        let fieldViews = {};
                        let extra = {};
                        getBifurcatedDataFromField(flattenObj(this.columns[field_id]), fields, fieldViews, extra);
                        fieldViews = unflattenObject(fieldViews);
                        console.log('fieldviewId check', fieldViews, fieldview_id, fieldViewId);
                        if (fieldViews['1240'].layout !== undefined) {
                            fieldViews['1240'].layout.x =
                                fieldViews['1240'].layout.x - deletedW;
                        }
                        //This is for autoResize
                        if (item == lastColumnKey) {
                            console.log('Auto-Resizing last column');
                            fieldViews['1240'].layout.cols += emptyColumnsInTableAfterDelete;
                        }
                        if (this.columns[field_id].fieldviews_id != undefined &&
                            fieldview_id != fieldViewId) {
                            //dont update deleted fieldview
                            changedData.push({
                                view: { ...fieldViews },
                                _id: this.columns[field_id].fieldviews_id,
                            });
                        }
                    }
                }
            }
            if (changedData.length > 0) {
                const userCredentials = this.commonService.getUserCredentials();
                const fieldViewData = {
                    orgs_id: userCredentials.orgId,
                    // departments_id: '00000001',
                    users_id: userCredentials.userId,
                    action: 1,
                    roles_id: userCredentials.roleId,
                    data: changedData,
                    collection: 'fieldviews',
                    // query: [['_id', 'in', [this.columns[field_id].fieldviews_id]]],
                };
                this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                    let apiResponse = returnAPIStatus(fieldViewResult.data);
                    if (apiResponse.success) {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                        this.commonService.setMagicModeLoaderListener(false);
                        this.commonService.setUpdateDataInPolicyListener({
                            type: 'delete',
                            data: {
                                viewMap: viewMap,
                                fieldViews: fieldViewResult.data,
                            },
                        });
                        // this.commonService.changePage(0);
                        totalUpdateCalls = 0;
                    }
                    else {
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message));
                    }
                }, (error) => {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                });
            }
            else {
                //if no change and api not called, set loader to false
                this.commonService.setMagicModeLoaderListener(false);
                this.commonService.setUpdateDataInPolicyListener({
                    type: 'delete',
                    data: {
                        viewMap: viewMap,
                        fieldViews: [],
                    },
                });
            }
        }
    }
    updateCorrespondingFieldView(fieldId, fieldViews, fieldviews_id, action, viewMap) {
        let droppedX = fieldViews['1240'].layout.x;
        let totalUpdateCalls = 0;
        for (let item in this.previousStateOfGridHashMapForResize) {
            let currentX = this.previousStateOfGridHashMapForResize[item].x;
            if (droppedX <= currentX) {
                totalUpdateCalls += 1;
            }
        }
        if (totalUpdateCalls == 0) {
            if (this.element.fType == 19 && action == 'existingField') {
                this.updateTableField(fieldId);
            }
            else {
                //remove this - this is called when field is dropped after last column
                // this.commonService.changePage(0);
                this.commonService.setUpdateDataInPolicyListener({
                    type: 'create',
                    data: {
                        viewMap: viewMap,
                        fieldViews: this.createdFieldView,
                        field: this.createdField,
                        update: [],
                    },
                });
            }
        }
        else {
            let changedData = [];
            for (let item in this.previousStateOfGridHashMapForResize) {
                let currentX = this.previousStateOfGridHashMapForResize[item].x;
                let fieldview_id = this.previousStateOfGridHashMapForResize[item].id;
                let contentElement = this.previousStateOfGridHashMapForResize[item].el.querySelector('.grid-stack-content');
                let field_id = contentElement
                    ? contentElement.id.substring(0, 8)
                    : '';
                if (droppedX <= currentX && field_id !== '' && this.columns) {
                    if (this.columns[field_id] !== undefined) {
                        let fields = {};
                        let fieldViews = {};
                        let extra = {};
                        getBifurcatedDataFromField(flattenObj(this.columns[field_id]), fields, fieldViews, extra);
                        fieldViews = unflattenObject(fieldViews);
                        if (fieldViews['1240'].layout !== undefined) {
                            //in case of existing field fieldId will be array
                            if (Array.isArray(fieldId)) {
                                fieldViews['1240'].layout.x =
                                    fieldViews['1240'].layout.x +
                                        fieldId.length * this.defaultCols;
                            }
                            else {
                                fieldViews['1240'].layout.x =
                                    fieldViews['1240'].layout.x + this.defaultCols;
                            }
                        }
                        if (this.columns[field_id].fieldviews_id != undefined) {
                            changedData.push({
                                view: { ...fieldViews },
                                _id: this.columns[field_id].fieldviews_id,
                            });
                        }
                        console.log('This is the changed fieldview', fieldViews);
                    }
                }
            }
            if (changedData.length > 0) {
                const userCredentials = this.commonService.getUserCredentials();
                const fieldViewData = {
                    orgs_id: userCredentials.orgId,
                    // departments_id: '00000001',
                    users_id: userCredentials.userId,
                    action: 1,
                    roles_id: userCredentials.roleId,
                    data: changedData,
                    collection: 'fieldviews',
                    // query: [['_id', 'in', [this.columns[field_id].fieldviews_id]]],
                };
                this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                    let apiResponse = returnAPIStatus(fieldViewResult.data);
                    if (apiResponse.success) {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                        totalUpdateCalls == 0;
                        if (this.element.fType == 19 && action == 'existingField') {
                            //for updating childOf in table
                            this.updateTableField(fieldId);
                        }
                        else {
                            // this.commonService.changePage(0);
                            this.commonService.setUpdateDataInPolicyListener({
                                type: 'create',
                                data: {
                                    viewMap: viewMap,
                                    fieldViews: this.createdFieldView,
                                    field: this.createdField,
                                    update: fieldViewResult.data,
                                },
                            });
                        }
                        console.log('field updated', fieldViewResult);
                    }
                    else {
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message));
                    }
                }, (error) => {
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                });
            }
        }
    }
    createFields(fields, fieldViews) {
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [fields],
            viewMapId: this.viewMapId.substring(0, 8),
            collection: 'fields',
            action: 1,
        };
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                this.droppedFieldKey = result.data[0].data._id;
                this.createdField = result.data;
                this.createNewFieldViews(fieldViews, result.data[0].data);
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
        });
    }
    // This creates field views on drag and drop of new fields
    createNewFieldViews(fieldViews, field) {
        let fieldId = field._id || '';
        let fieldKey = field.key || '';
        this.droppedFieldKey = fieldKey;
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [
                {
                    name: fieldId,
                    fields_id: fieldId,
                    view: fieldViews,
                },
            ],
            collection: 'fieldviews',
            action: 1,
        };
        this.backendService.write(data).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                let viewMapObj = {
                    key: fieldKey,
                    fieldviews_id: result.data[0].data._id,
                };
                this.createdFieldView = result.data;
                this.droppedFieldViewId = result.data[0].data._id;
                let floatingWindow = { ...field, ...result.data[0].data };
                floatingWindow['_id'] = fieldId;
                floatingWindow['field_id'] = fieldId;
                floatingWindow['fieldviews_id'] = result.data[0].data._id;
                this.commonService.handleSelect({
                    field: floatingWindow,
                    action: 'create', // can be existingField
                    parentGrid: 'table',
                });
                this.updateViewMap(fieldId, fieldKey, result.data[0].data._id, fieldViews, 'create');
                // this.insertInViewMap(viewMapObj, field, result.savedData);
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
        });
    }
    handleSelect(element, event) {
        event.stopPropagation();
        if (this.magicModeEnabled) {
            element['isTable'] = 'true';
            this.commonService.handleSelect({
                field: element,
                action: 'edit',
                parentGrid: 'table',
            });
        }
    }
    openTableProperties(element) {
        if (this.magicModeEnabled) {
            element['isTable'] = 'true';
            this.commonService.handleSelect({
                field: element,
                action: 'edit',
                parentGrid: 'table',
            });
        }
    }
    selectItem(item, event) {
        if (!this.isInsideTableCard)
            event.stopPropagation();
        if (this.magicModeEnabled && !this.isInsideTableCard) {
            if (item !== undefined) {
                this.commonService.setSelectedElement({
                    key: item,
                    grid: GRID_TYPES[6],
                    gridKey: this.gridKey,
                });
            }
        }
    }
    selectItemTable(item, event) {
        event.stopPropagation();
        if (this.magicModeEnabled) {
            if (item !== undefined)
                this.commonService.setSelectedElement({
                    key: item,
                    grid: GRID_TYPES[2],
                    gridKey: this.gridKey,
                });
        }
    }
    opened() {
        let element = document.getElementById('hamburger');
        if (element && this.columns) {
            if (this.gridHam) {
                this.gridHam.destroy(false); // Destroy the existing GridStack instance to reinitialize
            }
            let rowOptions = {
                animate: false,
                handle: '.drag',
                disableDrag: false,
                disableResize: true,
                cellHeight: 32,
                margin: 0,
                column: 12,
                minRow: Object.keys(this.columns).length - 1,
                maxRow: Object.keys(this.columns).length - 1,
                float: true,
                acceptWidgets: false,
                draggable: {
                    handle: '.dragIcon',
                    scroll: false,
                },
                resizable: {
                    handles: 'e, se, s, sw, w',
                },
            };
            this.gridHam = GridStack.init(rowOptions, element);
            this.gridHam.on('change', (event, items) => {
                this.repositionColumns(items);
            });
            this.gridHam.on('dragstart', (event, items) => {
                const newClassName = 'grid-stack-placeholder';
                let newClassStyles = '';
                // Define a new CSS class
                newClassStyles = ALLOWED_PLACEHOLDER;
                // Create a <style> element and append it to the grid.el
                const styleElement = this.renderer.createElement('style');
                styleElement.innerHTML = `.hamburgerOptions > .${newClassName} { ${newClassStyles} }`;
                this.renderer.appendChild(this.gridHam.el, styleElement);
                this.dynamicallyAddedStyle = styleElement;
            });
            this.gridHam.on('dragstop', (event, items) => {
                if (this.dynamicallyAddedStyle &&
                    this.dynamicallyAddedStyle.parentNode === this.grid.el) {
                    this.renderer.removeChild(this.gridHam.el, this.dynamicallyAddedStyle);
                    this.dynamicallyAddedStyle = null; // Reset reference
                }
            });
        }
    }
    close() {
        if (this.gridHam) {
            setTimeout(() => {
                this.gridHam.destroy(false); // Destroy the existing GridStack instance to reinitialize
            }, 200);
        }
    }
    repositionColumns(item) {
        this.commonService.setMagicModeLoaderListener(true);
        if (this.magicModeEnabled) {
            let hamKeys = this.grid
                .getGridItems()
                .map((item) => ({
                x: parseInt(item.getAttribute('gs-x') || '1'),
                y: parseInt(item.getAttribute('gs-y') || '1'),
                h: parseInt(item.getAttribute('gs-h') || '1'),
                w: parseInt(item.getAttribute('gs-w') || '1'),
                id: item.getAttribute('gs-id'),
                el: item,
            }))
                .sort((a, b) => {
                const valueA = a.x;
                const valueB = b.x;
                return valueA - valueB;
            });
            let changedKeys = this.gridHam
                .getGridItems()
                .map((item) => ({
                x: parseInt(item.getAttribute('gs-x') || '1'),
                y: parseInt(item.getAttribute('gs-y') || '1'),
                h: parseInt(item.getAttribute('gs-h') || '1'),
                w: parseInt(item.getAttribute('gs-w') || '1'),
                id: item.getAttribute('gs-id'),
                field_id: item.id,
                el: item,
            }))
                .sort((a, b) => {
                const valueA = a.y || 0;
                const valueB = b.y || 0;
                return valueA - valueB;
            });
            let updatedFieldViewX = {};
            updatedFieldViewX[changedKeys[0]['id']] = hamKeys[0].x + hamKeys[0].w;
            // hamKeys.shift();
            // console.log('Changed items', item, hamKeys, changedKeys);
            changedKeys.forEach((key, i) => {
                if (i !== 0) {
                    let currentW = hamKeys.find((a) => a.id == changedKeys[i - 1].id) || {
                        w: 1,
                    };
                    updatedFieldViewX[changedKeys[i]['id']] =
                        updatedFieldViewX[changedKeys[i - 1].id] + currentW.w;
                }
            });
            let changedData = [];
            changedKeys.forEach((key, i) => {
                if (key !== '' && this.columns && key.id !== undefined) {
                    let fields = {};
                    let fieldViews = {};
                    let extra = {};
                    getBifurcatedDataFromField(flattenObj(this.columns[key.field_id]), fields, fieldViews, extra);
                    fieldViews = unflattenObject(fieldViews);
                    if (fieldViews['1240'].layout.x != updatedFieldViewX[key.id]) {
                        if (fieldViews['1240'].layout !== undefined) {
                            fieldViews['1240'].layout.x = updatedFieldViewX[key.id];
                        }
                        if (this.columns[key.field_id].fieldviews_id != undefined) {
                            changedData.push({
                                view: { ...fieldViews },
                                _id: this.columns[key.field_id].fieldviews_id,
                            });
                        }
                    }
                }
            });
            if (changedData.length > 0) {
                const userCredentials = this.commonService.getUserCredentials();
                const fieldViewData = {
                    orgs_id: userCredentials.orgId,
                    // departments_id: '00000001',
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    action: 1,
                    data: changedData,
                    collection: 'fieldviews',
                    // "viewMapId": "00000001",
                };
                this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                    let apiResponse = returnAPIStatus(fieldViewResult.data);
                    if (apiResponse.success) {
                        this.commonService.setMagicModeLoaderListener(false);
                        // this.commonService.changePage(0);
                        this.commonService.setUpdateDataInPolicyListener({
                            type: 'reorder',
                            data: {
                                update: fieldViewResult.data,
                            },
                        });
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                    }
                    else {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message));
                    }
                }, (error) => {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                });
            }
        }
    }
    ctaFunctionCaller(element) {
        if (element.cta) {
            if (element.cta['click'].detail?.url) {
                const functionName = element.cta['click'].detail?.url;
                switch (functionName) {
                    case 'addExistingField':
                        this.addExistingField(element);
                        break;
                }
            }
        }
    }
    addExistingField(element) {
        let cta = element.cta;
        let gridKey = cta?.click?.detail?.gridKey;
        let layout = cta?.click?.detail?.layout;
        if (gridKey == this.gridKey) {
            let data = cta?.click?.detail?.data;
            let item = {
                action: 'existingFields',
                data: data,
            };
            const userCredentials = this.commonService.getUserCredentials();
            let fields = {};
            if (data && Array.isArray(data)) {
                for (let field of data) {
                    fields[field.key] = 1;
                    if (this.element.fType == 19) {
                        this.childOfArray[field['_id']] = field['childOf'];
                    }
                }
                let readData = {
                    orgs_id: userCredentials.orgId,
                    users_id: userCredentials.userId,
                    roles_id: userCredentials.roleId,
                    fields: fields,
                    fieldViews: [],
                    collection: this.collection,
                };
                //read api to insert in policy
                this.backendService.readv4(readData).subscribe((result) => {
                    this.createdField = [];
                    for (let field of result.result.fields) {
                        this.createdField.push({
                            data: field,
                        });
                    }
                    this.onEmptyCellTable(item, layout, '');
                }, (error) => {
                    console.log('!! error from read');
                    this.commonService.setMagicModeLoaderListener(false);
                    this.isLoading = false;
                });
                this.fieldDropped = true;
            }
        }
    }
    //function to check if cta is for m2o field(to be ignored in listview)
    isM2oCTA(cta) {
        return (this.isListView &&
            cta?.click?.type !== undefined &&
            Number.isInteger(cta.click.type) &&
            typeof cta.click.detail?.url === 'string' &&
            cta.click.detail.url.includes('m2o'));
    }
    //listens to changes in table and sets to fValue
    setProperty(event, index) {
        let fValue = this.element.fValue;
        let value = event.value;
        let key = event.key;
        if (fValue && fValue.length > 0) {
            let row = fValue[index];
            if (row) {
                console.log('setting this property', event, index);
                row[key] = value;
            }
        }
        this.element.fValue = fValue;
        this.columnData = fValue;
        this.fullData = fValue;
        this.dataSource = new MatTableDataSource(this.element.fValue);
        // console.log('eventt  ',event, index, this.columnData);
    }
    //tooltip for developer mode
    getTooltipContent(column) {
        return `
      ${column.key},
      ${column.value.fieldviews_id},
      ${this.viewMapId.substring(0, 8)}
    `;
    }
    handleAllSelectFromGroup(value) {
        console.log('Handle all select from group value ', value);
        this.selectAllCheckBox = value;
        // this.selectAllToGroupby = value;
    }
    getDropdownValues(value, column) {
        if (value != null) {
            if (column.fType == 7) {
                if (typeof value == 'object' && !Array.isArray(value)) {
                    return value._id;
                }
                else {
                    return value;
                }
            }
            else if (column.fType == 8) {
                if (typeof value == 'object' && Array.isArray(value)) {
                    let returnValue = [];
                    value.forEach((val) => {
                        returnValue.push(val._id);
                    });
                    return returnValue;
                }
                else {
                    return value;
                }
            }
            else {
                return value;
            }
        }
    }
};
__decorate([
    ViewChild('header')
], TableComponent.prototype, "tableHeader", void 0);
__decorate([
    ViewChild('body')
], TableComponent.prototype, "tableBody", void 0);
__decorate([
    Input()
], TableComponent.prototype, "columnWidth", void 0);
__decorate([
    Input()
], TableComponent.prototype, "viewMap", void 0);
__decorate([
    Input()
], TableComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], TableComponent.prototype, "columnData", void 0);
__decorate([
    Input()
], TableComponent.prototype, "printHeader", void 0);
__decorate([
    Input()
], TableComponent.prototype, "element", void 0);
__decorate([
    Input()
], TableComponent.prototype, "sfgData", void 0);
__decorate([
    Input()
], TableComponent.prototype, "gridKey", void 0);
__decorate([
    Input()
], TableComponent.prototype, "columns", void 0);
__decorate([
    Input()
], TableComponent.prototype, "fullData", void 0);
__decorate([
    Input()
], TableComponent.prototype, "appliedGroup", void 0);
__decorate([
    Input()
], TableComponent.prototype, "calledFromTableGroupby", void 0);
__decorate([
    Input()
], TableComponent.prototype, "isInsideTableCard", void 0);
__decorate([
    Input()
], TableComponent.prototype, "sourceFieldView", void 0);
__decorate([
    HostListener('window:resize', ['$event'])
], TableComponent.prototype, "onResize", null);
TableComponent = __decorate([
    Component({
        selector: 'app-table',
        templateUrl: './table.component.html',
        styleUrls: ['./table.component.scss'],
    })
], TableComponent);
export { TableComponent };
//# sourceMappingURL=table.component.js.map