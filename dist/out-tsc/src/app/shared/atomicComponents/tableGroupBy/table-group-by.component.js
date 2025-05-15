import { __decorate } from "tslib";
import { Component, EventEmitter, Input, Output, ViewChildren, } from '@angular/core';
import { addUnits, applyAffectedv2, applyAffectee, findObjectByKey, getCSSRuleValue, isPresent, newGETFormat, parseTypeSelectionAndM2MField, } from 'src/app/utilities/helpers';
import { Subject } from 'rxjs';
import { AFFECTED_ACTION, REV_TYPE_ENUM, REV_VAL_REPRESENTATION, VAL_REPRESENTATION, fValueTransformBasedOnValRepresentation, } from 'src/app/utilities/constants/constants';
let TableGroupByComponent = class TableGroupByComponent {
    set selectAllFromTable(val) {
        console.log('Table groupby select all data ', val.value);
        if (val.value === false)
            this.selectedIds = [];
        this.checkAllListData(this.dataSource, val.value);
        console.log('Table groupby select all data updated dataSource ', this.dataSource);
    }
    constructor(commonService, backendService, activatedRoute, router, renderer) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.activatedRoute = activatedRoute;
        this.router = router;
        this.renderer = renderer;
        this.dynamicHeight = 500;
        this.sourceFieldView = '';
        this.panelOpenedEvent = new EventEmitter();
        this.panelClosedEvent = new EventEmitter();
        this.listCheckboxEvent = new EventEmitter();
        this.isGroupbyLoading = false;
        this.groupbyLoadCounter = 0;
        this.selectedTree = {};
        this.parentHeight = 0;
        this.expanded = false;
        this.isPanelClosing = false;
        this.VAL_REPRESENTATION = VAL_REPRESENTATION;
        this.displayColumns = [];
        this.clickedCheckBoxes = [];
        this.selectAllCheckBox = false;
        this.checkKey = '';
        this.magicModeEnabled = false;
        this.activatePage = 1;
        this.selectedIds = [];
        this.visibleIds = [];
    }
    ngOnInit() {
        this.isListView = this.router.url.includes('list');
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            console.log('$paramssss', params);
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
            if (params['tabId'] == undefined) {
                this.router.navigateByUrl('noPageFound');
            }
            //re-init flag when route params are changed
            if (params['magic'] != undefined &&
                params['magic'] == 'true' &&
                this.commonService.getMagicModeAccess() == true) {
                this.isMagicModeEnabled = true;
            }
            else {
                this.isMagicModeEnabled = false;
            }
        });
        if (this.element.childs)
            this.childs = this.element.childs;
        this.hamburgerItems = structuredClone(this.childs) || {};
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
        this.idColumnPolicyForCTA = this.childs[IDKey];
        this.magicModeEnabled = this.commonService.getMagicMode();
        // this.dynamicHeight = this.dataSource.data.length * 52;
        // to recursively load previously selected gorupbys when coming back from another page
        let selected = this.commonService.getGroupbySelected();
        if (Object.keys(selected.selectedTree).length > 0) {
            //also update selectedtree
            this.selectedTree = selected.selectedTree;
            this.getSelectedGroups(this.dataSource, selected.selectedTree);
        }
    }
    applyAffecteeInTable(group) {
        const gridsterPolicy = this.commonService.getGridsterPolicy();
        console.log('$tablecard applyAffecteeInTable', gridsterPolicy['body']);
        for (let table in gridsterPolicy['body']) {
            console.log('$tablecard perPOl ', table);
            for (let pol in gridsterPolicy['body'][table].childs) {
                if (gridsterPolicy['body'][table].childs) {
                    const perPol = gridsterPolicy['body'][table].childs[pol];
                    console.log('$tablecard perPOl ', perPol);
                    if ((!!perPol.affectee && perPol.affectee.length != 0) ||
                        (!!perPol['1240'] &&
                            !!perPol['1240'].affectee &&
                            perPol['1240'].affectee.length != 0)) {
                        const affectee = perPol.affectee;
                        console.log('$tablecard Per pol affectee is here $tablecard', affectee);
                        for (let aff of affectee) {
                            if (!!aff.action &&
                                aff.action.includes(AFFECTED_ACTION['onLoad'])) {
                                console.log('Logging the state of componentPolicy listview', gridsterPolicy, aff);
                                const tableField = 
                                //  structuredClone(
                                findObjectByKey(gridsterPolicy['body'], this.element.key + '');
                                // );
                                group.childs?.data.find((rowValue) => {
                                    // commonService.setApplyAffectee(aff);
                                    if (gridsterPolicy != null && aff) {
                                        // setTimeout(() => {
                                        rowValue = applyAffectedv2({ field: aff }, gridsterPolicy, this.commonService, false, true, rowValue);
                                        tableField.fValue = group.childs.data.map((row) => {
                                            if ((row.idx !== undefined &&
                                                rowValue.idx !== undefined &&
                                                row.idx === rowValue.idx) ||
                                                (row.idx === undefined &&
                                                    rowValue.idx === undefined &&
                                                    row._id === rowValue._id)) {
                                                console.log('$changing row due to affected ', row, rowValue, row.idx == rowValue.idx, row._id == rowValue._id);
                                                row = rowValue;
                                            }
                                            console.log(row, 'HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH');
                                            return row;
                                        });
                                        group.childs.data = tableField.fValue;
                                        console.log('$tablecard $rowID ', tableField._id, rowValue);
                                        this.commonService.setTableCardAffectedChanges(tableField);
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
        }
    }
    panelOpened($group) {
        // this.updateAllHeights(false, null);
        // this.updateParentHeights(group);
        //console.log('dataaaa', this.dataSource);
        if ($group.check) {
            this.setAutoScroll($group);
        }
        // this.panelOpenedEvent.emit(group);
        // $group['paginator'] = {
        //   fValue: $group.count,
        //   itemPerPage: 5,
        //   pageNumber: 1,
        //   type: 'group',
        // };
        // if (!$group.check) {
        //   if ($group.parent == undefined) {
        //     this.commonService.setSelectedGroupBy(null);
        //     this.commonService.setPreviousSelectedGroupBy(null);
        //   }
        //   this.commonService.setExpansionOpenGroupBy($group);
        //   // this.expanded = true;
        // }
    }
    getViewData(query, projection, fieldviews_id, group) {
        //subject to emit event when api call is complete
        const result$ = new Subject();
        const tableKeys = this.commonService.getTableKeys();
        const { limit: limitC, sort: sortC } = this.commonService.getLimitAndSort();
        let tablekey = tableKeys.find((tablekey) => {
            return tablekey.elementType == 0;
        });
        let skip = '';
        let limit = '';
        let sort = '';
        skip = `${tablekey.key} skip ${limitC * (this.activatePage - 1)}`;
        //> update here to get skip, limit and sort from result of getView
        // if (this.limitFromViewMap != undefined) {
        limit = `${tablekey.key} limit ${limitC}`;
        // } else {
        //   limit = '';
        // }
        //skip = `${tableKeys[0]} skip 0`;
        if (sortC != undefined) {
            sort = sortC;
        }
        else {
            sort = '';
        }
        let projectionTemp = structuredClone(projection);
        let newFieldFormat = newGETFormat(projectionTemp, query, tableKeys, '', skip, limit, sort);
        console.log('input in get view data....', structuredClone(skip), structuredClone(limit), tableKeys, structuredClone(projection), query, ' newFieldFormat ', structuredClone(newFieldFormat));
        const userCredentials = this.commonService.getUserCredentials();
        const filterObj = this.commonService.getFilter()[this.sourceFieldView];
        let grpArr = [];
        let currGrp;
        tableKeys.forEach((tableKey) => {
            if (filterObj.parameters != undefined && filterObj.parameters) {
                filterObj.parameters.forEach((fObj) => {
                    if (fObj.type == 'value') {
                        newFieldFormat[tableKey.key]['search'] =
                            newFieldFormat[tableKey.key]['search'] != undefined
                                ? newFieldFormat[tableKey.key]['search'] +
                                    ` ${fObj.key} regex '${fObj.editableValue}'`
                                : `${fObj.key} regex '${fObj.editableValue}'`;
                    }
                    else if (fObj.type == 'operator') {
                        newFieldFormat[tableKey.key]['search'] =
                            newFieldFormat[tableKey.key]['search'] != undefined
                                ? newFieldFormat[tableKey.key]['search'] + ` ${fObj.key} `
                                : `${fObj.key} `;
                    }
                });
                // console.log("after assigning chips to search",obj.filterObj.search)
            }
            else if (filterObj.searchText != undefined &&
                filterObj.searchText.length > 0) {
                newFieldFormat[tableKey.key]['search'] =
                    `name regex '${filterObj.searchText}'`;
            }
            else if (filterObj.search != undefined &&
                filterObj.search.length > 0) {
                newFieldFormat[tableKey.key]['search'] = filterObj.search;
            }
        });
        // if (filterObj.search != undefined && filterObj.search.length > 0) {
        //   tableKeys.forEach((tableKey: any) => {
        //     newFieldFormat[tableKey.key]['search'] = filterObj.search;
        //   });
        // }
        if (group.groupby.groupBy != undefined &&
            group.groupby.groupBy.length > 0) {
            grpArr = group.groupby.groupBy.split(' ').splice(1);
            this.commonService.setGroupByArr(structuredClone(grpArr));
            currGrp = grpArr.shift();
            // this.currGrp = grpArr[0];
            // if (grpArr.length > 1) {
            tableKeys.forEach((tableKey) => {
                if (currGrp) {
                    newFieldFormat[tableKey.key]['groupBy'] =
                        tableKey.key + " groupBy '" + currGrp + "'";
                }
                else {
                    delete newFieldFormat[tableKey.key]['groupBy'];
                }
            });
            // }
        }
        else {
            grpArr = [];
            this.commonService.setGroupByArr(grpArr);
            // this.currGrp = '';
        }
        tableKeys.forEach((tableKey) => {
            const queryField = group.groupby.groupBy.split(' ')[0];
            if (group.groupby.query) {
                newFieldFormat[tableKey.key]['query'] += group.groupby.query;
                if (queryField) {
                    newFieldFormat[tableKey.key]['query'] += ` and ${queryField} ${group.value == 'Others' ? 'exists' : 'eq'} ${group.value == 'Others'
                        ? false
                        : typeof group.value === 'string'
                            ? "'" + group.value + "'"
                            : group.value}`;
                }
            }
            else {
                if (queryField) {
                    newFieldFormat[tableKey.key]['query'] += `${queryField} ${group.value == 'Others' ? 'exists' : 'eq'} ${group.value == 'Others'
                        ? false
                        : typeof group.value === 'string'
                            ? "'" + group.value + "'"
                            : group.value}`;
                }
            }
        });
        tableKeys.forEach((tableKey) => {
            if (newFieldFormat[tableKey.key] &&
                newFieldFormat[tableKey.key]['query'].length <= 0) {
                delete newFieldFormat[tableKey.key]['query'];
            }
        });
        if (tableKeys.length === 1) {
            const tableKey = tableKeys[0].key;
            if (!!newFieldFormat.paginator && !!newFieldFormat[tableKey]) {
                console.log('input for filter... updatedd');
                newFieldFormat.paginator = { _id: 1 };
                if (newFieldFormat[tableKey].query)
                    newFieldFormat.paginator.query = newFieldFormat[tableKey].query;
                if (newFieldFormat[tableKey].search)
                    newFieldFormat.paginator.search = newFieldFormat[tableKey].search;
                if (newFieldFormat[tableKey].groupBy && currGrp)
                    newFieldFormat.paginator.groupBy = newFieldFormat[tableKey].groupBy;
                else
                    delete newFieldFormat.paginator.groupBy;
            }
        }
        const data = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            fields: newFieldFormat,
            fieldViews: fieldviews_id,
            collection: this.collection,
            // showHidden: this.showHiddenElement,
        };
        console.log('input in read...', structuredClone(data));
        // this.commonService.setDeleteTableItems([]);
        // this.commonService.setTableDataLoader(true);
        this.backendService.readv4(data).subscribe((result) => {
            // group.loading = true;
            console.log('!! response from read', result);
            // makeGridsterPolicy()
            // makeGridsterPolicy()
            // ! softCode this later
            if (result.result.data) {
                let tempFilterObj = {};
                tableKeys.forEach((tableKey) => {
                    if (tableKey.key == 'listTable') {
                        if (newFieldFormat[tableKey.key]['search'])
                            tempFilterObj['search'] =
                                newFieldFormat[tableKey.key]['search'];
                        if (newFieldFormat[tableKey.key]['query'])
                            tempFilterObj['query'] = newFieldFormat[tableKey.key]['query'];
                    }
                });
                const listTable = result.result.data.listTable;
                listTable.forEach((fV, index) => {
                    Object.values(this.childs).forEach((col) => {
                        const valueReturn = parseTypeSelectionAndM2MField(col, fV, true);
                        fV[col.key] = valueReturn;
                        if (col &&
                            col['1240'] &&
                            isPresent(col['1240'].valRepresentation) &&
                            isPresent(fValueTransformBasedOnValRepresentation[col['1240'].valRepresentation])) {
                            const transformObject = fValueTransformBasedOnValRepresentation[col['1240'].valRepresentation];
                            console.log('$USE UNIT', col?.unit);
                            if (transformObject.useUnits) {
                                addUnits(col);
                            }
                        }
                    });
                    // Object.values(this.childs).forEach((col) => {
                    //   let currentX = 0;
                    //   if ( col['1240'].isVisible) {
                    //     col['1240'].layout.x = currentX;
                    //     currentX += col['1240'].layout.cols || 5
                    //   }
                    //   console.log('invisible columns ',  col['1240'].layout.x,currentX,col.name,col['1240'].layout.cols )
                    // })
                    console.log('$groupBy value ', listTable, fV);
                });
                if (!!listTable && Array.isArray(listTable)) {
                    group.opened = true;
                    if (!group.childs)
                        group.childs = {};
                    group.childs.data = listTable.map((d) => {
                        d.sfg_type = grpArr.length > 0 || currGrp ? 'group' : 'list';
                        d.parent = group._id;
                        d.parentValue =
                            group.parentValue != undefined
                                ? `${group.parentValue}_${group.value}`
                                : group.value;
                        d.groupId = group.groupId + 1;
                        // d.paginator.fValue = result.result.data.paginator;
                        d.groupby = {
                            ...filterObj,
                            ...tempFilterObj,
                            groupBy: group.groupby.groupBy.split(' ').splice(1).join(' '),
                        };
                        if (d.sfg_type === 'list' && !this.visibleIds.includes(d._id))
                            this.visibleIds.push(d._id);
                        return { ...d };
                    });
                    // group.childs.data = structuredClone(group.childs.data);
                    group.childs.sfg_type =
                        grpArr.length > 0 || currGrp ? 'group' : 'list';
                    group.childs.parentValue =
                        group.parentValue != undefined
                            ? `${group.parentValue}_${group.value}`
                            : group.value;
                    group.paginator.fValue = result.result.data.paginator;
                    group.paginator.pageNumber = this.activatePage;
                    group.g_id = `${Math.floor(Math.random() * 10000000)}`;
                    if (group.childs.sfg_type == 'list' && !!this.childs) {
                        setTimeout(() => {
                            const sortedKeys = Object.keys(this.childs)
                                .sort((a, b) => this.childs[a]['1240'].layout.x -
                                this.childs[b]['1240'].layout.y)
                                .forEach((ch, index) => {
                                if (this.childs[ch]['1240'] &&
                                    this.childs[ch]['1240'] &&
                                    this.childs[ch]['1240'].isVisible) {
                                    const id = `${this.childs[ch].fieldviews_id}${this.childs[ch]._id}${group.childs.parentValue}groupby`;
                                    const rowItem = document.getElementById(id);
                                    if (!!rowItem) {
                                        // if cols of any column is 0 then we are giving it 5
                                        const gridWidth = getCSSRuleValue(`.gs-${this.totalColumns} > .grid-stack-item[gs-w="${this.childs[ch]['1240'].layout.cols || 5}"]`, 'width');
                                        console.log('Table groupby in getViewData gridWidth ', gridWidth, this.childs[ch], this.totalColumns);
                                        if (gridWidth) {
                                            const actualWidth = parseFloat(gridWidth.slice(0, gridWidth.length - 1));
                                            this.renderer.setStyle(rowItem, 'width', `${actualWidth}%`);
                                        }
                                    }
                                    if (rowItem &&
                                        rowItem.parentElement &&
                                        index == Object.keys(this.childs).length - 1) {
                                        rowItem.parentElement.classList.add('show');
                                    }
                                    // console.log("GET EXPANSION PANEL",document.getElementById("expansion_panel"+index+group.g_id));
                                }
                            });
                            // group.loading = false;
                        }, 100);
                        this.listCheckboxEvent.emit(false);
                    }
                    else {
                        // group.loading = false;
                    }
                    group.noData = false;
                }
                else {
                    group.noData = true;
                    // group.loading = false;
                }
                //trigger event
                result$.next(result);
                result$.complete();
                // if (this.activatePage == 1)
                // this.findGroupForLoding(this.dataSource, group, false);
                this.applyAffecteeInTable(group);
                group.loading = false;
                console.log('Table groupby in getViewData updated group ', 
                // structuredClone(group),
                this.childs, ' display column ', this.displayColumns, this.dataSource);
            }
        }, (error) => {
            // this.tableLoading = false;
            this.commonService.setTableDataLoader(false);
            result$.error(error);
            // this.isListViewLoading = false;
            group.noData = true;
            group.loading = false;
            console.log('!! error from read', error);
        });
        //return event of completeion of api call to listen for success for further action
        return result$.asObservable();
    }
    panelClosed(group) {
        this.isPanelClosing = true;
        group.opened = false;
        group.init = false;
        console.log('$tablegroup closingpanel', group);
        this.activatePage = 1;
        // this.updateAllHeights(true, group);
        console.log('dataaa', this.dataSource);
        //Remove id's from filterIds for current closed group.
        // this.listCheckboxEvent.emit(false);
        this.removeIdsFromSelectIdsAfterGroupClose(group);
        const isAllSelect = this.visibleIds.every((vI) => this.selectedIds.includes(vI));
        if (this.selectedIds.length === 0) {
            this.listCheckboxEvent.emit(false);
        }
        else if (isAllSelect) {
            this.listCheckboxEvent.emit(isAllSelect);
        }
        if (group.childs)
            delete group.childs;
        //manually triggering apply affectee for check field
        let gridsterPolicy = this.commonService.getGridsterPolicy();
        let affectedObj;
        if (gridsterPolicy) {
            Object.keys(gridsterPolicy?.['body'] || {})?.forEach((field) => {
                const fieldData = gridsterPolicy?.['body'][field];
                if (fieldData?.key == 'listTable')
                    affectedObj = fieldData; // check if key is 'listTable'
            });
            console.log('checking affectedObj', affectedObj);
            if (affectedObj.affectee) {
                for (let aff of affectedObj.affectee) {
                    this.commonService.setApplyAffectee(aff);
                }
            }
        }
        //also merging old data from commonservice in case of coming back from another page
        let oldItems = this.commonService.getGroupbySelected();
        this.selectedTree = this.deepMergePath(this.selectedTree, oldItems.selectedTree);
        console.log('selectedTree asd', this.selectedTree, this.findGroupPath(this.dataSource, group));
        //updating the structure of selected items when group is closed
        this.selectedTree = this.updateJsonStructure(this.selectedTree, this.findGroupPath(this.dataSource, group));
        console.log('selectedTree updated', this.selectedTree, this.findGroupPath(this.dataSource, group));
        this.commonService.setGroupbySelected(this.selectedTree);
        // Add a short delay to reset the closing state
        setTimeout(() => {
            this.isPanelClosing = false;
        }, 200);
        // this.panelClosedEvent.emit(group);
    }
    updateAllHeights(isClosing, group) {
        for (let node of this.fullData) {
            // node.parentHeight += 55;
            this.updateTableHeight(node, isClosing, group);
        }
    }
    updateTableHeight(node, isClosing, group) {
        const baseHeight = 55;
        if (!node.childs || node.childs.data.length === 0) {
            if (node.sfg_type == 'group') {
                node.parentHeight = baseHeight;
            }
            else if (node.sfg_type == 'list') {
                node.parentHeight = 33;
            }
            else {
                node.parentHeight = baseHeight;
            }
            // console.log('baaseeeeeeeee',node);
            return node.parentHeight;
        }
        let totalHeight = 0;
        for (let child of node.childs.data) {
            // console.log('baase before', structuredClone(group), structuredClone(child));
            if (group &&
                group.value === child.value &&
                group.parent === child.parent) {
                child.parentHeight = 0;
                if (isClosing) {
                    this.setChildHeightsToZero(child);
                    totalHeight += baseHeight; // Add base height once for the closed group
                }
            }
            else {
                if (!child.isClosed) {
                    totalHeight += this.updateTableHeight(child, isClosing, group);
                }
            }
        }
        node.parentHeight = totalHeight;
        // If not closing, add the base height, otherwise use only the totalHeight
        if (node.sfg_type == 'group')
            return totalHeight + baseHeight;
        else
            return totalHeight;
    }
    setChildHeightsToZero(node) {
        if (node.childs && node.childs.data.length > 0) {
            for (let child of node.childs.data) {
                child.parentHeight = 0; // Set child height to 0
                child.isClosed = true; // Mark the child group as closed
                this.setChildHeightsToZero(child); // Recursively set height of nested children to 0
            }
        }
    }
    getElement(group) {
        let ele = {
            ...this.element,
            fValue: group.childs.data,
            _id: `${Math.floor(Math.random() * 10000000)}`,
        };
        return {
            ...this.element,
            fValue: group.childs.data,
            _id: `${Math.floor(Math.random() * 10000000)}`,
        };
    }
    callCta(column, row, index, data, event) {
        console.log('Table Clicked', structuredClone(column), row, event);
        if (event != undefined)
            event.stopPropagation();
        // COMMENTING BECAUSE ID COLUMN CTA IS NOT WORKING- SARVESH
        // if (!column.edit?.isEditable) return;
        const magicModeEnabled = this.commonService.getMagicMode();
        if (!magicModeEnabled) {
            let cta = column.cta;
            //this cta routes
            if (cta !== undefined &&
                column.key !== 'check' &&
                column.key !== 'kebabMenu' &&
                this.clickedCheckBoxes.length == 0 &&
                !this.isM2oCTA(column.cta)) {
                cta['click'].detail.url = row['_id'];
                cta['click'].detail.data.params.resourceId = row['_id'];
                column.name = row['name'] != undefined ? row['name'] : row['label'];
                this.commonService.callCta(column);
            }
            else if (column.key === 'check') {
                index = data.findIndex((d) => d['_id'] === row._id);
                if (index == -1) {
                    // this.selectAllCheckBox = !this.selectAllCheckBox;
                    // data.forEach((value: any, index: number) => {
                    //   data[index]['check'] = this.selectAllCheckBox;
                    //   if (this.selectAllCheckBox) {
                    //     this.clickedCheckBoxes.push(value._id);
                    //   } else {
                    //     this.clickedCheckBoxes = this.clickedCheckBoxes.filter(
                    //       (v) => v !== value._id
                    //     );
                    //   }
                    // });
                    console.log('!!IMP Unkown row is getting selected ', row, ' column ', column);
                    // this.element.fValue.forEach((value: any, index: number) => {
                    //   this.element.fValue[index]['check'] = this.selectAllCheckBox;
                    //   if (this.selectAllCheckBox) {
                    //     this.clickedCheckBoxes.push(index);
                    //   } else {
                    //     this.clickedCheckBoxes = this.clickedCheckBoxes.filter(
                    //       (v) => v !== index
                    //     );
                    //   }
                    // });
                }
                else {
                    data[index]['check'] = !data[index]['check'];
                    //this is to get the active state
                    if (data[index]['check'] == true) {
                        this.selectedIds.push(row._id);
                    }
                    else {
                        this.selectedIds = this.selectedIds.filter((v) => v !== row._id);
                        // this.listCheckboxEvent.emit(false);
                    }
                    const isAllSelect = this.visibleIds.every((vI) => this.selectedIds.includes(vI));
                    this.listCheckboxEvent.emit(isAllSelect);
                    // if (this.selectAllCheckBox && data[index]['check'] == false) {
                    //   this.selectAllCheckBox = false;
                    // }
                    // check if all true
                    // let allTrue = true;
                    // data.forEach((value: any, ind: number) => {
                    //   if (!data[ind]['check']) {
                    //     allTrue = false;
                    //   }
                    // });
                    // if (allTrue) {
                    //   this.selectAllCheckBox = true;
                    // }
                }
                // this.dataSource = new MatTableDataSource<any>(data);
                const filteredIds = this.selectedIds;
                // .map(
                //   (index) => data[index]['_id']
                // );
                console.log('Filtered ids ', filteredIds, 'affected ', column);
                if (column.visible_edit_affectee) {
                    applyAffectee(column.visible_edit_affectee, this.commonService);
                }
                if (column.affectee) {
                    // applyAffectee(column.affectee as Array<string>, this.commonService);
                    console.log('Data is here of affectee');
                    for (let aff of column.affectee) {
                        if (!!aff &&
                            !!aff.action &&
                            aff.action.includes(AFFECTED_ACTION['onClick'])) {
                            this.commonService.setApplyAffectee(aff);
                        }
                    }
                }
                this.commonService.setDeleteTableItems(filteredIds);
            }
            else if (column.key !== 'kebabMenu' &&
                this.clickedCheckBoxes.length == 0) {
                let idCTAPolicy = structuredClone(this.idColumnPolicyForCTA);
                if (idCTAPolicy) {
                    let idColumn = idCTAPolicy['1240'];
                    let idCTA = idColumn.cta;
                    idCTA['click'].detail.url = row['_id'];
                    idCTA['click'].detail.data.params.resourceId = row['_id'];
                    idColumn.name = row['name'] != undefined ? row['name'] : row['label'];
                    console.log('Column name idCTA ', idColumn);
                    this.commonService.callCta(idColumn);
                }
            }
            //! dangerous hardcode for checkbox
            console.log('Clicked in checkbox', index, cta, this.clickedCheckBoxes, this.element.fValue);
        }
    }
    getGroupElement(group) {
        return { ...group, ...group.paginator, page_type: 'group' };
    }
    // to find group from data source recursively return the structural path (1:{2:{}})
    findGroupPath(data, group) {
        function search(current, path = []) {
            for (let i = 0; i < current.length; i++) {
                const dS = current[i];
                // Match based on condition
                const isMatch = (dS.parentValue === group.parentValue && dS.value === group.value) ||
                    (group.groupId === 0 && dS.value === group.value);
                if (isMatch) {
                    return buildNestedPath([...path, i]);
                }
                if (dS.childs && Array.isArray(dS.childs.data)) {
                    const result = search(dS.childs.data, [...path, i]);
                    if (result)
                        return result;
                }
            }
            return null;
        }
        function buildNestedPath(indices) {
            return indices.reverse().reduce((acc, index) => ({ [index]: acc }), {});
        }
        return search(data);
    }
    openPanel($event, $group, index) {
        if (this.isPanelClosing) {
            // Prevent the click event from firing if the panel is closing
            this.isPanelClosing = false;
            return;
        }
        console.log('$tablegroup closingpanel emitting from tablegb ', $group.check);
        $event.stopPropagation();
        // this.commonService.getItemsPerPage() != undefined
        //   ? this.commonService.getItemsPerPage()
        //   : 10,
        const { limit: limitC, sort: sortC } = this.commonService.getLimitAndSort();
        $group['paginator'] = {
            // fValue: $group.count,
            itemPerPage: limitC,
            pageNumber: 1,
            type: 'group',
        };
        // this.updateAllHeights(false, null);
        if (!$group.opened) {
            console.log('Table groupby inside openPanel ', $group);
            this.projection = this.commonService.getFieldProjection();
            this.fieldviews_id = this.commonService.getFieldViewsId();
            const query = [];
            $group.loading = true;
            $group.opened = true;
            $group.init = true;
            this.activatePage = 1;
            this.getViewData(query, this.projection, this.fieldviews_id, $group);
            // $group.check = structuredClone($group.check);
            // if ($group.parent == undefined) {
            //   this.commonService.setSelectedGroupBy(null);
            //   this.commonService.setPreviousSelectedGroupBy(null);
            // }
            // this.expanded = true;
            //updating the structure of selected items when new group is opened
            this.selectedTree = this.deepMergePath(this.selectedTree, this.findGroupPath(this.dataSource, $group));
        }
        //also merging old data from commonservice in case of coming back from another page
        let oldItems = this.commonService.getGroupbySelected();
        this.selectedTree = this.deepMergePath(this.selectedTree, oldItems.selectedTree);
        this.commonService.setGroupbySelected(this.selectedTree, $group);
        console.log(this.selectedTree, 'selectedTree');
    }
    setAutoScroll($group) {
        setTimeout(() => {
            // const panel = this.expansionPanels.toArray()[index].nativeElement;
            const panel = document.getElementById($group.g_id);
            this.scrollToPanel(panel);
            console.log('panel', panel, $group);
            if (panel) {
                panel.focus();
            }
        }, 500);
    }
    scrollToPanel(panel) {
        if (panel) {
            panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    compareFn(a, b) {
        return a?.value[1240]?.layout.x - b?.value[1240]?.layout.x;
    }
    isM2oCTA(cta) {
        return (this.isListView &&
            cta?.click?.type !== undefined &&
            Number.isInteger(cta.click.type) &&
            typeof cta.click.detail?.url === 'string' &&
            cta.click.detail.url.includes('m2o'));
    }
    parseTableData(element, tableData, table = false) {
        if (element[1240] != undefined &&
            element[1240].valRepresentation != undefined) {
            if (element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXT'] ||
                element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXTBOX'] ||
                element[1240].valRepresentation === REV_VAL_REPRESENTATION['TEXTAREA']) {
                switch (element.fType) {
                    case REV_TYPE_ENUM['SELECTION']:
                        const keyValue = tableData[element.key];
                        const valOpValue = element.valueOptions?.find((vop) => vop.key === keyValue)?.label;
                        tableData[element.key] =
                            valOpValue != undefined ? valOpValue : table ? '--' : null;
                        break;
                    case REV_TYPE_ENUM['BOOLEAN']:
                        const keyValueBOOLEAN = tableData[element.key];
                        const valOpValueBOOLEAN = element.valueOptions?.find((vop) => vop.key === keyValueBOOLEAN)?.label;
                        tableData[element.key] =
                            valOpValueBOOLEAN != undefined
                                ? valOpValueBOOLEAN
                                : table
                                    ? '--'
                                    : null;
                        break;
                    case REV_TYPE_ENUM['MANY2ONE']: //Implement for many2many and one2many but for many2many it is getting multi fields because relation is with key
                        if (tableData[element.key] != undefined &&
                            tableData[element.key].value != undefined &&
                            tableData[element.key].time != undefined) {
                            const $time = new Date(tableData[element.key].time);
                            let hours = $time.getHours();
                            let ampm = hours >= 12 ? 'PM' : 'AM';
                            const ist_time = `${String($time.getDate()).padStart(2, '0')}/${String($time.getMonth() + 1).padStart(2, '0')}/${String($time.getFullYear()).padStart(2, '0')}, ${String(hours % 12 ? hours % 12 : 12).padStart(2, '0')}:${String($time.getMinutes()).padStart(2, '0')} ${ampm}`;
                            tableData[element.key] = ` ${tableData[element.key].value} \n \n ${ist_time} `;
                        }
                        else {
                            tableData[element.key] =
                                tableData[element.key] != undefined &&
                                    tableData[element.key].name != undefined //!REVERETED AGAIN TO LABEL because for now backend sends label
                                    ? tableData[element.key].name
                                    : tableData
                                        ? '--'
                                        : null;
                        }
                        break;
                    case REV_TYPE_ENUM['MANY2MANY']:
                        const data = tableData[element.key];
                        let fValue = '';
                        if (!!data && Array.isArray(data)) {
                            data.forEach((d, index) => {
                                if (index == 0) {
                                    if (d.label)
                                        fValue += d.label;
                                    else if (d.name)
                                        fValue += d.name;
                                }
                                else {
                                    if (d.label)
                                        fValue += `,${d.label}`;
                                    else if (d.name)
                                        fValue += `,${d.name}`;
                                }
                            });
                            return fValue;
                        }
                        else {
                            return data;
                        }
                    default:
                        tableData[element.key] =
                            tableData[element.key] != undefined
                                ? tableData[element.key]
                                : table
                                    ? '--'
                                    : null;
                        break;
                }
            }
            else if (element[1240].valRepresentation === REV_VAL_REPRESENTATION['DROPDOWN']) {
                switch (element.type) {
                    case REV_TYPE_ENUM['MANY2ONE']:
                        tableData[element.key] =
                            tableData[element.key] != undefined
                                ? tableData[element.key].key
                                : null;
                        break;
                    case REV_TYPE_ENUM['MANY2MANY']:
                        // return ['00001392', '00001393'];
                        tableData[element.key] = tableData[element.key];
                        return;
                    default:
                        tableData[element.key] =
                            tableData[element.key] != undefined
                                ? tableData[element.key]
                                : null;
                        break;
                }
            }
            else {
                tableData[element.key] = tableData[element.key];
            }
        }
        else {
            tableData[element.key] = tableData[element.key];
        }
    }
    ngOnDestory() {
        this.activatedRouteSubscription &&
            this.activatedRouteSubscription.unsubscribe();
        this.selectedIds = [];
        this.visibleIds = [];
        this.commonService.setDeleteTableItems(this.selectedIds);
    }
    matchGroupInDataSource(dataSource, group) {
        if (dataSource != undefined) {
            for (let dS of dataSource) {
                if ((dS.parentValue === group.parentValue && dS.value === group.value) ||
                    (group.groupId === 0 && dS.value === group.value)) {
                    console.log('Table groupby data in matchGroupInDataSource ', dS);
                    return dS;
                }
                if (dS.childs &&
                    dS.childs.sfg_type === 'group' &&
                    dS.childs.data != undefined) {
                    const groupInDataSource = this.matchGroupInDataSource(dS.childs.data, group);
                    if (groupInDataSource) {
                        return groupInDataSource;
                    }
                }
            }
        }
    }
    checkAllListData(dataSource, check) {
        for (let dS of dataSource) {
            if (dS.childs != undefined && dS.childs.data != undefined) {
                if (dS.childs.sfg_type === 'list') {
                    for (let chd of dS.childs.data) {
                        chd.check = check;
                        if (check && !this.selectedIds.includes(chd._id))
                            this.selectedIds.push(chd._id);
                    }
                    this.commonService.setDeleteTableItems(this.selectedIds);
                }
                else {
                    this.checkAllListData(dS.childs.data, check);
                }
            }
        }
    }
    removeIdsFromSelectIdsAfterGroupClose(group) {
        if (group.childs) {
            if (group.childs.data && group.childs.sfg_type === 'list') {
                this.selectedIds = this.selectedIds.filter((sI) => !group.childs.data.find((chd) => chd._id === sI));
                this.visibleIds = this.visibleIds.filter((vI) => !group.childs.data.find((chd) => chd._id === vI));
                this.commonService.setDeleteTableItems(this.selectedIds);
            }
            else {
                for (let gdata of group.childs.data) {
                    this.removeIdsFromSelectIdsAfterGroupClose(gdata);
                }
            }
        }
    }
    handleChangePage(pageValue) {
        console.log('Handle Change page in table groupby ', pageValue);
        this.activatePage = pageValue.page;
        pageValue.group = { ...pageValue.group, loading: true };
        let groupFromDatasource = this.matchGroupInDataSource(this.dataSource, pageValue.group);
        if (groupFromDatasource) {
            Object.keys(pageValue.group).forEach((grp) => {
                if (!groupFromDatasource.hasOwnProperty(grp)) {
                    groupFromDatasource[grp] = pageValue.group[grp];
                }
            });
            groupFromDatasource.loading = true;
            this.removeIdsFromSelectIdsAfterGroupClose(groupFromDatasource);
            this.getViewData([], this.projection, this.fieldviews_id, groupFromDatasource);
        }
    }
    // to update the structure of selected items when another group is opened
    deepMergePath(target, source) {
        for (const key in source) {
            if (key in target &&
                typeof target[key] === 'object' &&
                target[key] !== null &&
                typeof source[key] === 'object' &&
                source[key] !== null) {
                // Merge recursively
                target[key] = this.deepMergePath(target[key], source[key]);
            }
            else {
                // Direct assign
                target[key] = source[key];
            }
        }
        return target;
    }
    //to remove deleted node from the selected items tree
    updateJsonStructure(inputOne, inputTwo, keepEmptyParents = true) {
        const result = JSON.parse(JSON.stringify(inputOne));
        function removeMatchingPaths(obj, paths) {
            for (const key in paths) {
                if (obj.hasOwnProperty(key)) {
                    if (typeof paths[key] === 'object' &&
                        Object.keys(paths[key]).length > 0) {
                        removeMatchingPaths(obj[key], paths[key]);
                        // Only delete if not keeping empty parents
                        if (!keepEmptyParents && Object.keys(obj[key]).length === 0) {
                            delete obj[key];
                        }
                    }
                    else {
                        delete obj[key];
                    }
                }
            }
            return obj;
        }
        return removeMatchingPaths(result, inputTwo);
    }
    //to load the data using data source and selected structure
    getSelectedGroups(data, selected) {
        this.isGroupbyLoading = true;
        for (const index in selected) {
            const i = +index;
            const selectedGroup = data[i];
            if (!selectedGroup)
                continue;
            this.groupbyLoadCounter++;
            console.log('Table groupby inside openPanel', structuredClone(selectedGroup), selected);
            this.projection = this.commonService.getFieldProjection();
            this.fieldviews_id = this.commonService.getFieldViewsId();
            const query = [];
            selectedGroup.loading = true;
            selectedGroup.opened = true;
            selectedGroup.init = true;
            this.activatePage = 1;
            const { limit: limitC, sort: sortC } = this.commonService.getLimitAndSort();
            selectedGroup['paginator'] = {
                itemPerPage: limitC,
                pageNumber: 1,
                type: 'group',
            };
            console.log('childs present before', structuredClone(selectedGroup), selectedGroup['childs']);
            //call api and make update data
            this.subscription = this.getViewData(query, this.projection, this.fieldviews_id, selectedGroup).subscribe(() => {
                //if child presentcall api and make update data
                if (selectedGroup.childs &&
                    selectedGroup.childs.data &&
                    selected[index] &&
                    Object.keys(selected[index]).length > 0) {
                    this.getSelectedGroups(selectedGroup.childs.data, selected[index]);
                }
                // Decrement counter after API completes
                this.groupbyLoadCounter--;
                // When last API is done, stop the loader
                if (this.groupbyLoadCounter === 0) {
                    this.isGroupbyLoading = false;
                    let lastGroup = this.commonService.getGroupbySelected().lastGroup;
                    setTimeout(() => {
                        this.setAutoScroll(this.matchGroupInDataSource(this.dataSource, lastGroup));
                    }, 200);
                }
            });
        }
    }
    ngOnDestroy() {
        // Unsubscring to avoid memory leaks
        if (this.subscription) {
            this.subscription.unsubscribe();
        }
    }
};
__decorate([
    Input()
], TableGroupByComponent.prototype, "dataSource", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "column", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "type", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "columnWidth", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "groupId", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "element", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "fullData", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "totalColumns", void 0);
__decorate([
    Input()
], TableGroupByComponent.prototype, "selectAllFromTable", null);
__decorate([
    Input()
], TableGroupByComponent.prototype, "sourceFieldView", void 0);
__decorate([
    Output()
], TableGroupByComponent.prototype, "panelOpenedEvent", void 0);
__decorate([
    Output()
], TableGroupByComponent.prototype, "panelClosedEvent", void 0);
__decorate([
    Output()
], TableGroupByComponent.prototype, "listCheckboxEvent", void 0);
__decorate([
    ViewChildren('groupByPanel')
], TableGroupByComponent.prototype, "expansionPanels", void 0);
TableGroupByComponent = __decorate([
    Component({
        selector: 'app-table-group-by',
        templateUrl: './table-group-by.component.html',
        styleUrls: ['./table-group-by.component.scss'],
    })
], TableGroupByComponent);
export { TableGroupByComponent };
//# sourceMappingURL=table-group-by.component.js.map