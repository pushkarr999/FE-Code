import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  Renderer2,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  DEFAULT_WIDGET_DIMENSIONS_PER_WIDGETTYPE,
  DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import {
  flattenObj,
  getBifurcatedDataFromField,
  returnAPIStatus,
  showAPIStatus,
  unflattenObject,
} from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';

@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.scss'],
})
export class CanvasComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() element: FieldInterface = {
    name: 'Graphical Component',
  };
  // svgUrl = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 132 50'><rect width='106' height='34' y='10' x='14' rx='4' fill='%23e5f1fa'/></svg>")`;
  @Input() isMagicModal = false;
  isLoading: boolean = false;
  DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS =
    DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS;
  toggleElement!: FieldInterface;
  VISIBLITY_ENUM: any = {
    0: 'SHOW_ONLY_HEADER',
    1: 'SHOW_ONLY_BODY',
    2: 'SHOW_BOTH_HEADER_AND_BODY',
  };
  settingElement: FieldInterface = {
    '1240': {
      fValue: 'kebab',
      theme: {
        width: '16px',
      },
      childs: {
        addBtn: {
          valRepresentation: 2,
          name: 'Add',
          isVisible: true,

          1240: {
            name: 'Add',
            valRepresentation: 2,
            isVisible: true,
            cta: {
              click: {
                type: 0,
                detail: {
                  url: 'addWidgetModalInDetail',
                },
              },
            },
            layout: {
              x: 0,
              y: 0,
              rows: 2,
              cols: 1,
            },
          },
        },
        editBtn: {
          valRepresentation: 2,
          isVisible: true,
          name: 'Edit',
          1240: {
            isVisible: true,
            valRepresentation: 2,
            name: 'Edit',

            layout: {
              x: 0,
              y: 2,
              rows: 2,
              cols: 1,
            },
            cta: {
              click: {
                type: 0,
                detail: {
                  url: 'toggleEditWidgetHeader',
                },
              },
            },
          },
        },
      },
    },
  };
  rowOptions!: GridStackOptions;
  grid!: GridStack;
  magicModeEnabled: boolean = true;
  addWidgetListener!: Subscription;
  ctaSubscription!: Subscription;
  gridInitialized!: boolean;
  dynamicallyAddedStyle!: any;
  widgetPolicies!: any;
  VAL_REPRESENTATION = VAL_REPRESENTATION;
  listeningGridEvents!: boolean;
  fullScreenSubscription!: Subscription;
  editMode: boolean = true;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar
  ) {}
  ngOnInit(): void {
    this.widgetPolicies = this.commonService.getWidgetPolicies();

    this.ctaSubscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        console.log('CTA IN CANVAS ', element);
        if (element.cta) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
        }
      });
    this.fullScreenSubscription = this.commonService
      .getFullScreenSubscription()
      .subscribe((value) => {
        if (value) {
          this.grid.disable();
          this.commonService.setCanvasState(
            this.toggleElement.key as string,
            false
          );
        }
      });

    this.addWidgetListener = this.commonService
      .getAddWidgetListener()
      .subscribe((addWidget: any) => {
        const keys = Object.keys(addWidget);
        keys.forEach((key) => {
          if (this.element.childs)
            this.element.childs[key + Math.random() * 1000] = addWidget[key];
        });
      });
    // window.addEventListener('resize', () =>
    //   this.updateSvgBackgroundSize(this.grid)
    // );
  }
  ngOnDestroy(): void {
    this.addWidgetListener?.unsubscribe();
    this.ctaSubscription?.unsubscribe();
    if (this.grid) this.grid.destroy();
    this.fullScreenSubscription?.unsubscribe();
    // this.commonService.setCanvasState(
    //   this.element.key as string,
    //   false,
    // );
  }

  ngAfterViewInit(): void {
    this.initializeGridStack();
    setTimeout(() => {
      // this.updateSvgBackgroundSize(this.grid);
    }, 1000);
  }
  onSubmit(): void {}
  getObjectValues(obj: FieldInterface): any[] {
    // return policy as array
    if (obj != undefined) return Object.values(obj);
    else return [];
  }
  calculateHeight(id: any, property: string) {
    if (this.widgetPolicies) {
      const matchedPolicy = this.widgetPolicies[`${id}`]['view']['body'];
      let widgetTypeKey = null;
      for (const key in matchedPolicy) {
        if (matchedPolicy[key].fType === 109) {
          widgetTypeKey = matchedPolicy[key]['key'];
          break; // Exit loop once found
        }
      }
      // console.log(
      //   'This is the key for this widgett:',
      //   widgetTypeKey,
      //   DEFAULT_WIDGET_DIMENSIONS_PER_WIDGETTYPE[widgetTypeKey][property]
      // );
      return DEFAULT_WIDGET_DIMENSIONS_PER_WIDGETTYPE[widgetTypeKey]
        ? DEFAULT_WIDGET_DIMENSIONS_PER_WIDGETTYPE[widgetTypeKey][property]
        : 0;
    }
  }
  private initializeGridStack(): void {
    console.log('initializeGridStack in canvas ');
    if (this.element.key !== undefined) {
      let element = document.getElementById(this.element.key);

      if (element) {
        if (this.grid) {
          this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
        }

        const isEditable = this.commonService.getCanvasState(this.element.key);
        let policyKeys = Object.keys(this.element.childs || {});
        this.rowOptions = {
          animate: false,
          handle: '.drag',
          disableDrag: false,
          disableResize: false,
          staticGrid: false,
          cellHeight: 48,
          margin: '10px',
          minRow: 0,
          maxRow: 100,
          float: false,
          alwaysShowResizeHandle: true,
          acceptWidgets: function (el) {
            let id = el.getAttribute('id') || '0';
            return (
              id == 'newFields' || id == 'components' || id == 'existingField'
            );
          },
          draggable: {
            handle: '.drag',
            scroll: true,
          },
          resizable: {
            handles: 'se, sw, ne, nw, e, w, n, s',
          },
        };

        this.grid = GridStack.init(this.rowOptions, element);

        this.grid.disable();

        this.grid.column(12, 'none');
        this.toggleEditWidget({
          fValue: isEditable,
        });
        this.gridstackEventListener();
        this.gridInitialized = true;

        this.commonService.setGridInitialized(this.element.parentGridKey);
      }
    }
  }

  gridstackEventListener() {
    this.grid.on('change', (event: Event, items: GridStackNode[]) => {
      // this.updateSvgBackgroundSize(this.grid);
      console.log('These are change event');
      // window.dispatchEvent(new Event('resize'));
      let changedItems: any = {};
      items?.forEach((item: any) => {
        let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
        let contentElement = item.el?.querySelector('.grid-stack-content');
        let id: string = contentElement
          ? contentElement.id.substring(0, 8)
          : '';
        changedItems[id] = node;
      });

      this.canvasFieldChanged(changedItems);
    });
    // this.grid.on('resizestop', () => this.updateSvgBackgroundSize(this.grid));
  }

  canvasFieldChanged(changedItem: any) {
    let changedKeys = Object.keys(changedItem);
    let changedData: any = [];
    console.log('These are the changed keys', changedKeys);

    changedKeys.forEach((key: string) => {
      this.commonService.setWidgetResized(key);
      if (
        this.element.childs !== undefined &&
        this.element.childs[key] !== undefined
      ) {
        let fields: FieldInterface = {};
        let fieldViews: FieldInterface = {};
        let extra = {};
        getBifurcatedDataFromField(
          flattenObj(this.element.childs[key]),
          fields,
          fieldViews,
          extra
        );
        fieldViews = unflattenObject(fieldViews);

        if (fieldViews['1240'].layout !== undefined) {
          fieldViews['1240'].layout.x = changedItem[key].x;
          fieldViews['1240'].layout.y = changedItem[key].y;
          fieldViews['1240'].layout.rows = changedItem[key].h;
          fieldViews['1240'].layout.cols = changedItem[key].w;
        }

        if (this.element.childs[key].fieldviews_id != undefined) {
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
        action: 1,
        roles_id: userCredentials.roleId,
        data: changedData,
        collection: 'fieldviews',
      };

      this.commonService.setDashboardFieldviews(changedData);
      // this.commonService.setGraphicData({ isLoading: true, data: null });
      // this.backendService.updateAPI(fieldViewData).subscribe(
      //   (fieldViewResult: any) => {
      //     let apiResponse = returnAPIStatus(fieldViewResult.data);
      //     if (apiResponse.success) {
      //       this.snackBar.openFromComponent(
      //         ToasterComponent,
      //         showAPIStatus(
      //           fieldViewResult.data || [{ isSuccess: true }],
      //           'Widget updated successfully',
      //           'Update',
      //         ),
      //       );

      //       this.commonService.setGraphicData({ isLoading: false, data: null });

      //       // this.onAddContainerItems(mainChangedItem)
      //     } else {
      //       this.commonService.setMagicModeLoaderListener(false);
      //       this.snackBar.openFromComponent(
      //         ToasterComponent,
      //         showAPIStatus(
      //           [],
      //           fieldViewResult.data[apiResponse.failedIndex || 0].message,
      //           'Update',
      //         ),
      //       );
      //     }
      //   },
      //   (error: any) => {
      //     this.commonService.setMagicModeLoaderListener(false);
      //     this.snackBar.openFromComponent(
      //       ToasterComponent,
      //       showAPIStatus(
      //         [],
      //         'Failed to add widget. Please try again.',
      //         'Update',
      //       ),
      //     );
      //   },
      // );
    }
  }

  ctaFunctionCaller(element: FieldInterface) {
    console.log('CTA IN CANVAS');
    if (element.cta) {
      if (element.cta['click'].detail?.url) {
        const functionName: string = element.cta['click'].detail?.url;

        switch (functionName) {
          case 'toggleEditWidgetHeader':
            this.toggleEditWidgetHeader(element);
            break;
          case 'toggleEditWidget':
            this.toggleEditWidget(element);
            break;
        }
      }
    }
  }

  toggleEditWidgetHeader(element: FieldInterface) {
    this.grid.enable();
  }

  toggleEditWidget(toggleElement: FieldInterface) {
    console.log('$toggleOnInit ', toggleElement);
    this.toggleElement = toggleElement;
    if (toggleElement.fValue) {
      this.grid.enable();
    } else {
      this.grid.disable();
    }
    this.editMode = toggleElement.fValue;
    this.commonService.setCanvasState(
      this.element.key as string,
      toggleElement.fValue
    );
  }

  trackByFieldViewId(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.fieldviews_id;
  }

  // updateSvgBackgroundSize(grid: any) {
  //   const container: any = document.querySelector('.grid-stack.canvasBody');
  //   console.log('containerss before', container, grid);

  //   if (!container || !grid) return;

  //   const colCount = grid.getColumn();
  //   const containerWidth = container.clientWidth;

  //   const cellWidth = containerWidth / colCount;
  //   const rowHeight = parseFloat(grid.opts.cellHeight) || 60;

  //   console.log('containerss', container, grid, cellWidth, rowHeight);

  //   // Set new background-size based on current cell size
  //   container.style.backgroundSize = `${cellWidth}px ${rowHeight}px`;
  // }

  //browser window event listener to update background size on resize
}
