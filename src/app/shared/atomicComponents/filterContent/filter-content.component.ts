import {
  Component,
  ElementRef,
  Input,
  OnChanges,
  QueryList,
  Renderer2,
  SimpleChanges,
  ViewChildren,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { GridStack, GridStackOptions } from 'gridstack';
import { Observable, Subscription, filter } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ADD_SIDEBAR_PER_VIEW,
  API_SUCCESS,
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
  VISIBILITY_ENUM,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import {
  getBifurcatedDataFromField,
  insertFieldViewsIntoScreenSize,
  insertIntoViewMap,
  isNotPresent,
  makeGridsterPolicy,
  returnAPIStatus,
  showAPIStatus,
} from 'src/app/utilities/helpers';
import ViewMapInterface, {
  viewMapHelperInterface,
} from 'src/app/utilities/interfaces/viewMap.interface';
import { MatDialog } from '@angular/material/dialog';
import { DeleteFilterModalComponent } from '../deleteFilterModal/delete-filter-modal.component';
import { SaveFilterModalComponent } from '../saveFilterModal/save-filter-modal.component';
import { ActivatedRoute } from '@angular/router';
import { KeyValue } from '@angular/common';
import { CREATED } from 'src/app/utilities/constants/statusCode';
import { MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'app-filter-content',
  templateUrl: './filter-content.component.html',
  styleUrls: ['./filter-content.component.scss'],
})
export class FilterContentComponent implements OnChanges {
  checkboxListenerSubscription!: Subscription;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2,
    private activatedRoute: ActivatedRoute,
    private dialog: MatDialog,
  ) {}
  @Input() isMagicModeEnabled: boolean = false;
  @Input() trigger!: MatMenuTrigger;
  @Input() filterPolicy!: { [key: string]: { [key: string]: FieldInterface } };
  @Input() completeViewMap!: any;
  @Input() sourceFieldView?: string = '';
  collection!: string;
  bodyGridInitialized: boolean = false;
  headerGridInitialized: boolean = false;
  footerGridInitialized: boolean = false;
  @Input() savedFilter!: {
    filterAndGroupBy: string;
    completeQuery: string;
    saved_section: string | undefined;
    searchText: string;
  };
  // @Input() policyUpdate!: Observable<void>;
  // private policyUpdateSubscription!: Subscription;
  // @ViewChildren('gridStack') gridStackElements!: QueryList<ElementRef>;

  hasFilterLimit: boolean = false;

  viewMap!: ViewMapInterface;

  headerGrid!: GridStack;
  bodyGrid!: GridStack;
  footerGrid!: GridStack;

  filterGrid!: GridStack;
  groupByGrid!: GridStack;
  savedGrid!: GridStack;

  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  unitOptions!: GridStackOptions;
  footerOptions!: GridStackOptions;
  optionsForSaved: GridStackOptions = {};
  optionsForFilterAndGroupBy: GridStackOptions = {};

  deleteFilterSubscription!: Subscription;

  saveFilterButton = {
    valRepresentation: 2,
    name: 'Save Current Search',
    visible: {
      isVisible: true,
    },
    layout: {
      x: 0,
      y: 34,
      rows: 10,
      cols: 4,
    },
  };
  applyFilterButton = {
    valRepresentation: 2,
    name: 'Apply Filter',
    visible: {
      isVisible: true,
    },
    layout: {
      x: 8,
      y: 34,
      rows: 10,
      cols: 4,
    },
  };

  filterChips: any[] = [];
  groupByChips: any[] = [];
  toggleElement = {
    key: 'toggleElement',
    fValue: '&',
    name: '&',
    data: ['&', '||'],
  };

  saved_key!: string | undefined;
  saveKeyInViewMap!: string;
  updatedViewMap: any;
  fieldViews: any;
  fields: any;
  activatedRouteSubscription!: Subscription;
  // completeViewMap!: any;
  // viewMap!: ViewMapInterface;

  ngOnInit() {
    console.log('Filter content is getting init', this.savedFilter);
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );

    this.deleteFilterSubscription = this.commonService
      .getDeleteFilterListener()
      .subscribe((filter: any) => {
        const userCredentials = this.commonService.getUserCredentials();

        let fieldViewToBeDeleted = {
          orgs_id: userCredentials.orgId,
          // departments_id: '00000001',
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          collection: 'fieldviews',
          resourceIds: [filter.fieldviews_id],
        };

        this.backendService.delete(fieldViewToBeDeleted).subscribe(
          (result) => {
            const dataResult = result.data;
            let isError = false;
            for (let dR of dataResult) {
              if (!API_SUCCESS.includes(dR.status)) {
                isError = true;
                break;
              }
            }
            if (!isError) {
              const saveFilterBody = this.filterPolicy['body'];
              for (let key in saveFilterBody) {
                if (saveFilterBody[key].key?.includes('saved')) {
                  this.saveKeyInViewMap = key;
                }
              }
              let savedChilds: any =
                this.viewMap.body[this.saveKeyInViewMap].childs;

              for (let child in savedChilds) {
                if (savedChilds[child].key === filter.key) {
                  delete savedChilds[child];
                }
              }

              const userCredentials = this.commonService.getUserCredentials();
              const viewData = {
                orgs_id: userCredentials.orgId,
                users_id: userCredentials.userId,
                roles_id: userCredentials.roleId,
                action: 1,
                data: [
                  {
                    view: this.viewMap,
                    _id: this.completeViewMap._id,
                  },
                ],
                collection: 'viewmaps',
                // query: [['_id', 'in', [this.completeViewMap._id]]],
              };
              this.backendService
                .updateAPI(viewData)
                .subscribe((result: any) => {
                  this.setGridStackOptions();
                  // if (filter.fValue == true) {
                  this.filterChips = [];
                  this.groupByChips = [];
                  // }
                  if (!!this.savedFilter) {
                    //whyyyy
                    // this.savedFilter.filterAndGroupBy = '';
                    // this.savedFilter.saved_section = undefined;
                  }
                  this.updatedViewMap = result.data[0].data;
                  let y = filter['1240'].layout.y;
                  this.updatePosition(y);

                  this.commonService.setUpdate(this.viewMap);
                  this.snackBar.openFromComponent(
                    ToasterComponent,
                    showAPIStatus(
                      result.data || [{ isSuccess: true }],
                      result.message,
                      'Update',
                    ),
                  );
                });
            }
          },
          (error: any) => {
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus([], error.error.message),
            );
          },
        );
      });

    this.checkboxListenerSubscription = this.commonService
      .getCheckBoxListener()
      .subscribe((obj: any) => {
        console.log('clickedCheckbox', obj);
        // obj.element.fValue=true
        let data = obj.element;
        let sectionKey = obj.sectionKey;
        // if (sectionKey == 'saved')
        this.singleSelect(data);
        if (data.value && data.value.length > 0) {
          this.checkBoxClicked(data, data.value);
        } else {
          this.checkBoxClicked(data);
        }

        if (
          (obj.sectionKey.includes('groupByField') ||
            obj.sectionKey.includes('filter') ||
            obj.sectionKey.includes('saved')) &&
          (this.filterChips?.length > 0 || this.groupByChips?.length > 0)
        ) {
          //enabling all footer buttons
          let footer: any = this.filterPolicy['footer'];
          let buttons: any = Object.keys(footer);
          // console.log('disabling buttons',this.filterPolicy['footer'],buttons)

          if (footer && buttons) {
            buttons.forEach((button: any) => {
              // console.log('disabling buttons',footer[button],footer[button].key)
              if (
                footer[button].key.includes('saveCurrentFilter') ||
                footer[button].key.includes('clearFilter') ||
                footer[button].key.includes('applyFilter')
              ) {
                footer[button].edit.isEditable = true;
              }
            });
          }
        } else if (
          this.filterChips?.length == 0 ||
          this.groupByChips?.length == 0
        ) {
          let footer: any = this.filterPolicy['footer'];
          let buttons: any = Object.keys(footer);
          // console.log('disabling buttons',this.filterPolicy['footer'],buttons)

          if (footer && buttons) {
            buttons.forEach((button: any) => {
              // console.log('disabling buttons',footer[button],footer[button].key)
              if (
                footer[button].key.includes('saveCurrentFilter') ||
                footer[button].key.includes('clearFilter') ||
                footer[button].key.includes('applyFilter')
              ) {
                footer[button].edit.isEditable = false;
              }
            });
          }
        }
      });

    if (this.savedFilter && !!this.savedFilter.saved_section) {
      this.saved_key = this.savedFilter.saved_section;
    }

    //disabling all footer buttons on init

    let footer: any = this.filterPolicy['footer'];
    let buttons: any = Object.keys(footer);
    console.log(
      'disabling buttons',
      this.filterPolicy['footer'],
      buttons,
      this.filterPolicy,
    );

    if (footer && buttons) {
      buttons.forEach((button: any) => {
        console.log('disabling buttons', footer[button], footer[button].key);
        if (
          footer[button].key == 'saveCurrentFilter' ||
          footer[button].key == 'clearFilter' ||
          footer[button].key == 'applyFilter'
        ) {
          footer[button].edit.isEditable = false;
        }
      });
    }

    // this.saved_key = this.savedFilter.saved_section;
  }

  ngOnDestroy() {
    if (this.checkboxListenerSubscription)
      this.checkboxListenerSubscription.unsubscribe();
    this.deleteFilterSubscription &&
      this.deleteFilterSubscription.unsubscribe();
    console.log('FILTER IS DESTROYED');
    if (this.activatedRouteSubscription)
      this.activatedRouteSubscription.unsubscribe();
    this.commonService.setGridInitialized('searchDestroyed');
  }

  ngOnChanges(changes: SimpleChanges) {
    console.log('changesinfilter', changes);

    this.viewMap = this.completeViewMap?.view;

    if (Object.keys(this.filterPolicy['body']).length > 0) {
      this.setGridStackOptions();
      setTimeout(() => {
        this.initializeGridStack();

        //>
        if (!!this.savedFilter) {
          let { filterAndGroupBy, completeQuery, saved_section } =
            this.savedFilter;
          let tempfilterAndGroupBy = filterAndGroupBy.split(' ');
          if (tempfilterAndGroupBy.length > 0) {
            let menuBody: any = this.filterPolicy['body'];

            let sections: any = Object.keys(menuBody);
            let value = this.savedFilter;
            // click filters and groupBy fields, And add chips according to value array
            if (menuBody && sections) {
              sections.forEach((section: any) => {
                if (!menuBody[section].key.includes('saved')) {
                  if (menuBody[section].childs) {
                    for (let val of tempfilterAndGroupBy) {
                      let childIds = Object.values(menuBody[section].childs);
                      const child = childIds.find(
                        (childId: any) => childId._id === val,
                      ) as any;
                      if (child) {
                        child.fValue = true;
                        this.checkBoxClicked(child, tempfilterAndGroupBy);
                      }
                    }
                  }
                } else {
                  if (!!saved_section) {
                    const savedChild = Object.values(menuBody[section].childs);
                    const child = savedChild.find(
                      (sch: any) => sch.key === saved_section,
                    ) as FieldInterface;
                    if (child) {
                      child.fValue = true;
                    }
                  }
                }
              });
            }
          }
        }
      }, 100);
    }
  }
  ngAfterViewInit() {}

  setGridStackOptions() {
    this.headerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: true,
      disableResize: true,
      cellHeight: 40,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 0,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };

    this.bodyOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: true,
      disableResize: true,
      cellHeight: 286,
      margin: 0,
      float: true,
      minRow: 1,
      maxRow: 1,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };

    this.unitOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: true,
      minRow: 1,
      // maxRow: 1000,
      staticGrid: this.isMagicModeEnabled ? false : true,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.optionsForSaved = {
      animate: false,
      handle: '.drag',
      disableDrag: true,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: false,
      staticGrid: true,
      minRow: 7,
      // maxRow: 1000,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.optionsForFilterAndGroupBy = {
      animate: false,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: false,
      minRow: 7,
      maxRow: 1000,
      acceptWidgets: function (el) {
        let id = el.getAttribute('id') || '0';
        return id == 'newFields' || id == 'components' || id == 'existingField';
      },
      staticGrid: this.isMagicModeEnabled ? false : true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.footerOptions = {
      animate: false,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 4,
      margin: 0,
      float: true,
      minRow: 49,
      maxRow: 49,
      staticGrid: true,
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
  }

  saved_value!: Array<string>;
  private initializeGridStack(): void {
    //> header
    const header = document.getElementById('headerGridMM');
    if (header) {
      if (this.headerGrid) {
        // this.headerGrid.destroy();
      }
      // this.setGridStackOptions();

      this.headerGrid = GridStack.init(this.headerOptions, header);

      this.headerGrid.column(12, 'none');

      setTimeout(() => {
        this.headerGridInitialized = true;
      }, 100);
    }

    //> body
    const body = document.getElementById('bodyGridMM');
    if (body) {
      if (this.bodyGrid) {
        // this.bodyGrid.destroy();
      }

      // this.setGridStackOptions();

      this.bodyGrid = GridStack.init(this.bodyOptions, body);

      this.bodyGrid.column(3, 'none');

      setTimeout(() => {
        this.bodyGridInitialized = true;
      }, 100);

      const filterBody = this.filterPolicy['body'];
      const sections = Object.keys(filterBody);

      // //>FilterGrid
      // const filterElement = document.getElementById(sections[0] + 'MM');
      // if (filterElement != null) {
      //   if (this.filterGrid) {
      //     this.filterGrid.destroy();
      //   }
      //   this.filterGrid = GridStack.init(this.unitOptions, filterElement);
      //   this.filterGrid.column(1, 'none');

      //   this.filterGrid.on('dropped', (event, previousWidget, newWidget) => {
      //     if (newWidget && newWidget.el) {
      //       console.log('data on drop', previousWidget, newWidget);
      //     }

      //     //
      //     // this.commonService.setWidgetDropped(previousWidget.el);

      //     let contentElement = previousWidget.el?.querySelector(
      //       '.grid-stack-content'
      //     );
      //     let id: string = contentElement ? contentElement.id : '';
      //     let dropId = previousWidget.el?.id;

      //     let data = [];
      //     let item: any = {};
      //     if (dropId == 'components') {
      //       data = NEW_COMPONENT_DATA[id];
      //       item = {
      //         data: data,
      //         action: 'create',
      //       };
      //     } else if (dropId == 'newFields') {
      //       data = NEW_FIELDS_DATA[id];
      //       item = {
      //         data: data,
      //         action: 'create',
      //       };
      //     } else if (dropId == 'existingField') {
      //       let label = previousWidget.el?.getAttribute('label');
      //       let key = previousWidget.el?.getAttribute('key');
      //       let id = previousWidget.el?.getAttribute('field_id');
      //       item = {
      //         label,
      //         action: 'existingFields',
      //         key,
      //         _id: id,
      //         field_id: id,
      //       };
      //     }

      //     let layout = {
      //       x: newWidget.x,
      //       y: newWidget.y,
      //       cols: newWidget.w,
      //       rows: newWidget.h,
      //     };

      //     console.log('info after drop', item, layout);

      //     if (data.length > 0 || item.key != undefined)
      //       this.onEmptyCellSection(item, layout);

      //     //
      //   });
      // }
      // //>GroupByGrid
      // const groupByElement = document.getElementById(sections[1] + 'MM');
      // if (groupByElement != null) {
      //   if (this.groupByGrid) {
      //     this.groupByGrid.destroy();
      //   }
      //   this.groupByGrid = GridStack.init(this.unitOptions, groupByElement);
      //   this.groupByGrid.column(1, 'none');

      //   this.groupByGrid.on('dropped', (event, previousWidget, newWidget) => {
      //     if (newWidget && newWidget.el) {
      //       console.log('data on drop', previousWidget, newWidget);
      //     }

      //     //
      //     // this.commonService.setWidgetDropped(previousWidget.el);

      //     let contentElement = previousWidget.el?.querySelector(
      //       '.grid-stack-content'
      //     );
      //     let id: string = contentElement ? contentElement.id : '';
      //     let dropId = previousWidget.el?.id;

      //     let data = [];
      //     let item: any = {};
      //     if (dropId == 'components') {
      //       data = NEW_COMPONENT_DATA[id];
      //       item = {
      //         data: data,
      //         action: 'create',
      //       };
      //     } else if (dropId == 'newFields') {
      //       data = NEW_FIELDS_DATA[id];
      //       item = {
      //         data: data,
      //         action: 'create',
      //       };
      //     } else if (dropId == 'existingField') {
      //       let label = previousWidget.el?.getAttribute('label');
      //       let key = previousWidget.el?.getAttribute('key');
      //       let id = previousWidget.el?.getAttribute('field_id');
      //       item = {
      //         label,
      //         action: 'existingFields',
      //         key,
      //         _id: id,
      //         field_id: id,
      //       };
      //     }

      //     let layout = {
      //       x: newWidget.x,
      //       y: newWidget.y,
      //       cols: newWidget.w,
      //       rows: newWidget.h,
      //     };

      //     console.log('info after drop', item, layout);

      //     if (data.length > 0 || item.key != undefined)
      //       this.onEmptyCellSection(item, layout);

      //     //
      //   });
      // }
      // //>FilterGrid
      // const savedElement = document.getElementById(sections[1] + 'MM');
      // if (savedElement != null) {
      //   if (this.savedGrid) {
      //     this.savedGrid.destroy();
      //   }
      //   this.savedGrid = GridStack.init(this.unitOptions, savedElement);
      //   this.savedGrid.column(1, 'none');

      //   this.savedGrid.on('dropped', (event, previousWidget, newWidget) => {
      //     if (newWidget && newWidget.el) {
      //       console.log('data on drop', previousWidget, newWidget);
      //     }

      //     //
      //     // this.commonService.setWidgetDropped(previousWidget.el);

      //     let contentElement = previousWidget.el?.querySelector(
      //       '.grid-stack-content'
      //     );
      //     let id: string = contentElement ? contentElement.id : '';
      //     let dropId = previousWidget.el?.id;

      //     let data = [];
      //     let item: any = {};
      //     if (dropId == 'components') {
      //       data = NEW_COMPONENT_DATA[id];
      //       item = {
      //         data: data,
      //         action: 'create',
      //       };
      //     } else if (dropId == 'newFields') {
      //       data = NEW_FIELDS_DATA[id];
      //       item = {
      //         data: data,
      //         action: 'create',
      //       };
      //     } else if (dropId == 'existingField') {
      //       let label = previousWidget.el?.getAttribute('label');
      //       let key = previousWidget.el?.getAttribute('key');
      //       let id = previousWidget.el?.getAttribute('field_id');
      //       item = {
      //         label,
      //         action: 'existingFields',
      //         key,
      //         _id: id,
      //         field_id: id,
      //       };
      //     }

      //     let layout = {
      //       x: newWidget.x,
      //       y: newWidget.y,
      //       cols: newWidget.w,
      //       rows: newWidget.h,
      //     };

      //     console.log('info after drop', item, layout);

      //     if (data.length > 0 || item.key != undefined)
      //       this.onEmptyCellSection(item, layout);

      //     //
      //   });
      // }

      // sections.forEach((section: any, i: any) => {
      //   let currentGrid!: GridStack;

      //   const unitSection = document.getElementById(section + 'MM');
      //   console.log('grid init', section + 'MM', unitSection);
      //   if (unitSection) {
      //     if (currentGrid) {
      //       currentGrid.destroy();
      //     }

      //     console.log('unit options', structuredClone(this.unitOptions), i);

      //     currentGrid = GridStack.init(this.unitOptions, unitSection);
      //     currentGrid.column(1, 'none');

      //     currentGrid.on('dropped', (event, previousWidget, newWidget) => {
      //       if (newWidget && newWidget.el) {
      //         console.log('data on drop', previousWidget, newWidget);
      //       }

      //       //
      //       // this.commonService.setWidgetDropped(previousWidget.el);

      //       let contentElement = previousWidget.el?.querySelector(
      //         '.grid-stack-content'
      //       );
      //       let id: string = contentElement ? contentElement.id : '';
      //       let dropId = previousWidget.el?.id;

      //       let data = [];
      //       let item: any = {};
      //       if (dropId == 'components') {
      //         data = NEW_COMPONENT_DATA[id];
      //         item = {
      //           data: data,
      //           action: 'create',
      //         };
      //       } else if (dropId == 'newFields') {
      //         data = NEW_FILTER_DATA[id];
      //         item = {
      //           data: data,
      //           action: 'create',
      //         };
      //       } else if (dropId == 'existingField') {
      //         let label = previousWidget.el?.getAttribute('label');
      //         let key = previousWidget.el?.getAttribute('key');
      //         let id = previousWidget.el?.getAttribute('field_id');
      //         item = {
      //           label,
      //           action: 'existingFields',
      //           key,
      //           _id: id,
      //           field_id: id,
      //         };
      //       }

      //       let layout = {
      //         x: newWidget.x,
      //         y: newWidget.y,
      //         cols: newWidget.w,
      //         rows: newWidget.h,
      //       };

      //       console.log('info after drop', item, layout);

      //       if (data.length > 0 || item.key != undefined)
      //         this.onEmptyCellSection(item, layout);

      //       //
      //     });
      //   }
      // });
    }

    //> footer
    const footer = document.getElementById('footerGridMM');

    if (footer) {
      if (this.footerGrid) {
        // this.footerGrid.destroy();
      }
      // this.setGridStackOptions();

      this.footerGrid = GridStack.init(this.footerOptions, footer);

      setTimeout(() => {
        this.footerGridInitialized = true;
      }, 100);
      this.footerGrid.column(12, 'none');
    }
  }

  checkBoxClicked(data: any, value: Array<string> | null = null): void {
    // getting section, filter or groupBy
    let parent: any;

    if (data.fType == 14) {
      parent = this.filterChips;
      // this.saved_key = '';
    } else if (
      ADD_SIDEBAR_PER_VIEW['search'][2].includes(data.fType) &&
      data.fType != 13
    ) {
      parent = this.groupByChips;
      // this.saved_key = '';
    } else if (data.fType == 13) {
      this.clearAll();

      let dataValueArr = data.value.split(' ');
      this.saved_value = dataValueArr;
      this.saved_key = data.key;
      let menuBody: any = this.filterPolicy['body'];

      let sections: any = Object.keys(menuBody);
      // click filters and groupBy fields, And add chips according to value array
      if (menuBody && sections) {
        sections.forEach((section: any) => {
          if (
            !menuBody[section].key.includes('saved') &&
            menuBody[section].childs
          ) {
            for (let val of dataValueArr) {
              let childIds = Object.values(menuBody[section].childs);
              const child = childIds.find(
                (childId: any) => childId._id === val,
              ) as any;
              if (child) {
                child.fValue = data.fValue;
                this.checkBoxClicked(child, dataValueArr);
              }
            }
          }
        });
      }
    }

    if (parent != undefined && data.fValue !== undefined && data.fType !== 13) {
      if (data.fValue == true) {
        //> checked
        if (this.filterChips.length > 0 && data.fType == 14) {
          if (value != undefined) {
            console.log('Filter content value in click checkbox ', value);
            const index = value.findIndex((v) => v === data._id);

            const mapping: any = {
              and: '&',
              or: '||',
            };
            if (index > 0) {
              const tempToggleElement = structuredClone(this.toggleElement);
              tempToggleElement['fValue'] = mapping[value[index - 1]];
              tempToggleElement['name'] = mapping[value[index - 1]];
              tempToggleElement['key'] =
                'toggleChip' + Math.floor(1000 + Math.random() * 9000);
              parent.push(structuredClone(tempToggleElement));
            }
          } else {
            this.toggleElement['key'] =
              'toggleChip' + Math.floor(1000 + Math.random() * 9000);
            parent.push(structuredClone(this.toggleElement));
          }
        }
        parent.push(data);
      } else if (data.fValue == false) {
        //> unchecked
        console.log('Filter content parent and data ', parent, ' data ', data);
        const index = parent.findIndex((obj: any) => obj.key === data.key);

        if (index >= 0) {
          if (index != 0 && data.fType == 14) {
            parent.splice(index - 1, 2);
          } else if (index == 0 && data.fType == 14) {
            parent.splice(index, 2);
          } else {
            parent.splice(index, 1);
          }
        }
      }

      if (this.groupByChips.length >= 5) {
        this.disableGroups();
      } else if (this.groupByChips.length < 5) {
        this.enableGroups();
      }

      if (this.filterChips.length >= 9) {
        this.disableFilters();
      } else if (this.filterChips.length < 9) {
        this.enableFilters();
      }

      // if (this.filterChips.length < 9 || this.groupByChips.length < 5) {
      //   this.enableChecks();
      // }
    }
  }

  updatePosition(y: any) {
    let fieldViewIds!: [string];

    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      let changedData: any = [];
      sections.forEach((section: any) => {
        if (
          menuBody[section] != undefined &&
          menuBody[section].key.includes('saved') &&
          menuBody[section].childs != undefined
        ) {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];

            // get fieldViews depending on ['1240'].layout.y

            if (child['1240'].layout && child['1240'].layout.y > y) {
              let fieldViewToBeUpdated: any = {};

              getBifurcatedDataFromField(child, {}, fieldViewToBeUpdated, {});
              fieldViewToBeUpdated['1240'].layout.y =
                fieldViewToBeUpdated['1240'].layout.y - 1;

              changedData.push({
                view: fieldViewToBeUpdated,
                _id: child.fieldviews_id,
              });
            }
          });
        }
      });

      if (changedData.length > 0) {
        const userCredentials = this.commonService.getUserCredentials();
        const fViewData = {
          orgs_id: userCredentials.orgId,
          // departments_id: '00000001',
          users_id: userCredentials.userId,
          roles_id: userCredentials.roleId,
          data: changedData,
          action: 1,
          collection: 'fieldviews',
          // "viewMapId": "00000001",
          // query: [['_id', 'in', [child.fieldviews_id]]],
        };

        this.backendService.updateAPI(fViewData).subscribe(
          (fieldResult: any) => {
            let apiResponse = returnAPIStatus(fieldResult.data);
            if (apiResponse.success) {
              console.log('!! response from updateAPI');
              // if (isNotPresent(this.selectedElement.isTable))
              //   this.commonService.changePage(0);

              // this.autoResizeTable(this.selectedElement.fieldviews_id || '');
              // // this.notifyMain();
              this.commonService.setUpdateDataInPolicyListener({
                type: 'userModeFilterDelete',
                data: {
                  viewMap: this.updatedViewMap,
                  update: fieldResult.data,
                },
              });
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  fieldResult.data || [{ isSuccess: true }],
                  fieldResult.message,
                  'Update',
                ),
              );
            } else {
              this.snackBar.openFromComponent(
                ToasterComponent,
                showAPIStatus(
                  [],
                  fieldResult.data[apiResponse.failedIndex || 0].message,
                ),
              );
            }
          },
          (error: any) => {
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus([], error.error.message),
            );
            console.log('!! error from updateAPI');
          },
        );
      } else {
        this.commonService.setUpdateDataInPolicyListener({
          type: 'userModeFilterDelete',
          data: {
            viewMap: this.updatedViewMap,
            update: [],
          },
        });
      }
    }
  }

  singleSelect(data: any) {
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (
          menuBody[section].key.includes('saved') &&
          !!menuBody[section].childs
        ) {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            if (child.key != data.key) {
              child.fValue = false;
            } else if (child.key == data.key) {
              child.fValue = data.fValue;
            }
          });
        }
      });
    }
  }

  // unchecks all elements in saved query section
  clearSavedFilters() {
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (
          menuBody[section].key.includes('saved') &&
          !!menuBody[section].childs
        ) {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            child.fValue = false;
          });
          this.saved_key = undefined;
        }
      });
    }
  }

  // clear all elements in checks and chips section (except saved query section)
  clearAll() {
    this.filterChips = [];
    this.groupByChips = [];

    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (
          !menuBody[section].key.includes('saved') &&
          menuBody[section].childs
        ) {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            child.fValue = false;
          });
        }
      });
    }
  }

  // disableChecks() {
  //   let menuBody: any = this.filterPolicy['body'];
  //   let sections: any = Object.keys(menuBody);

  //   if (menuBody && sections) {
  //     sections.forEach((section: any) => {
  //       if (menuBody[section].key != 'saved') {
  //         let childIds = Object.keys(menuBody[section].childs);
  //         childIds.forEach((childId: any) => {
  //           let child = menuBody[section].childs[childId];
  //           if (child.fValue !== true) {
  //             child.canEdit = false;
  //           }
  //         });
  //       }
  //     });
  //   }
  // }
  disableFilters() {
    // compared by fValue
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (
          menuBody[section].key.includes('saved') &&
          menuBody[section].key.includes('groupByField')
        ) {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            if (child.fValue !== true) {
              child.edit.isEditable = false;
            }
          });
        }
      });
    }
  }
  disableGroups() {
    // compared by fValue
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (
          !menuBody[section].key.includes('saved') &&
          !menuBody[section].key.includes('filter')
        ) {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            if (child.fValue !== true) {
              child.edit.isEditable = false;
            }
          });
        }
      });
    }
  }

  // enableChecks() {
  //   let menuBody: any = this.filterPolicy['body'];
  //   let sections: any = Object.keys(menuBody);

  //   if (menuBody && sections) {
  //     sections.forEach((section: any) => {
  //       if (menuBody[section].key != 'saved') {
  //         let childIds = Object.keys(menuBody[section].childs);
  //         childIds.forEach((childId: any) => {
  //           let child = menuBody[section].childs[childId];
  //           if (child.canedit !== true) {
  //             child.canEdit = true;
  //           }
  //         });
  //       }
  //     });
  //   }
  // }

  enableFilters() {
    // compared by canEdit
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (
          menuBody[section].key.includes('saved') &&
          menuBody[section].key.includes('groupByField')
        ) {
          if (!!menuBody[section] && menuBody[section].childs) {
            let childIds = Object.keys(menuBody[section].childs);
            childIds.forEach((childId: any) => {
              let child = menuBody[section].childs[childId];
              if (child.edit.isEditable !== true) {
                child.edit.isEditable = true;
              }
            });
          }
        }
      });
    }
  }
  enableGroups() {
    // compared by canEdit
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (
          menuBody[section].key.includes('saved') &&
          menuBody[section].key.includes('filter')
        ) {
          if (!!menuBody[section] && !!menuBody[section].childs) {
            let childIds = Object.keys(menuBody[section].childs);
            childIds.forEach((childId: any) => {
              let child = menuBody[section].childs[childId];
              if (child.edit.isEditable !== true) {
                child.edit.isEditable = true;
              }
            });
          }
        }
      });
    }
  }

  removeEmptyFilter(
    filters: Array<
      | FieldInterface
      | {
          key: string;
          name: string;
          fValue: string;
          data: Array<string>;
          expr: { user: string };
        }
    >,
  ) {
    for (let index = 0; index < filters.length; index++) {
      if (filters[index].expr && filters[index].expr!.user.trim() === '') {
        if (index !== 0) filters.splice(index - 1, 2);
        else if (index === 0) filters.splice(index, 2);
      }
    }
    return filters;
  }

  buttonClicked(element: any, event: any) {
    console.log('Button clicked calledd', element, event);
    let appliedFilter: any;
    if (this.commonService.getFilter()) {
      appliedFilter =
        this.commonService.getFilter()[this.sourceFieldView as string];
    }
    if (this.filterChips.length > 0 || this.groupByChips.length > 0) {
      const mapping: any = {
        '&': 'and',
        '||': 'or',
      };
      let saveOutput: any = '';
      let applyOutput: any = '';
      let filterOutput: any = '';
      let groupByOutput: any = '';

      if (element.key.includes('applyFilter')) {
        let saveCopy: any = [];
        let filterCopy: any = [];
        let groupByCopy: any = [];
        //resetting groupBy selected items
        this.commonService.setGroupbySelected({});

        this.filterChips = this.removeEmptyFilter(this.filterChips);
        this.filterChips.forEach((chip: any, i: number) => {
          if (i % 2 == 0) {
            if (chip.expr.user) {
              saveCopy.push(`(${chip.expr.user})`);
              filterCopy.push(`(${chip.expr.user})`);
            }
          } else if (i % 2 === 1) {
            saveCopy.push(mapping[chip.fValue]);
            filterCopy.push(mapping[chip.fValue]);
          }
        });
        this.groupByChips.forEach((chip) => {
          if (chip.key) {
            saveCopy.push('groupBy ' + chip.key);
            groupByCopy.push(chip.key);
          }
        });

        applyOutput = saveCopy.join(' ');
        if (filterCopy.length > 0) {
          filterOutput = filterCopy.join(' ');
        }
        if (groupByCopy.length > 0) {
          groupByOutput = groupByCopy.join(' ');
        }

        // saving keys
        this.filterChips.forEach((chip: any, i: number) => {
          if (i % 2 == 0) {
            if (chip._id) {
              if (!saveOutput) {
                saveOutput += `${chip._id}`;
              } else {
                saveOutput += ` ${chip._id}`;
              }
            }
          } else if (i % 2 === 1) {
            if (!saveOutput) {
              saveOutput += mapping[chip.fValue];
            } else {
              saveOutput += ` ${mapping[chip.fValue]}`;
            }
          }
        });
        this.groupByChips.forEach((chip) => {
          // if (chip.key) {
          //   saveOutput.push(chip.key);
          // }
          if (chip._id) {
            if (!saveOutput) {
              saveOutput += chip._id;
            } else {
              saveOutput += ` ${chip._id}`;
            }
          }
        });

        //checking if save search is selected
        let menuBody: any = this.filterPolicy['body'];
        let sections: any = Object.keys(menuBody);
        let saveSearchFound: any = {};
        if (menuBody && sections) {
          sections.forEach((section: any) => {
            if (menuBody[section].key.includes('saved')) {
              if (!!menuBody[section] && !!menuBody[section].childs) {
                saveSearchFound = Object.values(menuBody[section].childs).find(
                  (obj: any) => obj.fValue === true,
                );
                console.log('foundSection', saveSearchFound);
              }
            }
          });
        }

        this.commonService.updateApplyFilterListener({
          [this.sourceFieldView as string]: {
            filterAndGroupBy: saveOutput,
            completeQuery: applyOutput,
            saved_section:
              saveSearchFound !== undefined ? this.saved_key || '' : '',
            searchText:
              !!appliedFilter && typeof appliedFilter['searchText'] === 'string'
                ? appliedFilter['searchText']
                : '',
            query: filterOutput,
            groupBy: groupByOutput,
          },
        });
      } else if (element.key.includes('saveCurrentFilter')) {
        event.stopPropagation();
        const saveDialog = this.dialog.open(SaveFilterModalComponent, {
          height: '10rem',
          width: '27rem',
          data: {},
        });

        saveDialog.afterClosed().subscribe((result: any) => {
          console.log('Saving search', result);
          if (!!result && result.action === 'save') {
            this.filterChips.forEach((chip: any, i: number) => {
              if (i % 2 == 0) {
                if (chip._id) {
                  if (!saveOutput) {
                    saveOutput += chip._id;
                  } else {
                    saveOutput += ` ${chip._id}`;
                  }
                }
              } else if (i % 2 === 1) {
                if (!saveOutput) {
                  saveOutput += mapping[chip.fValue];
                } else {
                  saveOutput += ` ${mapping[chip.fValue]}`;
                }
              }
            });
            this.groupByChips.forEach((chip) => {
              console.log(
                'Save output when save search is clicked chips groupby ',
                chip,
              );
              if (chip._id) {
                if (!saveOutput) {
                  saveOutput += chip._id;
                } else {
                  saveOutput += ` ${chip._id}`;
                }
              }
            });
            //>
            let field = NEW_FIELDS_DATA['13'][0];
            let fieldViews = NEW_FIELDS_DATA['13'][1];

            let y;
            let body = this.filterPolicy['body'];
            console.log('This is teh filterpolicy', this.filterPolicy);
            for (const key in body) {
              if (body[key].key?.includes('saved')) {
                this.saveKeyInViewMap = key;
                let childs = body[key].childs;
                if (childs != undefined) {
                  y = Object.keys(childs).length;
                }
              }
            }

            field.dbConfig.source = this.collection;
            field = {
              ...field,
              value: saveOutput,
              // label: 'Saved search' + Math.floor(1000 + Math.random() * 90),
              name: result.name,
            };
            fieldViews['1240'].layout['x'] = 0;
            fieldViews['1240'].layout['y'] = y;
            fieldViews['1240'].visibility = 0;
            fieldViews['1240']['isVisible'] = true;

            this.createFields(field, fieldViews);
          }
        });
      } else if (element.key.includes('clearFilter')) {
        this.commonService.setGroupbySelected({});

        console.log('trying to clear filters', this.trigger);
        this.filterChips = [];
        this.groupByChips = [];
        this.trigger.closeMenu();
        setTimeout(() => {
          this.commonService.updateApplyFilterListener({
            [this.sourceFieldView as string]: {
              filterAndGroupBy: '',
              completeQuery: '',
              saved_section: '',
              searchText:
                !!appliedFilter &&
                typeof appliedFilter['searchText'] === 'string'
                  ? appliedFilter['searchText']
                  : '',
              query: '',
              groupBy: '',
            },
          });
        }, 200);
      }
    } else {
      if (element.key.includes('applyFilter')) {
        // this.throwError('Empty query, please select some fields!');
        this.commonService.updateApplyFilterListener({
          [this.sourceFieldView as string]: {
            filterAndGroupBy: '',
            completeQuery: '',
            saved_section: '',
            searchText:
              !!appliedFilter && typeof appliedFilter['searchText'] === 'string'
                ? appliedFilter['searchText']
                : '',
            query: '',
            groupBy: '',
          },
        });
      } else if (element.key.includes('saveCurrentFilter')) {
        event.stopPropagation();
        this.throwError('No changes to save !!');
      }
    }
  }

  removeChip(container: any, child: any, i: number, event: any) {
    event.stopPropagation();
    this.clearSavedFilters();
    child.fValue = false;
    this.checkBoxClicked(child);
  }

  toggleChip(element: FieldInterface) {
    this.clearSavedFilters();
    element.fValue = structuredClone(
      element.data.filter((d: string) => d !== element.fValue)[0],
    );
    element.name = element.fValue;
    element.data.unshift(structuredClone(element.fValue));
  }

  //
  onEmptyCellSection(item: any, itemComponent: any) {
    const keysInPolicy = Object.keys(structuredClone(this.filterPolicy) || {});

    let action = item['action'];

    if (action === 'create' && item.data !== undefined) {
      // droppedElement = droppedElement['1240'];
      let fieldViews = item.data[1];
      let fields = item.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = itemComponent.x;
      fieldViews['1240']['layout'].y = itemComponent.y;
      fieldViews['1240']['layout'].cols = itemComponent.cols;
      fieldViews['1240']['layout'].rows = itemComponent.rows;
      fieldViews['1240']['isVisible'] = true;
      fieldViews['1240']['visibility'] =
        VISIBILITY_ENUM['LABEL_WITH_COLON_AND_VALUE'];

      this.createFields(fields, fieldViews);
    } else if (
      action === 'existingFields' &&
      !keysInPolicy.includes(item._id)
    ) {
      if (item['layout'] == undefined) {
        item = { ...item, layout: {} };
      }
      item['layout'].x = itemComponent.x;
      item['layout'].y = itemComponent.y;
      item['layout'].cols = itemComponent.cols || 1;
      item['layout'].rows = itemComponent.rows || 1;

      this.createExistingFieldViews(itemComponent, item);
    } else {
      this.throwError('Cannot add same field twice');
    }
  }
  throwError(message: string) {
    this.snackBar.openFromComponent(
      ToasterComponent,
      showAPIStatus([], message),
    );
  }
  // This creates fields on drag and drop of new fields
  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [fields],
      // viewMapId: '00000009',
      collection: 'fields',
      action: 1,
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          if (result.data[0].status === CREATED) {
            //if saved filter created, update savedFilter object
            // if (result.data[0] && result.data[0].data.fType == 13) {
            //   this.savedFilter.saved_section = result?.data[0].data?.key;
            // }

            console.log(
              'savedSection saving',
              result?.data[0].data?.key,
              result,
            );

            this.fields = result.data;
            this.createFieldViews(fieldViews, result.data[0].data);
          }
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.message,
              'Create',
            ),
          );
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
              'Create',
            ),
          );
        }
      },
      (error) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'Creat'),
        );
      },
    );
  }

  // This creates field views on drag and drop of existing fields
  createExistingFieldViews(itemComponent: any, item: any) {
    let fieldId: string = item.key;
    let fieldKey: string = item.field_key;

    //! CAN BE OPTIMIZED
    let fieldViews: FieldInterface = {
      name: item.name,
      '1240': {
        valRepresentation: 31,
        visibility: 0,
        layout: item.layout,
        theme: {
          'font-size': '12px !important',
          'font-weight': '400',
        },
        isVisible: true,
      },
    };

    const userCredentials = this.commonService.getUserCredentials();
    const data = {
      orgs_id: userCredentials.orgId,
      // departments_id: '00000001',
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      data: [
        {
          name: fieldId,
          fields_id: item._id,
          view: fieldViews,
        },
      ],
      action: 1,
      source: 'fieldviews',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        let apiResponse = returnAPIStatus(result.savedData);
        if (apiResponse.success) {
          let fieldviews_id = result.savedData._id;
          let viewMapObj: any = {
            key: item.key,
            fieldviews_id: result.savedData._id,
          };

          let fieldObj = {
            _id: item.field_id,
            field_id: item.field_id,
          };

          this.insertInViewMap(
            viewMapObj,
            fieldObj,
            result.savedData,
            'existingField',
          );
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.message,
              'Create',
            ),
          );
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.savedData[apiResponse.failedIndex || 0].message,
              'Create',
            ),
          );
        }
      },
      (error) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'Create'),
        );
      },
    );
  }

  // This creates field views on drag and drop of new fields
  createFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
    let fieldId: string = field._id || '';
    let fieldKey: string = field.key || '';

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

    this.backendService.write(data).subscribe(
      (result: any) => {
        let apiResponse = returnAPIStatus(result.data);
        if (apiResponse.success) {
          let viewMapObj: any = {
            key: fieldKey,
            fieldviews_id: result.data[0].data._id,
          };
          this.fieldViews = result.data;
          this.insertInViewMap(viewMapObj, field, result.data[0].data);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              result.data || [{ isSuccess: true }],
              result.message,
              'Create',
            ),
          );
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              result.data[apiResponse.failedIndex || 0].message,
              'Create',
            ),
          );
        }
      },
      (error) => {
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'Create'),
        );
      },
    );
  }
  // This updates viewMap on drag and drop of new fields
  insertInViewMap(
    obj: any,
    field: FieldInterface,
    fieldView: FieldInterface,
    action: string = 'create',
  ) {
    console.log(
      'Calling insertingviewmap',
      obj,
      field,
      fieldView,
      action,
      !!this.saveKeyInViewMap &&
        this.viewMap.body[this.saveKeyInViewMap].childs,
      this.viewMap.body,
      this.saveKeyInViewMap,
    );
    let id: string = field._id || '';
    let savedChilds!: { [key: string]: viewMapHelperInterface };
    if (
      !!this.saveKeyInViewMap &&
      !!this.viewMap.body[this.saveKeyInViewMap] &&
      !this.viewMap.body[this.saveKeyInViewMap].childs
    ) {
      this.viewMap.body[this.saveKeyInViewMap].childs = {};
    }
    if (
      !!this.saveKeyInViewMap &&
      this.viewMap.body[this.saveKeyInViewMap].childs
    ) {
      savedChilds = this.viewMap.body[this.saveKeyInViewMap].childs as {
        [key: string]: viewMapHelperInterface;
      };
      savedChilds[id] = obj;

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
            _id: this.completeViewMap._id,
          },
        ],
        collection: 'viewmaps',
        // "viewMapId": "00000001",
        // query: [['_id', 'in', [this.completeViewMap._id]]],
      };

      this.backendService.updateAPI(data).subscribe(
        (result: any) => {
          let apiResponse = returnAPIStatus(result.data);
          if (apiResponse.success) {
            this.setGridStackOptions();

            this.filterChips = [];
            this.groupByChips = [];
            if (!!this.savedFilter) {
              // this.savedFilter.filterAndGroupBy = '';
              // this.savedFilter.saved_section = undefined;
            }
            this.commonService.setUpdate(this.viewMap);
            this.updatedViewMap = result.data[0].data;

            this.commonService.setUpdateDataInPolicyListener({
              type: 'userModeFilterCreate',
              data: {
                viewMap: this.updatedViewMap,
                field: this.fields,
                fieldViews: this.fieldViews,
              },
            });

            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus(
                result.data || [{ isSuccess: true }],
                result.message,
              ),
            );
          } else {
            this.snackBar.openFromComponent(
              ToasterComponent,
              showAPIStatus(
                [],
                result.data[apiResponse.failedIndex || 0].message,
              ),
            );
          }
        },
        (error) => {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], error.error.message),
          );
        },
      );
    }
  }

  compareFn(a: KeyValue<string, any>, b: KeyValue<string, any>): number {
    return a.value[1240].layout.x - b.value[1240].layout.x;
  }

  trackByKey(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.key;
  }
}
