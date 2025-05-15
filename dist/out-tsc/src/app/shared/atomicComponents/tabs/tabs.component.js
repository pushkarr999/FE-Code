import { __decorate } from "tslib";
import { Component, Input, ViewChild, } from '@angular/core';
import { moveItemInArray, } from '@angular/cdk/drag-drop';
import { flattenObj, getBifurcatedDataFromField, getKeysFromObject, insertFieldViewsIntoScreenSize, insertIntoViewMap, isNotPresent, removeFromViewMap, returnAPIStatus, showAPIStatus, unflattenObject, } from 'src/app/utilities/helpers';
import { ToasterComponent } from '../toaster/toaster.component';
import { GRID_TYPES } from 'src/app/utilities/constants/constants';
import { filter } from 'rxjs';
import { GridStack, } from 'gridstack';
let TabsComponent = class TabsComponent {
    constructor(commonService, backendService, snackBar, renderer, activatedRoute, route) {
        this.commonService = commonService;
        this.backendService = backendService;
        this.snackBar = snackBar;
        this.renderer = renderer;
        this.activatedRoute = activatedRoute;
        this.route = route;
        this.activeTabIndex = 0;
        this.activeTabKey = '';
        this.isMagic = false;
        this.visibleTabStart = 0;
        this.activeTabIndexHam = 0;
        this.visibleTabEnd = 0;
        this.totalTabs = 0;
        this.tabWidth = 180;
        this.previousDisabled = false;
        this.nextDisabled = false;
        this.noOfTabs = 0;
        this.callUpdateTabApi = false;
        this.magicModeEnabled = false;
        this.isTabLoading = false;
        this.tabSelected = '';
        this.gridsterPolicy = {};
        this.lastTabIndex = 0;
        this.commonApiData = {
        // orgs_id: '00000002',
        // departments_id: '00000001',
        // users_id: '00000001',
        // roles_id: '00000001',
        };
        this.fieldData = [];
        this.fieldViewData = [];
        // addTabAndContainer = ['tab', 'container'];
        this.addFieldInViewMap = {};
        this.tabIndex = 0;
        this.reOrderTabs = true;
        this.tabElementSelected = false;
        this.sortOrder = (a, b) => {
            if (this.tabs !== undefined) {
                console.log('This is sort', a, b, this.tabs);
                return this.tabs[a.key]['1240'].layout.x >
                    this.tabs[b.key]['1240'].layout.x
                    ? 1
                    : -1;
            }
            else
                return 0;
        };
    }
    getObjectKeys(obj) {
        return Object.keys(obj);
    }
    // Custom compare function for sorting
    compareFn(a, b) {
        return a.value[1240].layout.x - b.value[1240].layout.x;
    }
    ngOnInit() {
        if (this.element.childs == undefined || this.element.childs == null) {
            this.element.childs = {};
        }
        //set Tab Index or get if re-init
        this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe((params) => {
            if (params['collection'] != undefined) {
                this.collection = params['collection'];
            }
        });
        // this.magicModeEnabled = this.commonService.getMagicMode();
        if (this.route.url.includes('magic=true') &&
            this.commonService.getMagicModeAccess() == true) {
            this.magicModeEnabled = true;
        }
        else {
            this.magicModeEnabled = false;
        }
        this.cloneTabs = structuredClone(this.element.childs);
        this.tabs = this.element.childs;
        this.arrangeTabs();
        this.lastTab();
        let tabIndexes = this.commonService.getTabIndexes();
        if (tabIndexes[this.element.key] > this.lastTabIndex) {
            this.commonService.setTabIndexes(this.element.key, this.lastTabIndex);
        }
        // console.log('TAB INIT CALLED', tabIndexes);
        if (isNotPresent(tabIndexes[this.element.key])) {
            // console.log('TAB INIT CALLED', tabIndexes);
            this.activeTabKey = Object.keys(this.element.childs).sort((a, b) => {
                const valueA = this.element.childs[a][1240].layout.x;
                const valueB = this.element.childs[b][1240].layout.x;
                return valueA - valueB;
            })[0];
            this.commonService.setTabIndexes(this.element.key, 0);
        }
        else {
            if (this.magicModeEnabled) {
                this.activeTabIndex = tabIndexes[this.element.key];
            }
            // console.log('Setting activetabindex', this.activeTabIndex);
            let keys = Object.keys(this.element.childs).sort((a, b) => {
                const valueA = this.element.childs[a][1240].layout.x;
                const valueB = this.element.childs[b][1240].layout.x;
                return valueA - valueB;
            });
            this.activeTabKey = keys[tabIndexes[this.element.key]];
        }
        //checks if ui-builder has a tab and sets the rows of the height properly
        //we can check by gridKey as tabs are only allowed on the top level of viewMaps
        //screen size might come here later
        if (this.element.childs[this.activeTabKey]) {
            let containerKey = Object.keys(this.element.childs[this.activeTabKey]['1240'].childs);
            let containerRows = this.element.childs[this.activeTabKey]['1240'].childs[containerKey[0]]['1240']?.layout?.rows;
            this.element.layout.rows = containerRows + 4;
        }
        //-----------------------define all the icons necessary for paginator
        this.moveIcon = {
            key: 'moveIcon' + this.element.key,
            fValue: 'move',
            theme: { height: '16px' },
        };
        this.addIcon = {
            key: 'addIcon' + this.element.key,
            fValue: 'addIcon',
            edit: { isEditable: true },
            theme: {
                scale: '0.7',
            },
        };
        this.selectIcon = {
            key: 'selectIcon' + this.element.key,
            fValue: 'select',
            theme: {
                scale: '0.7',
            },
        };
        this.backArrow = {
            key: 'backArrow' + this.element.key,
            fValue: 'previous',
            theme: {
                scale: '0.7',
                'margin-left': '0.5rem',
            },
        };
        this.frontArrow = {
            key: 'frontArrow' + this.element.key,
            fValue: 'next',
            theme: {
                scale: '0.7',
            },
        };
        this.hamburger = {
            key: 'hamburger' + this.element.key,
            fValue: 'hamburger',
            theme: {
                scale: '0.7',
                'margin-left': '0.5rem',
            },
        };
        //--------------------------------------
        this.totalTabs = Object.keys(this.element.childs).length - 1;
        // }
        this.changeTabPolicy();
        this.tabListenerSubscription = this.commonService
            .getTabPolicy()
            .pipe(filter((element) => element.tabContainerId == this.element._id))
            .subscribe((data) => {
            // console.log('SETTING TAB POLICY');
            //data sends whether the tab should make loader or policy
            // if(data.type == 'policy'){
            let containerKey = Object.keys(this.element.childs[this.activeTabKey]['1240'].childs);
            let containerRows = this.element.childs[this.activeTabKey]['1240'].childs[containerKey[0]]['1240'].layout.rows;
            this.element.layout.rows = containerRows + 4;
            this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
            this.changeTabPolicy();
            let tab = this.cloneTabs[data.tabKey];
            if (tab && !tab[1240]) {
                this.close();
                // console.log('calling close now');
                this.commonService.setChangetabHeight(tab.value);
            }
            else if (tab && tab[1240]) {
                this.close();
                // console.log('calling close now');
                this.commonService.setChangetabHeight(tab);
            }
            // }
            // else if(data.type == 'loader'){
            //   this.isTabLoading = data.fValue;
            // }
        });
        this.magicToggleSubscription = this.commonService
            .getMagicModeToggle()
            .subscribe((element) => {
            if (typeof element['isMagicEnabled'] == 'boolean')
                this.magicModeEnabled = element['isMagicEnabled'];
            if (!this.magicModeEnabled) {
                //remove borders if any
                let preSelectedElement = this.commonService.getSelectedElementKey();
                if (preSelectedElement.key !== '' &&
                    preSelectedElement.grid == GRID_TYPES[5] &&
                    this.element !== undefined) {
                    const element = document.getElementById(preSelectedElement.key + 'tabs');
                    // console.log('Inside third if', element);
                    if (element !== undefined && element !== null)
                        this.renderer.setStyle(element, 'border', 'none');
                }
            }
        });
        //This listener is for editing field and fieldView of selected element
        this.selectedSubscription = this.commonService
            .getSelectedElement()
            .pipe(filter((elementKey) => {
            const preSelectedElement = this.commonService.getSelectedElementKey();
            const isMatchingKey = elementKey.gridKey === this.gridKey ||
                this.tabs[preSelectedElement.key] !== undefined ||
                preSelectedElement.grid == 'tabs';
            return isMatchingKey; // Return true or false based on the condition
        }))
            .subscribe((elementKey) => {
            const preSelectedElement = this.commonService.getSelectedElementKey();
            if (this.magicModeEnabled &&
                elementKey.grid == GRID_TYPES[3] &&
                preSelectedElement.grid != elementKey.grid &&
                preSelectedElement.key != elementKey.key &&
                this.tabs[elementKey.key] !== undefined) {
                // console.log('Inside first if in tabs in single tab');
                this.commonService.handleSelect({
                    field: this.tabs[elementKey.key],
                    action: 'edit',
                    parentGrid: 'tab',
                });
                // this.commonService.setMagicModeLoaderListener(true);
                const element = document.getElementById(elementKey.key + 'tab');
                if (element !== undefined && element !== null) {
                    this.renderer.setStyle(element, 'outline', '1px solid #30D5C8');
                    this.renderer.setStyle(element, 'outline-offset', '-3px');
                }
                setTimeout(() => {
                    this.commonService.setSelectedElementKey(elementKey);
                }, 100);
            }
            if (preSelectedElement.grid == GRID_TYPES[3] &&
                preSelectedElement.grid == elementKey.grid &&
                preSelectedElement.key != elementKey.key &&
                this.tabs[elementKey.key] !== undefined) {
                const element = document.getElementById(preSelectedElement.key + 'tab');
                if (element !== undefined && element !== null) {
                    // console.log('Inside second if in tabs in single tab ', element);
                    this.renderer.removeStyle(element, 'outline');
                    this.renderer.removeStyle(element, 'outline-offset');
                }
                const elementSelected = document.getElementById(elementKey.key + 'tab');
                if (elementSelected !== undefined && elementSelected !== null) {
                    this.commonService.handleSelect({
                        field: this.tabs[elementKey.key],
                        action: 'edit',
                        parentGrid: 'tab',
                    });
                    this.commonService.setSelectedElementKey(elementKey);
                    // this.commonService.setMagicModeLoaderListener(true);
                    this.renderer.setStyle(elementSelected, 'outline', '1px solid #30D5C8');
                    this.renderer.setStyle(elementSelected, 'outline-offset', '-3px');
                }
            }
            if (preSelectedElement.grid == GRID_TYPES[3] &&
                preSelectedElement.grid !== elementKey.grid &&
                preSelectedElement.key !== elementKey.key &&
                this.tabs[elementKey.key] == undefined) {
                // console.log('Inside third if in tabs in single tab');
                const element = document.getElementById(preSelectedElement.key + 'tab');
                if (element !== undefined && element !== null) {
                    this.renderer.removeStyle(element, 'outline');
                    this.renderer.removeStyle(element, 'outline-offset');
                }
            }
            if (preSelectedElement.grid == GRID_TYPES[3] &&
                preSelectedElement.grid == elementKey.grid &&
                preSelectedElement.key == elementKey.key &&
                this.tabs[elementKey.key] !== undefined) {
                // console.log('Inside dourth if in tabs in single tab');
                this.commonService.handleSelect({
                    field: this.tabs[elementKey.key],
                    action: 'deselect',
                });
                const element = document.getElementById(elementKey.key + 'tab');
                if (element !== undefined) {
                    this.renderer.removeStyle(element, 'outline');
                    this.renderer.removeStyle(element, 'outline-offset');
                }
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: '',
                        grid: '',
                        gridKey: '',
                    });
                }, 100);
            }
            //This is the conditions for entire tab select
            if (this.magicModeEnabled &&
                elementKey.grid == GRID_TYPES[5] &&
                this.element !== undefined) {
                // console.log('Inside first if', elementKey, this.element._id);
                this.commonService.handleSelect({
                    field: this.element,
                    action: 'edit',
                    parentGrid: 'tabs',
                });
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: this.element._id,
                        grid: GRID_TYPES[5],
                        gridKey: this.gridKey,
                    });
                }, 100);
                const element = document.getElementById(elementKey.key + 'tabs');
                this.tabElementSelected = true;
                // this.commonService.setMagicModeLoaderListener(true);
                if (element !== undefined)
                    this.renderer.setStyle(element, 'border', '4px solid #30D5C8');
            }
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[5] &&
                elementKey.grid !== GRID_TYPES[5] &&
                this.element !== undefined) {
                const element = document.getElementById(preSelectedElement.key + 'tabs');
                // console.log('Inside third if', element);
                this.tabElementSelected = false;
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            // console.log('Before third if', preSelectedElement, this.gridsterPolicy);
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[5] &&
                preSelectedElement.key !== elementKey.key &&
                this.element !== undefined) {
                const element = document.getElementById(preSelectedElement.key + 'tabs');
                // console.log('Inside third if', element);
                this.tabElementSelected = false;
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            //This condition de-selects selected element when selected element if clicked
            if (preSelectedElement.grid == GRID_TYPES[5] &&
                preSelectedElement.grid == elementKey.grid &&
                preSelectedElement.key == elementKey.key &&
                this.element !== undefined) {
                const element = document.getElementById(preSelectedElement.key + 'tabs');
                this.commonService.handleSelect({
                    field: this.element,
                    action: 'deselect',
                });
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: '',
                        grid: '',
                        gridKey: '',
                    });
                }, 100);
                console.log('Inside fourth if', element);
                this.tabElementSelected = false;
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
            //this condition deselects item when add tab is clicked
            if (preSelectedElement.key !== '' &&
                preSelectedElement.grid == GRID_TYPES[5] &&
                elementKey.grid !== GRID_TYPES[5] &&
                this.gridsterPolicy[preSelectedElement.key] !== undefined &&
                elementKey.key == 'addTab') {
                const element = document.getElementById(preSelectedElement.key + 'tabs');
                setTimeout(() => {
                    this.commonService.setSelectedElementKey({
                        key: '',
                        grid: '',
                        gridKey: '',
                    });
                }, 100);
                // console.log('add tab if', element);
                this.tabElementSelected = false;
                if (element !== undefined && element !== null)
                    this.renderer.setStyle(element, 'border', 'none');
            }
        });
        this.widgetDeleteSubscription = this.commonService
            .getWidgetDeleted()
            .pipe(filter((element) => element.parentGridKey === this.gridKey))
            .subscribe((element) => {
            let tabKeys = Object.keys(this.tabs);
            tabKeys.forEach((key) => {
                if (this.tabs[key].fieldviews_id == element.fieldviews_id) {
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
                    if (tabKeys.length > 1) {
                        this.backendService.delete(data).subscribe((result) => {
                            console.log('!! response from delete', result);
                            let removedFieldViewId = false;
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], 'Deleted Successfully', 'Delete'));
                            // this.completeViewMap = this.commonService.getCompleteViewMap();
                            // this.getViewMap();
                            if (this.viewMap != undefined) {
                                removedFieldViewId = removeFromViewMap(this.viewMap['body'], element.fieldviews_id);
                                if (this.viewMap['header'] && !removedFieldViewId) {
                                    removedFieldViewId = removeFromViewMap(this.viewMap['header'], element.fieldviews_id);
                                }
                                if (this.viewMap['footer'] && !removedFieldViewId) {
                                    removedFieldViewId = removeFromViewMap(this.viewMap['footer'], element.fieldviews_id);
                                }
                            }
                            if (removedFieldViewId) {
                                const userCredentials = this.commonService.getUserCredentials();
                                const viewMapToBeUpdated = {
                                    orgs_id: userCredentials.orgId,
                                    // departments_id: '00000001',
                                    users_id: userCredentials.userId,
                                    roles_id: userCredentials.roleId,
                                    action: 1,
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
                                        console.log('!! response from updateAPI', result);
                                        this.commonService.setCompleteViewMap(result.data[0].data);
                                        // this.notifyMain();
                                        this.updateCorrespondingPositionOfTabs(element, result.data[0].data);
                                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.result.message, 'Update'));
                                    }
                                    else {
                                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
                                    }
                                }, (error) => {
                                    console.log('!! error from updateAPI', error);
                                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                                });
                            }
                        }, (error) => {
                            console.log('!! error from delete', error);
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                        });
                    }
                    else {
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Cannot delete last tab', 'Delete'));
                    }
                }
            });
        });
        //this code sets parentGridKey to body if it is undefined assuming that it is the first element of policy and has no parent
        if (this.element['parentGridKey'] == undefined) {
            this.element['parentGridKey'] = 'body';
        }
    }
    ngOnChanges() { }
    ngOnDestroy() {
        if (this.tabListenerSubscription) {
            this.tabListenerSubscription.unsubscribe();
        }
        if (this.activatedRouteSubscription)
            this.activatedRouteSubscription.unsubscribe();
        if (this.selectedSubscription) {
            this.selectedSubscription.unsubscribe();
        }
        if (this.magicToggleSubscription) {
            this.magicToggleSubscription.unsubscribe();
        }
        if (this.widgetDeleteSubscription) {
            this.widgetDeleteSubscription.unsubscribe();
        }
        if (this.grid) {
            this.grid.destroy(false);
        }
    }
    updateCorrespondingPositionOfTabs(element, viewMap) {
        const childObjArray = Object.keys(this.tabs).sort((a, b) => {
            const valueA = this.element.childs[a][1240].layout.x;
            const valueB = this.element.childs[b][1240].layout.x;
            return valueA - valueB;
        });
        let index = childObjArray.indexOf(element._id);
        if (index == childObjArray.length - 1) {
            this.commonService.setUpdateDataInPolicyListener({
                type: 'delete',
                data: {
                    viewMap: viewMap,
                    fieldViews: [],
                },
            });
            // this.commonService.changePage(0);
        }
        let changedData = [];
        for (let i = index + 1; i < childObjArray.length; i++) {
            let fields = {};
            let fieldViews = {};
            let extra = {};
            getBifurcatedDataFromField(flattenObj(this.tabs[childObjArray[i]]), fields, fieldViews, extra);
            fieldViews = unflattenObject(fieldViews);
            fieldViews[1240].layout.x -= 1;
            changedData.push({
                view: { ...fieldViews },
                _id: this.tabs[childObjArray[i]].fieldviews_id,
            });
        }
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
                // query: [['_id', 'in', [this.tabs[childObjArray[i]].fieldviews_id]]],
            };
            this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                let apiResponse = returnAPIStatus(fieldViewResult.data);
                if (apiResponse.success) {
                    console.log('!! response from updateAPI', fieldViewResult);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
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
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message));
                }
            }, (error) => {
                console.log('!! error from updateAPI', error);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                console.log('error while updating', error);
            });
        }
    }
    lastTab() {
        console.log('Elements in last tab ', this.element);
        const childObject = this.element['childs'] || {};
        const childObjArray = Object.keys(childObject).sort((a, b) => {
            const valueA = this.element.childs[a][1240].layout.x;
            const valueB = this.element.childs[b][1240].layout.x;
            return valueA - valueB;
        });
        this.lastTabIndex = childObjArray.length - 1;
        this.lastTabValue = childObject[childObjArray[this.lastTabIndex]];
    }
    arrangeTabs() {
        if (this.element && this.element.childs)
            this.tabChilds = Object.keys(structuredClone(this.element.childs));
        // this.tabs = this.tabs.sort((a: string, b: string) => {
        //   if (
        //     this.element.childs[a]['1240'].layout.x <
        //     this.element.childs[b]['1240'].layout.x
        //   ) {
        //     return -1;
        //   } else {
        //     return 1;
        //   }
        // });
    }
    ngAfterViewInit() {
        setTimeout(() => {
            const containerElement = this.header?.nativeElement;
            let headerWidth = containerElement?.offsetWidth;
            let useableTabArea = headerWidth - 16 - 150;
            let noOfTabsFloor = Math.floor(useableTabArea / 180);
            let noOfTabsDecimal = useableTabArea / 180;
            this.noOfTabs = noOfTabsFloor;
            if (noOfTabsDecimal - noOfTabsFloor > 0.8) {
                this.noOfTabs += 1;
            }
            this.checkPagination();
            const activeTabElement = document.getElementsByClassName('activeTabUC');
            if (activeTabElement && activeTabElement.length != 0) {
                const tabId = activeTabElement[0].getAttribute('id');
                const id = tabId?.slice(0, tabId.indexOf('tab'));
                if (id) {
                    this.changeTab({ key: id }, this.activeTabIndex, true, false);
                }
            }
            const selectedElement = this.commonService.getSelectedElementKey();
            if (this.magicModeEnabled &&
                selectedElement.grid == GRID_TYPES[3] &&
                this.tabs[selectedElement.key] !== undefined) {
                this.commonService.handleSelect({
                    field: this.tabs[selectedElement.key],
                    action: 'edit',
                    parentGrid: 'tab',
                });
                // this.commonService.setMagicModeLoaderListener(true);
                const element = document.getElementById(selectedElement.key + 'tab');
                if (element !== undefined) {
                    this.renderer.setStyle(element, 'outline', '1px solid #30D5C8');
                    this.renderer.setStyle(element, 'outline-offset', '-3px');
                }
                this.commonService.setSelectedElementKey(selectedElement);
            }
        }, 200);
    }
    checkPagination() {
        this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;
        if (this.visibleTabStart <= 0) {
            this.previousDisabled = true;
        }
        else {
            this.previousDisabled = false;
        }
        if (this.visibleTabEnd >= this.totalTabs) {
            this.nextDisabled = true;
        }
        else {
            this.nextDisabled = false;
        }
    }
    changeTabHamburger(tab, index) {
        console.log('Change tab triggereddd', tab, ' index ', index);
        const containerElement = this.scrollableTabHeader.nativeElement;
        // Scroll to the right if the tab is beyond the visible range
        if (index > this.visibleTabEnd) {
            containerElement.scrollBy({
                left: (index - this.visibleTabEnd) * this.tabWidth,
                behavior: 'smooth',
            });
            this.visibleTabStart = index - this.noOfTabs + 1;
            this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;
            this.checkPagination();
        }
        // Scroll to the left if the tab is before the visible range
        if (index < this.visibleTabStart) {
            containerElement.scrollBy({
                left: -(this.visibleTabStart - index) * this.tabWidth,
                behavior: 'smooth',
            });
            this.visibleTabStart = index;
            this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;
            this.checkPagination();
        }
        this.activeTabIndex = index;
        this.activeTabKey = tab._id || '';
        //checks if ui-builder has a tab and sets the rows of the height properly
        //we can check by gridKey as tabs are only allowed on the top level of viewMaps
        //screen size might come here later
        let containerKey = Object.keys(this.element.childs[this.activeTabKey]['1240'].childs);
        let containerRows = this.element.childs[this.activeTabKey]['1240'].childs[containerKey[0]]['1240'].layout.rows;
        this.element.layout.rows = containerRows + 4;
        console.log('Active tab keyy', this.activeTabKey);
        this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
        this.changeTabPolicy();
    }
    changeTab(tab, index, cta = true, hamburger) {
        //Setting timeout so that the close operation is done first
        setTimeout(() => {
            const containerElement = this.scrollableTabHeader.nativeElement;
            // Scroll to the right if the tab is beyond the visible range
            if (index > this.visibleTabEnd) {
                // if (hamburger) {
                containerElement.scrollBy({
                    left: (index - this.visibleTabEnd) * this.tabWidth,
                    behavior: 'smooth',
                });
                // }
                this.visibleTabStart = index - this.noOfTabs + 1;
                this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;
                this.checkPagination();
            }
            // Scroll to the left if the tab is before the visible range
            if (index < this.visibleTabStart) {
                // if (hamburger) {
                containerElement.scrollBy({
                    left: -(this.visibleTabStart - index) * this.tabWidth,
                    behavior: 'smooth',
                });
                // }
                this.visibleTabStart = index;
                this.visibleTabEnd = this.visibleTabStart + this.noOfTabs - 1;
                this.checkPagination();
            }
            this.activeTabIndex = index;
            if (tab.key && !tab[1240]) {
                this.activeTabKey = tab.key;
            }
            else {
                this.activeTabKey = tab._id;
            }
            console.log('This is the activeTabKeyNow', structuredClone(this.activeTabKey), tab);
            if (this.magicModeEnabled && hamburger) {
                if (this.activeTabKey !== undefined)
                    this.commonService.setSelectedElement({
                        key: this.activeTabKey,
                        grid: GRID_TYPES[3],
                        gridKey: this.gridKey,
                    });
            }
            let containerKey = Object.keys(this.element.childs[this.activeTabKey]['1240'].childs);
            if (this.element.childs[this.activeTabKey]['1240'].childs[containerKey[0]]
                ._id) {
                //checks if ui-builder has a tab and sets the rows of the height properly
                //we can check by gridKey as tabs are only allowed on the top level of viewMaps
                //screen size might come here later
                let containerRows = this.element.childs[this.activeTabKey]['1240'].childs[containerKey[0]]['1240'].layout.rows;
                this.element.layout.rows = containerRows + 4;
                console.log('Active tab keyy', this.activeTabKey);
                this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
                this.changeTabPolicy();
                if (tab && !tab[1240]) {
                    this.close();
                    console.log('calling close now');
                    this.commonService.setChangetabHeight(tab.value);
                }
                else if (tab && tab[1240]) {
                    this.close();
                    console.log('calling close now');
                    this.commonService.setChangetabHeight(tab);
                }
            }
            else {
                //call read API for this tab
                console.log('Call READ API for tab now', this.element);
                this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
                this.gridsterPolicy = {};
                this.commonService.changePage({
                    tabKey: this.activeTabKey,
                    viewMapId: this.viewMapId.substring(0, 8),
                    tabContainerId: this.element._id,
                });
                // this.callReadForTab(this.activeTabKey)
            }
            if (cta) {
                // this.commonService.callCta(tab);
            }
        }, 0);
    }
    changeTabPolicy() {
        //we sort so that keys are in the order in which tabs appear
        if (this.element.childs == undefined) {
            this.element.childs = [];
        }
        let objectKeys = Object.keys(this.element?.childs).sort((a, b) => {
            const valueA = this.element?.childs[a][1240].layout.x;
            const valueB = this.element?.childs[b][1240].layout.x;
            return valueA - valueB;
        });
        let key = objectKeys[this.activeTabIndex];
        this.gridsterPolicy = this.element.childs[key]?.childs || {};
        //set height of tab according to container
        let policyKeys = Object.keys(this.gridsterPolicy);
        if (policyKeys.length > 0) {
            let containerPolicy = this.gridsterPolicy[policyKeys[0]];
            if (containerPolicy['1240']) {
                let layout = containerPolicy['1240'].layout;
                this.element.layout.rows = layout.rows + 4;
            }
            else {
                this.commonService.setTabIndexes(this.element.key, this.activeTabIndex);
                this.gridsterPolicy = {};
                this.commonService.changePage({
                    tabKey: this.activeTabKey,
                    viewMapId: this.viewMapId.substring(0, 8),
                    tabContainerId: this.element._id,
                });
            }
        }
        this.commonService.setTabChangeSubscription(this.element['parentGridKey']);
        this.isTabLoading = false;
    }
    paginationPrevious() {
        if (!this.previousDisabled) {
            const containerElement = this.scrollableTabHeader.nativeElement;
            containerElement.scrollBy({
                left: -1 * this.tabWidth, // Scroll by 50px horizontally
                behavior: 'smooth', // Use smooth transition
            });
            this.visibleTabEnd++;
            this.visibleTabStart--;
            this.checkPagination();
        }
    }
    paginationNext() {
        if (!this.nextDisabled) {
            const containerElement = this.scrollableTabHeader.nativeElement;
            containerElement.scrollBy({
                left: this.tabWidth, // Scroll by 50px horizontally
                behavior: 'smooth', // Use smooth transition
            }); // Scroll right by 50 pixels
            this.visibleTabEnd--;
            this.visibleTabStart++;
            this.checkPagination();
        }
    }
    addNewTab() {
        // for(let addTAndC of this.addTabAndContainer){
        this.addFieldsForNewTab();
        // }
        let newTabKey = 'Tab' + +Math.floor(1000 + Math.random() * 9000);
        let allTabNames = [];
        for (let tab in this.element.childs) {
            let str = this.element.childs[tab].name;
            allTabNames.push(str);
        }
        let index = this.totalTabs + 1;
        if (allTabNames.includes('Tab ' + index)) {
            while (allTabNames.includes('Tab ' + index)) {
                index++;
            }
        }
        this.totalTabs++;
        this.nextDisabled = false;
    }
    addFieldsForNewTab() {
        const userCredentials = this.commonService.getUserCredentials();
        const apiData = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            action: 1,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            data: [
                {
                    fType: 102,
                    dbConfig: {
                        source: this.collection,
                        idex: false,
                        dbType: 0,
                    },
                },
                {
                    fType: 104,
                    dbConfig: {
                        source: this.collection,
                        idex: false,
                        dbType: 0,
                    },
                },
            ],
            viewMapId: this.viewMapId.substring(0, 8),
            collection: 'fields',
        };
        if (this.viewMapType !== undefined) {
            apiData.data[0]['typeId'] = [this.viewMapType];
            apiData.data[1]['typeId'] = [this.viewMapType];
        }
        else {
            apiData.data[0]['typeId'] = ['00000000'];
            apiData.data[1]['typeId'] = ['00000000'];
        }
        this.commonService.setMagicModeLoaderListener(true);
        this.backendService.write(apiData).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            console.log('apiResponse: ' + apiResponse);
            if (apiResponse.success == true) {
                console.log('Field data created', result);
                if (result.data != undefined) {
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Create'));
                    this.createdFieldData = result.data;
                    console.log('Field saved data ', result.data[0].data);
                    this.fieldData.push(result.data[0].data);
                    this.fieldData.push(result.data[1].data);
                    this.addFieldViewForNewTab(result.data);
                }
                else if ('error' in result) {
                    console.log('error in tabs', result.data[apiResponse.failedIndex || 0].message);
                    this.commonService.setMagicModeLoaderListener(false);
                    this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], 'Some error occured while creating field'));
                }
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
            console.log('Error in tab while adding fields: ', err);
        });
    }
    addFieldViewForNewTab(fields) {
        let tabField = {};
        let containerField = {};
        for (let field of fields) {
            if (field.data.fType == 102) {
                tabField = field.data;
            }
            else if (field.data.fType == 104) {
                containerField = field.data;
            }
        }
        const userCredentials = this.commonService.getUserCredentials();
        const fieldViewApiData = {
            orgs_id: userCredentials.orgId,
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
            data: [
                {
                    fields_id: tabField._id,
                    name: tabField._id,
                    view: {
                        cta: this.lastTabValue['1240']?.cta || this.lastTabValue.cta,
                        '1240': {
                            layout: {
                                x: this.lastTabValue['1240'].layout.x + 1 ||
                                    this.lastTabValue.layout.x + 1,
                                y: 0,
                                rows: 1,
                                cols: 1,
                            },
                            isVisible: true,
                            theme: this.lastTabValue['1240'].theme,
                            valRepresentation: 15,
                        },
                    },
                },
                {
                    fields_id: containerField._id,
                    name: containerField._id,
                    view: {
                        cta: this.lastTabValue['1240']?.cta || this.lastTabValue.cta,
                        '1240': {
                            layout: {
                                x: 0,
                                y: 1,
                                rows: 200,
                                cols: 60,
                            },
                            isVisible: true,
                            valRepresentation: 26,
                        },
                    },
                },
            ],
            collection: 'fieldviews',
        };
        this.backendService.write(fieldViewApiData).subscribe((result) => {
            let apiResponse = returnAPIStatus(result.data);
            if (apiResponse.success) {
                console.log('Tab field added ', result);
                this.createdFieldViewData = result.data;
                this.fieldViewData.push(result.data[0].data);
                this.fieldViewData.push(result.data[1].data);
                let containerFieldView = {};
                let tabFieldView = {};
                this.tabIndex++;
                for (let fieldView of result.data) {
                    if (fieldView.data.fields_id == tabField._id) {
                        tabFieldView = fieldView.data;
                    }
                    else if (fieldView.data.fields_id == containerField._id) {
                        containerFieldView = fieldView.data;
                    }
                }
                this.addFieldInViewMap = {
                    key: tabField.key,
                    fieldviews_id: tabFieldView._id,
                };
                this.addFieldInViewMap = {
                    ...this.addFieldInViewMap,
                    childs: {
                        [containerField['_id']]: {
                            key: containerField.key,
                            fieldviews_id: containerFieldView._id,
                        },
                    },
                };
                this.insertInViewMap(this.addFieldInViewMap);
            }
        }, (error) => {
            this.commonService.setMagicModeLoaderListener(false);
            console.log('Error in tab while adding field view ', error);
        });
    }
    // field: FieldInterface, fieldView: FieldInterface
    insertInViewMap(obj) {
        let id = this.fieldData[0]._id || '';
        // if (id !== '') {
        //   if (this.gridKey == 'header') {
        //     this.viewMap.header[id] = obj;
        //   } else if (this.gridKey == 'body') {
        //     this.viewMap.body[id] = obj;
        //   } else if (this.gridKey == 'footer') {
        //     this.viewMap.footer[id] = obj;
        //   }
        // }
        insertIntoViewMap(this.viewMap['body'], this.gridFieldKey, obj, id);
        //handle a case in if where the obj goes inside child
        // const data = {
        //   _id: '00000001',
        //   view: this.viewMap,
        // };
        const userCredentials = this.commonService.getUserCredentials();
        const data = {
            orgs_id: userCredentials.orgId,
            // departments_id: '00000001',
            users_id: userCredentials.userId,
            roles_id: userCredentials.roleId,
            action: 1,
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
                console.log('result of update viewMap', result);
                this.gridsterPolicy[id] = newField;
                this.gridsterPolicy = structuredClone(this.gridsterPolicy);
                let floatingWindow = structuredClone(newField);
                console.log('Floating Window', this.fieldViewData, this.fieldData);
                this.element.childs[id] = {
                    '1240': this.fieldViewData[0].view['1240'],
                    name: this.fieldData[0].name,
                    cta: this.fieldViewData[0]['1240']?.cta ||
                        this.fieldViewData[0]['cta'],
                };
                this.cloneTabs = structuredClone(this.element.childs);
                this.lastTab();
                this.tabIndex = 0;
                this.commonService.setTabIndexes(this.element.key, this.lastTabIndex);
                this.changeTab(newField, this.lastTabIndex, false, true);
                // this.commonService.changePage(0);
                floatingWindow['fieldviews_id'] = this.fieldViewData[0]._id;
                console.log('Sending data to floating window ', floatingWindow);
                this.commonService.setSelectedElement({
                    key: id,
                    grid: GRID_TYPES[3],
                    gridKey: this.gridKey,
                });
                this.commonService.setSelectedElementKey({
                    key: id,
                    grid: GRID_TYPES[3],
                    gridKey: this.gridKey,
                });
                this.commonService.handleSelect({
                    field: floatingWindow,
                    action: 'create',
                    parentGrid: 'tab',
                });
                this.commonService.setUpdateDataInPolicyListener({
                    type: 'create',
                    data: {
                        viewMap: result.data[0].data,
                        fieldViews: this.createdFieldViewData,
                        field: this.createdFieldData,
                        update: [],
                    },
                });
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(result.data || [{ isSuccess: true }], result.message, 'Update'));
            }
            else {
                this.commonService.setMagicModeLoaderListener(false);
                this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], result.data[apiResponse.failedIndex || 0].message));
            }
        }, (err) => {
            this.commonService.setMagicModeLoaderListener(false);
            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], err.error.message));
            console.log('search error: ', err);
        });
        let newField = { ...this.fieldData[0], ...this.fieldViewData[0].view };
        newField = insertFieldViewsIntoScreenSize(newField);
        // ! SEVERE SCREEN SIZE HARDCODE
        if (isNotPresent(newField['1240'].isVisible)) {
            newField['1240'].isVisible = true;
        }
        // ! ---------------------------
    }
    selectItem(item, event) {
        console.log('Calling Set');
        event.stopPropagation();
        if (this.magicModeEnabled) {
            if (item !== undefined)
                this.commonService.setSelectedElement({
                    key: item,
                    grid: GRID_TYPES[3],
                    gridKey: this.gridKey,
                });
        }
    }
    selectItemTab(item, event) {
        console.log('Calling Set');
        event.stopPropagation();
        if (this.magicModeEnabled) {
            if (item !== undefined)
                this.commonService.setSelectedElement({
                    key: item,
                    grid: GRID_TYPES[5],
                    gridKey: this.gridKey,
                });
        }
    }
    drop(event) {
        moveItemInArray(this.tabChilds, event.previousIndex, event.currentIndex);
    }
    OnDragStart(item, itemComponent) {
        clearTimeout(this.resizeTimeout);
        this.resizeTimeout = setTimeout(() => {
            console.log('Drag has started genuinely', item, itemComponent.el?.id);
            this.callUpdateTabApi = true;
        }, 200);
    }
    OnDragStop(item, itemComponent) {
        // console.log('Drag has started genuinely', item, itemComponent.el?.id);
        this.callUpdateTabApi = false;
    }
    tabSelect() {
        if (this.magicModeEnabled && this.tabSelected == '') {
            let newField = {
                field: this.element,
                action: 'edit',
                parentGrid: 'tab',
            };
            const element = document.getElementById(this.element.key);
            this.renderer.setStyle(element, 'border', '1px solid #326EE9');
            this.tabSelected = this.element.key;
            this.commonService.handleSelect(newField);
        }
        else if (this.magicModeEnabled && this.tabSelected !== '') {
            const element = document.getElementById(this.element.key);
            this.renderer.setStyle(element, 'border', 'none');
            this.tabSelected = '';
        }
    }
    opened() {
        let element = document.getElementById('hamburger');
        if (element) {
            console.log('This is the gridstack', this.grid);
            setTimeout(() => {
                // Scroll to the active tab if it exists
                const activeElement = document.getElementById(`tab-${this.activeTabKey}`);
                if (activeElement) {
                    activeElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                    });
                }
                else {
                    console.warn(`No element found for activeTabKey: ${this.activeTabKey}`);
                }
            }, 100);
            if (this.grid) {
                this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
            }
            const tempElement = structuredClone(this.element);
            for (let tempEl in tempElement.childs) {
                if (!this.magicModeEnabled &&
                    tempElement.childs[tempEl] &&
                    tempElement.childs[tempEl]['1240'] &&
                    !tempElement.childs[tempEl]['1240'].isVisible) {
                    delete tempElement.childs[tempEl];
                }
            }
            let rowOptions = {
                animate: false,
                handle: '.drag',
                disableDrag: false,
                disableResize: true,
                cellHeight: 32,
                margin: 0,
                minRow: Object.keys(tempElement.childs).length,
                maxRow: Object.keys(tempElement.childs).length,
                float: false,
                acceptWidgets: false,
                draggable: {
                    handle: '.dragIcon',
                    scroll: true,
                },
                resizable: {
                    handles: 'e, se, s, sw, w',
                },
            };
            this.grid = GridStack.init(rowOptions, element);
            console.log('This is the gridstack', this.grid);
            if (!this.magicModeEnabled) {
                this.grid.disable();
            }
            // Scroll the hamburger menu to the active tab
            setTimeout(() => {
                console.log('Hamburger opened, activeTabKey:', this.activeTabKey);
                this.scrollToActiveTab();
            }, 500); // Adding a slight delay to ensure the grid is fully initialized
            this.grid.on('change', (event, items) => {
                // Handle grid changes and layout restoration logic...
                let allGridItems = this.grid.getGridItems().reduce((acc, item) => {
                    const gridItem = {
                        x: parseInt(item.getAttribute('gs-x') || '1'),
                        y: parseInt(item.getAttribute('gs-y') || '1'),
                        h: parseInt(item.getAttribute('gs-h') || '1'),
                        id: item.id,
                        w: parseInt(item.getAttribute('gs-w') || '1'),
                    };
                    if (gridItem.id)
                        acc[gridItem.id] = gridItem;
                    return acc;
                }, {});
                let objectKeys = Object.keys(allGridItems).sort((a, b) => {
                    const valueA = allGridItems[a].y;
                    const valueB = allGridItems[b].y;
                    return valueA - valueB;
                });
                let isOverLap = false;
                // Ensure the first element has y of 0
                let firstElementLayout = allGridItems[objectKeys[0]];
                if (firstElementLayout.y != 0) {
                    isOverLap = true;
                    this.element.childs[objectKeys[0]][1240].layout.x = 0;
                    items[objectKeys[0]] = {
                        x: 0,
                        y: 0,
                        w: 1,
                        h: firstElementLayout.h,
                    };
                    allGridItems[objectKeys[0]].x = 0;
                    allGridItems[objectKeys[0]].y = 0;
                    allGridItems[objectKeys[0]].w = 1;
                    allGridItems[objectKeys[0]].h = firstElementLayout.h;
                }
                objectKeys.forEach((key, ind) => {
                    if (ind != 0) {
                        let currentLayout = allGridItems[key];
                        let previousLayout = allGridItems[objectKeys[ind - 1]];
                        if (currentLayout.y != previousLayout.y + previousLayout.h) {
                            isOverLap = true;
                            this.element.childs[key][1240].layout.x =
                                previousLayout.y + previousLayout.h;
                            this.tabs[key][1240].layout.x =
                                previousLayout.y + previousLayout.h;
                            items[objectKeys[ind]] = {
                                x: 0,
                                y: previousLayout.y + previousLayout.h,
                                w: 1,
                                h: currentLayout.h,
                            };
                            allGridItems[objectKeys[ind]].x = 0;
                            allGridItems[objectKeys[ind]].y =
                                previousLayout.y + previousLayout.h;
                            allGridItems[objectKeys[ind]].w = 1;
                            allGridItems[objectKeys[ind]].h = currentLayout.h;
                        }
                    }
                });
                console.log('These are changed items in tab', items);
                this.commonService.setMagicModeLoaderListener(true);
                let changedData = [];
                items.forEach((item, index) => {
                    console.log('This is change', item);
                    if (this.magicModeEnabled) {
                        console.log('This is the input', item);
                        let key = item.id || '';
                        if (key !== '') {
                            let fields = {};
                            let fieldViews = {};
                            let extra = {};
                            getBifurcatedDataFromField(flattenObj(this.element.childs[key]), fields, fieldViews, extra);
                            fieldViews = unflattenObject(fieldViews);
                            if (fieldViews['1240'].layout !== undefined) {
                                fieldViews['1240'].layout.x = item.y;
                            }
                            changedData.push({
                                view: { ...fieldViews },
                                _id: this.element.childs[key].fieldviews_id,
                            });
                        }
                    }
                });
                if (changedData.length > 0) {
                    const userCredentials = this.commonService.getUserCredentials();
                    const fieldViewData = {
                        orgs_id: userCredentials.orgId,
                        users_id: userCredentials.userId,
                        roles_id: userCredentials.roleId,
                        action: 1,
                        data: changedData,
                        collection: 'fieldviews',
                    };
                    this.backendService.updateAPI(fieldViewData).subscribe((fieldViewResult) => {
                        let apiResponse = returnAPIStatus(fieldViewResult.data);
                        if (apiResponse.success) {
                            console.log('!! response from updateAPI', fieldViewResult);
                            this.cloneTabs = structuredClone(this.element.childs);
                            this.tabs = this.element.childs;
                            let keys = Object.keys(this.cloneTabs).sort((a, b) => {
                                const valueA = this.cloneTabs[a][1240].layout.x;
                                const valueB = this.cloneTabs[b][1240].layout.x;
                                return valueA - valueB;
                            });
                            this.activeTabIndex = keys.findIndex((temp) => temp == this.activeTabKey);
                            this.commonService.setUpdateDataInPolicyListener({
                                type: 'reorder',
                                data: {
                                    update: fieldViewResult.data,
                                },
                            });
                            //checks if ui-builder has a tab and sets the rows of the height properly
                            //we can check by gridKey as tabs are only allowed on the top level of viewMaps
                            //screen size might come here later
                            let containerKey = Object.keys(this.element.childs[this.activeTabKey]['1240'].childs);
                            let containerRows = this.element.childs[this.activeTabKey]['1240'].childs[containerKey[0]]['1240'].layout.rows;
                            this.element.layout.rows = containerRows + 4;
                            this.commonService.setMagicModeLoaderListener(false);
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus(fieldViewResult.data || [{ isSuccess: true }], fieldViewResult.message, 'Update'));
                            console.log('field updated', fieldViewResult);
                        }
                        else {
                            this.commonService.setMagicModeLoaderListener(false);
                            this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], fieldViewResult.data[apiResponse.failedIndex || 0].message, 'Update'));
                            // console.log('error while updating', error);
                        }
                    }, (error) => {
                        console.log('!! error from updateAPI', error);
                        this.commonService.setMagicModeLoaderListener(false);
                        this.snackBar.openFromComponent(ToasterComponent, showAPIStatus([], error.error.message));
                        console.log('error while updating', error);
                    });
                }
            });
        }
    }
    scrollToActiveTab() {
        const containerElement = document.querySelector('.hamburgerOptions'); // Hamburger menu container
        const activeOption = document.getElementById(this.activeTabKey); // Find the highlighted tab in the menu
        console.log('Active Tab Key:', this.activeTabKey);
        console.log('Active Option Element:', activeOption);
        if (activeOption && containerElement) {
            const containerRect = containerElement.getBoundingClientRect();
            const optionRect = activeOption.getBoundingClientRect();
            console.log('ContainerRect:', containerRect);
            console.log('OptionRect:', optionRect);
            // Check if the highlighted option is out of view
            if (optionRect.top < containerRect.top ||
                optionRect.bottom > containerRect.bottom) {
                // Scroll to bring the active option into view
                containerElement.scrollBy({
                    top: optionRect.top - containerRect.top, // Scroll based on the offset
                    behavior: 'smooth',
                });
            }
        }
        else {
            console.error('Active option or container not found!');
        }
    }
    handleClose() {
        console.log('Calling close now');
        this.close();
    }
    close() {
        console.log('close called in tabs');
        if (this.grid) {
            setTimeout(() => {
                this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
            }, 200);
        }
    }
    trackByKey(index, item) {
        // Assuming each item has a unique fieldviews_id or key
        return item.key;
    }
    //this function calls read API for that particular tab
    callReadForTab(tabKey) {
        let tabChilds = this.viewMap.body[this.element._id].childs;
        if (tabChilds) {
            let tabViewMap = tabChilds[tabKey].childs;
            //canvas wont work directly, table also might not
            if (tabViewMap) {
                let keys = {};
                let fieldViewsIds = [];
                getKeysFromObject(tabViewMap, keys, fieldViewsIds, '', [], []);
                console.log('These are the keys', keys, fieldViewsIds);
            }
        }
    }
};
__decorate([
    Input()
], TabsComponent.prototype, "element", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "activeTabIndex", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "bgColor", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "viewMap", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "viewMapId", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "viewMapType", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "typeId", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "isMagic", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "gridKey", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "gridFieldKey", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "magicModeEnabled", void 0);
__decorate([
    Input()
], TabsComponent.prototype, "gridsterPolicy", void 0);
__decorate([
    ViewChild('scrollableTabHeader')
], TabsComponent.prototype, "scrollableTabHeader", void 0);
__decorate([
    ViewChild('hamburger', { static: false })
], TabsComponent.prototype, "hamburgerElement", void 0);
__decorate([
    ViewChild('header')
], TabsComponent.prototype, "header", void 0);
TabsComponent = __decorate([
    Component({
        selector: 'app-tabs',
        templateUrl: './tabs.component.html',
        styleUrls: ['./tabs.component.scss'],
    })
], TabsComponent);
export { TabsComponent };
//# sourceMappingURL=tabs.component.js.map