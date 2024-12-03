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
  DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS,
  VAL_REPRESENTATION,
} from 'src/app/utilities/constants/constants';
import {
  flattenObj,
  getBifurcatedDataFromField,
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
  isLoading: boolean = false;
  DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS =
    DEFAULT_WIDGET_DIMENSIONS_RESTRICTIONS;
  VISIBLITY_ENUM: any = {
    0: 'SHOW_ONLY_HEADER',
    1: 'SHOW_ONLY_BODY',
    2: 'SHOW_BOTH_HEADER_AND_BODY',
  };
  settingElement: FieldInterface = {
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
          visible: { isVisible: true },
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
          visible: { isVisible: true },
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
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
  ) {}
  ngOnInit(): void {
    this.widgetPolicies = this.commonService.getWidgetPolicies();
    console.log('$Widget policies: ', this.widgetPolicies);

    this.ctaSubscription = this.commonService
      .getCtaListener()
      .subscribe((element: FieldInterface) => {
        if (element.cta) {
          if (element.cta['click']?.type == 0) {
            this.ctaFunctionCaller(element);
          }
        }
      });

    this.addWidgetListener = this.commonService
      .getAddWidgetListener()
      .subscribe((addWidget: any) => {
        console.log('addWidgetListener ', addWidget);
        const keys = Object.keys(addWidget);
        keys.forEach((key) => {
          if (this.element.childs)
            this.element.childs[key + Math.random() * 1000] = addWidget[key];
        });
      });
  }
  ngOnDestroy(): void {
    this.addWidgetListener?.unsubscribe();
    this.ctaSubscription?.unsubscribe();
    // this.commonService.setCanvasState(
    //   this.element.key as string,
    //   false,
    // );
  }

  ngAfterViewInit(): void {
    this.initializeGridStack();
  }
  onSubmit(): void {}
  getObjectValues(obj: FieldInterface): any[] {
    // return policy as array
    if (obj != undefined) return Object.values(obj);
    else return [];
  }

  private initializeGridStack(): void {
    console.log('initializeGridStack ', this.element);
    if (this.element.key !== undefined) {
      let element = document.getElementById(this.element.key);

      console.log('This is the gridstack initializeGridStack', element);

      if (element) {
        if (this.grid) {
          this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
        }

        const isEditable = this.commonService.getCanvasState(this.element.key);
        console.log('$canvasState isEditable', isEditable);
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
          float: true,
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
            handles: 'se',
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
      }
    }
  }

  gridstackEventListener() {
    this.grid.on('change', (event: Event, items: GridStackNode[]) => {
      console.log('These are change event', event, items);
      // window.dispatchEvent(new Event('resize'));
      let changedItems: any = {};
      items.forEach((item: any) => {
        console.log('This is change', item);
        let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
        let contentElement = item.el?.querySelector('.grid-stack-content');
        let id: string = contentElement
          ? contentElement.id.substring(0, 8)
          : '';
        changedItems[id] = node;
      });

      this.canvasFieldChanged(changedItems);
    });
  }

  canvasFieldChanged(changedItem: any) {
    let changedKeys = Object.keys(changedItem);
    let changedData: any = [];
    console.log('These are the changed keys', changedItem, changedKeys);

    changedKeys.forEach((key: string) => {
      console.log('TRIGGER RESIZE ', key);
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
          extra,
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
        console.log('This is the changed fieldview', fieldViews);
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

      console.log('Update this', fieldViewData);

      this.commonService.setGraphicData({ isLoading: true, data: null });
      this.backendService.updateAPI(fieldViewData).subscribe(
        (fieldViewResult: any) => {
          console.log('!! response from updateAPI', fieldViewResult);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              fieldViewResult.data || [{ isSuccess: true }],
              'Widget updated successfully',
              'Update',
            ),
          );
          
          this.commonService.setGraphicData({ isLoading: false, data: null });

          // this.onAddContainerItems(mainChangedItem)
          console.log('field updated', fieldViewResult);
        },
        (error: any) => {
          console.log('!! error from updateAPI', error);
          this.commonService.setMagicModeLoaderListener(false);
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus(
              [],
              'Failed to add widget. Please try again.',
              'Update',
            ),
          );
          console.log('error while updating', error);
        },
      );
    }
  }

  ctaFunctionCaller(element: FieldInterface) {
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
    console.log('This is toggleEditWidget', toggleElement);
    if (toggleElement.fValue) {
      this.grid.enable();
    } else {
      this.grid.disable();
    }

    this.commonService.setCanvasState(
      this.element.key as string,
      toggleElement.fValue,
    );
  }

  trackByFieldViewId(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.fieldviews_id;
  }
}
