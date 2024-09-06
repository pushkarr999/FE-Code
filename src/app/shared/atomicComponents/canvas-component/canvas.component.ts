import {
  AfterViewInit,
  Component,
  Input,
  OnDestroy,
  OnInit,
  Renderer2,
} from '@angular/core';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-canvas',
  templateUrl: './canvas.component.html',
  styleUrls: ['./canvas.component.scss'],
})
export class CanvasComponent implements OnInit, OnDestroy, AfterViewInit {
  @Input() element: FieldInterface = {
    label: 'Graphical Component',
  };

  VISIBLITY_ENUM: any = {
    0: 'SHOW_ONLY_HEADER',
    1: 'SHOW_ONLY_BODY',
    2: 'SHOW_BOTH_HEADER_AND_BODY',
  };
  settingElement: FieldInterface = {
    fValue: 'kebab',
    childs: {
      addBtn: {
        valRepresentation: 2,
        label: 'Add',
        isVisible: true,
        1240: {
          label: 'Add',
          valRepresentation: 2,
          visible: { isVisible: true },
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
        label: 'Edit',
        1240: {
          visible: { isVisible: true },
          valRepresentation: 2,
          label: 'Edit',

          layout: {
            x: 0,
            y: 2,
            rows: 2,
            cols: 1,
          },
        },
      },
    },
  };
  rowOptions!: GridStackOptions;
  grid!: GridStack;
  magicModeEnabled: boolean = true;
  addWidgetListener!: Subscription;
  gridInitialized!: boolean;
  dynamicallyAddedStyle!: any;

  listeningGridEvents!: boolean;
  constructor(
    private commonService: CommonService,
    private renderer: Renderer2,
  ) {}
  ngOnInit(): void {
    console.log(
      'ELEMNT IN GRAPHCIAL COMPONENT ',
      structuredClone(this.element),
    );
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

        let policyKeys = Object.keys(this.element.childs || {});
        this.rowOptions = {
          animate: false,
          handle: '.drag',
          staticGrid: true,
          disableDrag: true,
          disableResize: false,
          cellHeight: 48,
          margin: 0,
          minRow: 0,
          maxRow: 100,
          float: true,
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
        // this.grid.disable()

        this.grid.column(12, 'none');

        this.gridInitialized = true;
        // this.renderer.setStyle(
        //   element,
        //   'background-size',
        //   `100px 62px, calc(${
        //     100 / (this.grid.getColumn() as number)
        //   }% + 0px) 100px, 20px 20px, 20px 20px`
        // );
        console.log('Initializing gridstack', this.grid);

        // // if (this.magicModeEnabled && !this.listeningGridEvents) {
        // //   setTimeout(() => {
        this.gridstackEventListeners();
        // // }, 1500);
        // // }
        // // this.applyCustomColumnStyles(60);
      }
    }
  }

  gridstackEventListeners() {
    if (this.magicModeEnabled && this.grid) {
      console.log('Listening to events in form');
      this.listeningGridEvents = true;
      this.grid.setStatic(false);

      this.grid.opts.disableDrag = false;

      this.grid.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          console.log('This is change', item);

          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
          this.commonService.setWidgetResized(id);
        });
        console.log('These are changed items', changedItems);
      });

      this.grid.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {},
      );
      this.grid.on('dragstart', (event: Event, el: GridItemHTMLElement) => {
        console.log('entered grid dragstart', event, el);

        let node: GridStackNode = el.gridstackNode || {};
        let newClassStyles = '';
        const newClassName = 'grid-stack-placeholder';
        newClassStyles = `
            background: #E7F5E9;
            border: none;
            height: 32px !important;
          `;
        const styleElement = this.renderer.createElement('style');
        styleElement.innerHTML = `.graphicalBody > .${newClassName} { ${newClassStyles} }`;

        console.log('This is the grid', this.grid.el);

        this.renderer.appendChild(this.grid.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;
        // this.commonService.setWidgetDragStart(event, el);
      });
      this.grid.on('dragstop', (event: Event, el: GridItemHTMLElement) => {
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
}
