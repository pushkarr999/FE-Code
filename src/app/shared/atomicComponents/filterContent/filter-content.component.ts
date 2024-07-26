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
import { Observable, Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ADD_SIDEBAR_PER_VIEW,
  NEW_COMPONENT_DATA,
  NEW_FIELDS_DATA,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import {
  insertFieldViewsIntoScreenSize,
  insertIntoViewMap,
  isNotPresent,
  makeGridsterPolicy,
} from 'src/app/utilities/helpers';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-filter-content',
  templateUrl: './filter-content.component.html',
  styleUrls: ['./filter-content.component.scss'],
})
export class FilterContentComponent implements OnChanges {
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private renderer: Renderer2
  ) {}
  @Input() isMagicModeEnabled: boolean = false;
  @Input() filterPolicy!: { [key: string]: { [key: string]: FieldInterface } };
  @Input() completeViewMap!: any;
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

  savedSelected: boolean = false;

  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  unitOptions!: GridStackOptions;
  footerOptions!: GridStackOptions;
  optionsForSaved: GridStackOptions = {
    animate: true,
    handle: '.drag',
    disableDrag: true,
    disableResize: true,
    cellHeight: 32,
    margin: 0,
    float: true,
    minRow: 9,
    maxRow: 1000,
    acceptWidgets: false,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };
  optionsForFilterAndGroupBy: GridStackOptions = {
    animate: true,
    handle: '.drag',
    disableDrag: false,
    disableResize: true,
    cellHeight: 32,
    margin: 0,
    float: true,
    minRow: 9,
    maxRow: 1000,
    acceptWidgets: true,
    draggable: {
      handle: '.drag',
      scroll: true,
    },
  };

  saveFilterButton = {
    valRepresentation: 2,
    label: 'Save Current Filter',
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
    label: 'Apply Filter',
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
    label: '&',
    data: ['&', '||'],
  };

  // completeViewMap!: any;
  // viewMap!: ViewMapInterface;

  ngOnInit() {
    console.log(
      '...on init inside filter content',
      structuredClone(this.filterPolicy)
    );
    this.commonService.getFilterMenuOpenListener().subscribe(() => {
      console.log('menu opened', structuredClone(this.filterPolicy));
      setTimeout(() => {
        this.initializeGridStack();
      }, 100);
    });

    this.commonService.getCheckBoxListener().subscribe((obj: any) => {
      let data = obj.element;
      let sectionKey = obj.section;

      console.log('check box clicked', structuredClone(obj));

      this.checkBoxClicked(data, sectionKey);
    });

    // this.policyUpdateSubscription = this.policyUpdate.subscribe(
    //   (dataPack: any) => {
    //     console.log('data pack', dataPack);

    //     const filterPolicy = dataPack?.filterPolicy;
    //     this.completeViewMap = dataPack?.completeViewMap;
    //     this.viewMap = dataPack?.completeViewMap?.view;

    //     if (Object.keys(this.filterPolicy['body']).length > 0) {
    //       this.setGridStackOptions();
    //       setTimeout(() => {
    //         this.initializeGridStack();
    //       }, 100);
    //     }
    //   }
    // );
  }

  ngOnDestroy() {
    // this.policyUpdateSubscription.unsubscribe();
    console.log('filter content is destroyed');
  }

  ngOnChanges(changes: SimpleChanges) {
    this.viewMap = this.completeViewMap?.view;
    console.log(
      'These are the changes',
      structuredClone(this.filterPolicy),
      structuredClone(this.viewMap)
    );
    if (Object.keys(this.filterPolicy['body']).length > 0) {
      this.setGridStackOptions();
      setTimeout(() => {
        console.log('before grid init', structuredClone(this.filterPolicy));
        this.initializeGridStack();
      }, 100);
    }
  }
  ngAfterViewInit() {
    console.log(
      '...after view init inside filter content',
      structuredClone(this.filterPolicy)
    );
  }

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
      animate: true,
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
      animate: true,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: true,
      minRow: 9,
      maxRow: 1000,
      acceptWidgets: true,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
    this.optionsForFilterAndGroupBy = {
      animate: true,
      handle: '.drag',
      disableDrag: false,
      disableResize: true,
      cellHeight: 32,
      margin: 0,
      float: true,
      minRow: 9,
      maxRow: 1000,
      acceptWidgets: true,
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
      acceptWidgets: false,
      draggable: {
        handle: '.drag',
        scroll: true,
      },
    };
  }

  saved_value!: Array<string>;
  private initializeGridStack(): void {
    console.log(
      '...initializing gridstack',
      structuredClone(this.filterPolicy)
    );

    //> header
    const header = document.getElementById('headerGridMM');
    if (header) {
      if (this.headerGrid) {
        // this.headerGrid.destroy();
      }
      // this.setGridStackOptions();

      this.headerGrid = GridStack.init(this.headerOptions, header);

      this.headerGrid.column(12, 'none');
    }
    console.log('init header grid', this.headerGrid);

    //> body
    const body = document.getElementById('bodyGridMM');
    if (body) {
      if (this.bodyGrid) {
        // this.bodyGrid.destroy();
      }

      // this.setGridStackOptions();
      console.log(
        'body options',
        structuredClone(this.bodyOptions),
        structuredClone(this.filterPolicy)
      );

      this.bodyGrid = GridStack.init(this.bodyOptions, body);

      this.bodyGrid.column(3, 'none');

      const filterBody = this.filterPolicy['body'];
      const sections = Object.keys(filterBody);
      console.log(
        'grid init in body..',
        structuredClone(this.filterPolicy),
        sections
      );

      console.log(
        '...check',
        structuredClone(sections),
        structuredClone(filterBody)
      );
      console.log('init body grid', this.bodyGrid);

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
      console.log(
        'before footer grid init',
        structuredClone(this.footerOptions),
        structuredClone(this.filterPolicy['footer'])
      );

      this.footerGrid = GridStack.init(this.footerOptions, footer);

      this.footerGrid.column(12, 'none');
    }
    console.log('init footer grid', this.footerGrid);
    console.log('initialized..', this.bodyGrid);
  }

  checkBoxClicked(
    data: any,
    section: any = 'other',
    value: Array<string> | null = null
  ): void {
    // getting section, filter or groupBy
    let parent: any;
    console.log('Filter chips ', this.filterChips);

    // if (this.savedSelected == true && data.type != 13 && section != 'other') {
    //   this.clearSavedFilters();
    // }
    if (this.savedSelected == true) {
      this.clearSavedFilters();
    }

    if (data.type == 14) {
      parent = this.filterChips;
    } else if (
      ADD_SIDEBAR_PER_VIEW['search'][2].includes(data.type) &&
      data.type != 13
    ) {
      parent = this.groupByChips;
    } else if (data.type == 13) {
      this.clearAll();

      // this.singleSelect(data);

      this.saved_value = data.value;

      let menuBody: any = this.filterPolicy['body'];

      let sections: any = Object.keys(menuBody);

      // check filters and groupBy fields and add chips, according to value array
      if (menuBody && sections) {
        sections.forEach((section: any) => {
          if (menuBody[section].key !== 'saved') {
            let childIds = Object.keys(menuBody[section].childs);
            childIds.forEach((childId: any) => {
              let child = menuBody[section].childs[childId];
              if (data.value.includes(child.key) == true) {
                child.fValue = data.fValue;
                this.checkBoxClicked(child, data.value);
              }
            });
          }
        });
        this.savedSelected = data.fValue;
      }
    }

    console.log('sectionnnnnnnnnnnnnnnn', data, structuredClone(parent));

    if (parent != undefined && data.fValue !== undefined && data.type !== 13) {
      if (data.fValue == true) {
        //> checked
        if (this.filterChips.length > 0 && data.type == 14) {
          console.log('Value on manual check ', value);
          if (value != undefined) {
            const index = value.findIndex((v) => v === data.key);
            const mapping: any = {
              and: '&',
              or: '||',
            };
            if (index > 0) {
              const tempToggleElement = structuredClone(this.toggleElement);
              tempToggleElement['fValue'] = mapping[value[index - 1]];
              tempToggleElement['label'] = mapping[value[index - 1]];
              tempToggleElement['key'] =
                'toggleChip' + Math.floor(1000 + Math.random() * 9000);
              parent.push(structuredClone(tempToggleElement));
            }
          } else {
            this.toggleElement['key'] =
              'toggleChip' + Math.floor(1000 + Math.random() * 9000);
            console.log('Toggle element in else ', this.toggleElement);
            parent.push(structuredClone(this.toggleElement));
          }
        }
        parent.push(data);
      } else if (data.fValue == false) {
        //> unchecked
        console.log('Parent in uncheck ', structuredClone(parent));
        const index = parent.findIndex((obj: any) => obj.key === data.key);

        console.log('unchecked index', index);

        if (index >= 0) {
          if (index != 0 && data.type == 14) {
            parent.splice(index - 1, 2);
          } else if (index == 0 && data.type == 14) {
            parent.splice(index, 2);
          } else {
            parent.splice(index, 1);
          }
        }
      }
    }
  }

  // isSavedSelected() {
  //   let menuBody: any = this.filterPolicy['body'];
  //   let sections: any = Object.keys(menuBody);

  //   if (menuBody && sections) {
  //     sections.forEach((section: any) => {
  //       if (menuBody[section].key == 'saved') {
  //         let childIds = Object.keys(menuBody[section].childs);
  //         childIds.forEach((childId: any) => {
  //           let child = menuBody[section].childs[childId];
  //           if (child.fValue == true) {
  //             this.savedSelected = true;
  //           }
  //         });
  //       }
  //     });
  //   }
  // }

  singleSelect(data: any) {
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (menuBody[section].key == 'saved') {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            if (child.key != data.key) {
              child.fValue = false;
              console.log(
                'inside single select',
                structuredClone(child),
                structuredClone(data),
                child.key != data.key
              );
            } else if (child.key == data.key) {
            }
          });
        }
      });
    }
  }

  clearSavedFilters() {
    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (menuBody[section].key == 'saved') {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            child.fValue = false;
            // this.checkBoxClicked(child);

            // if (data.value.includes(child.key) == true) {
            //   child.fValue = data.fValue;
            //   this.checkBoxClicked(child, data.value);
            //   console.log(
            //     'saved check',
            //     structuredClone(data.value),
            //     structuredClone(child)
            //   );
            // } else {
            //   child.fValue = false;
            //   this.checkBoxClicked(child);
            // }
          });
        }
      });
    }
    this.savedSelected = false;
  }

  clearAll() {
    this.filterChips = [];
    this.groupByChips = [];

    let menuBody: any = this.filterPolicy['body'];
    let sections: any = Object.keys(menuBody);

    if (menuBody && sections) {
      sections.forEach((section: any) => {
        if (menuBody[section].key != 'saved') {
          let childIds = Object.keys(menuBody[section].childs);
          childIds.forEach((childId: any) => {
            let child = menuBody[section].childs[childId];
            child.fValue = false;
          });
        }
      });
    }
  }

  buttonClicked(element: any, event: any) {
    const mapping: any = {
      '&': 'and',
      '||': 'or',
    };
    let saveOutput: any = [];
    let applyOutput: any = '';

    if (element.key == 'applyFilter') {
      console.log(
        'apply filter clicked',
        structuredClone(this.filterChips),
        structuredClone(this.groupByChips)
      );

      this.filterChips.forEach((chip: any, i: number) => {
        if (i % 2 == 0) {
          if (chip.expr.user) {
            saveOutput.push(chip.expr.user);
          }
        } else if (i % 2 === 1) {
          saveOutput.push(mapping[chip.fValue]);
        }
      });
      this.groupByChips.forEach((chip) => {
        if (chip.key) {
          saveOutput.push('groupBy ' + chip.key);
        }
      });

      applyOutput = saveOutput.join(' ');

      console.log('output: ', saveOutput, applyOutput);
    } else if (element.key == 'saveCurrentFilter') {
      event.stopPropagation();
      console.log('save filter clicked', structuredClone(this.filterPolicy));

      this.filterChips.forEach((chip: any, i: number) => {
        if (i % 2 == 0) {
          if (chip.key) {
            saveOutput.push(chip.key);
          }
        } else if (i % 2 === 1) {
          saveOutput.push(mapping[chip.fValue]);
        }
      });
      this.groupByChips.forEach((chip) => {
        if (chip.key) {
          saveOutput.push(chip.key);
        }
      });

      let field = NEW_FIELDS_DATA['2'][0];
      let fieldViews = NEW_FIELDS_DATA['2'][1];

      let y;
      let body = this.filterPolicy['body'];
      for (const key in body) {
        if (body[key].key == 'saved') {
          let childs = body[key].childs;
          if (childs != undefined) {
            y = Object.keys(childs).length;
          }
        }
      }

      console.log('output: ', saveOutput);

      field = {
        ...field,
        value: saveOutput,
        label: 'Saved search' + Math.floor(1000 + Math.random() * 90),
      };
      fieldViews['1240'].layout['x'] = 0;
      fieldViews['1240'].layout['y'] = y;
      fieldViews['1240'].visibility = 0;

      console.log('on save: ', structuredClone(this.filterPolicy));

      this.createFields(field, fieldViews);
    }
  }

  removeChip(container: any, child: any, i: number, event: any) {
    event.stopPropagation();
    this.clearSavedFilters();
    console.log('remove chip clicked', container, child, i);
    child.fValue = false;
    this.checkBoxClicked(child);
  }

  toggleChip(element: FieldInterface) {
    this.clearSavedFilters();
    element.fValue = structuredClone(
      element.data.filter((d: string) => d !== element.fValue)[0]
    );
    element.label = element.fValue;
    element.data.unshift(structuredClone(element.fValue));
  }

  //
  onEmptyCellSection(item: any, itemComponent: any) {
    const keysInPolicy = Object.keys(structuredClone(this.filterPolicy) || {});

    let action = item['action'];

    console.log('existing fieldview to be created ', itemComponent);
    if (action === 'create' && item.data !== undefined) {
      // droppedElement = droppedElement['1240'];
      let fieldViews = item.data[1];
      let fields = item.data[0];

      // !SCREEN SIZE HARDCODED
      fieldViews['1240']['layout'].x = itemComponent.x;
      fieldViews['1240']['layout'].y = itemComponent.y;
      fieldViews['1240']['layout'].cols = itemComponent.cols;
      fieldViews['1240']['layout'].rows = itemComponent.rows;
      fieldViews['1240']['canEdit'] = true;
      console.log(
        '...input for create fields',
        structuredClone(fields),
        structuredClone(fieldViews)
      );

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
      item['layout'].cols = itemComponent.cols;
      item['layout'].rows = itemComponent.rows;

      console.log(
        '...input for create existing field views',
        structuredClone(itemComponent),
        structuredClone(item)
      );
      this.createExistingFieldViews(itemComponent, item);
    } else {
      console.log(
        'These are present now',
        keysInPolicy,
        item._id,
        item
        // structuredClone(this.filterPolicy)
      );

      this.throwError('Cannot add same field twice');
    }
  }
  throwError(message: string) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'start',
      verticalPosition: 'bottom',
      data: {
        isError: true,
        title: message,
      },
    });
  }
  // This creates fields on drag and drop of new fields
  createFields(fields: FieldInterface, fieldViews: FieldInterface) {
    console.log('Field while creating fields ', fields);
    console.log('Fieldview while creating fieldviews ', fieldViews);
    const data = {
      orgs_id: '00000002',
      // departments_id: '00000001',
      users_id: '00000001',
      roles_id: '00000001',
      data: [fields],
      viewMapId: this.completeViewMap._id,
      collection: 'fields',
      action: 1,
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        if (result.data[0].status === 201) {
          this.createFieldViews(fieldViews, result.data[0].data);
        }
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
      }
    );
  }

  // This creates field views on drag and drop of existing fields
  createExistingFieldViews(itemComponent: any, item: any) {
    let fieldId: string = item.key;
    let fieldKey: string = item.field_key;

    //! CAN BE OPTIMIZED
    let fieldViews: FieldInterface = {
      valRepresentation: 0,
      label: item.label,
      '1240': {
        valRepresentation: 0,

        layout: item.layout,
        theme: {
          'font-size': '12px !important',
          'font-weight': '400',
        },
        canEdit: true,
      },
    };

    const data = {
      orgs_id: '00000002',
      departments_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
      data: {
        name: fieldId,
        fields_id: item._id,
        view: fieldViews,
      },
      source: 'fieldviews',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result, item);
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
          'existingField'
        );
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
      }
    );
  }

  // This creates field views on drag and drop of new fields
  createFieldViews(fieldViews: FieldInterface, field: FieldInterface) {
    let fieldId: string = field._id || '';
    let fieldKey: string = field.key || '';

    const data = {
      orgs_id: '00000002',
      // departments_id: '00000002',
      users_id: '00000001',
      roles_id: '00000001',
      action: 1,
      data: [
        {
          name: fieldId,
          fields_id: fieldId,
          view: fieldViews,
        },
      ],
      collection: 'fieldviews',
    };

    this.backendService.write(data).subscribe(
      (result: any) => {
        console.log('!! response from write', result);
        let viewMapObj: any = {
          key: fieldKey,
          fieldviews_id: result.data[0].data._id,
        };
        console.log(
          '...input for insert in view map',
          structuredClone(viewMapObj)
        );

        this.insertInViewMap(viewMapObj, field, result.data[0].data);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isSuccess: true,
            title: result.message,
          },
        });
      },
      (error) => {
        console.log('!! error from write', error);
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: error.error.message,
          },
        });
      }
    );
  }
  // This updates viewMap on drag and drop of new fields
  insertInViewMap(
    obj: any,
    field: FieldInterface,
    fieldView: FieldInterface,
    action: string = 'create'
  ) {
    console.log(
      '...input inside insert in view map',
      structuredClone(obj),
      structuredClone(field),
      structuredClone(fieldView),
      structuredClone(action)
    );
    let id: string = field._id || '';
    let savedChilds;
    if (this.viewMap.body['00001603'].childs) {
      savedChilds = this.viewMap.body['00001603'].childs;
      savedChilds[id] = obj;

      console.log(
        'before view map update',
        structuredClone(obj),
        structuredClone(this.viewMap)
      );

      const data = {
        orgs_id: '00000002',
        // departments_id: '00000001',
        users_id: '00000001',
        roles_id: '00000001',
        data: {
          view: this.viewMap,
        },
        collection: 'viewmaps',
        // "viewMapId": "00000001",
        query: [['_id', 'in', [this.completeViewMap._id]]],
      };

      this.backendService.updateAPI(data).subscribe(
        (result: any) => {
          console.log('!! response from updateAPI', result);

          this.setGridStackOptions();

          this.commonService.setUpdate(this.viewMap);
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isSuccess: true,
              title: result.message,
            },
          });
        },
        (error) => {
          console.log('!! error from updateAPI', error);
          this.snackBar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: error.error.message,
            },
          });
        }
      );
    }
  }
}
