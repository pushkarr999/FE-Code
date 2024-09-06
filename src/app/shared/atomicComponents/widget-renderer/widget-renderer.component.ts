import { AfterViewInit, Component, Input, Renderer2 } from '@angular/core';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-widget-renderer',
  templateUrl: './widget-renderer.component.html',
  styleUrls: ['./widget-renderer.component.scss'],
})
export class WidgetRendererComponent implements AfterViewInit {
  @Input() element: any = {
    key: 'widget-renderer',
    childs: {
      abcd2: {
        _id: '00000002',

        valRepresentation: 33,
        label: 'ADDED Component',
        isVisible: true,
        1240: {
          valRepresentation: 33,
          visibility: 1,
          visible: { isVisible: true },
          layout: {
            x: 0,
            y: 1,
            rows: 2,
            cols: 2,
          },
        },
      },
    },
  };

  VAL_REPRESENTATION = VAL_REPRESENTATION;
  gridHeader!: GridStack;
  gridBody!: GridStack;
  magicModeEnabled: boolean = true;
  addWidgetListener!: Subscription;
  gridInitialized!: boolean;
  headerOptions!: GridStackOptions;
  bodyOptions!: GridStackOptions;
  dynamicallyAddedStyle!: any;

  listeningGridEvents!: boolean;
  constructor(
    private commonService: CommonService,
    private renderer: Renderer2,
  ) {}
  getObjectValues(obj: any): any[] {
    // return policy as array
    if (obj != undefined) return Object.values(obj);
    else return [];
  }
  ngAfterViewInit(): void {
    this.initializeGridStack();
  }

  private initializeGridStack(): void {
    console.log('initializeGridStack ', this.element);
    if (this.element.key !== undefined) {
      let headerElement = document.getElementById(this.element.key + 'header');

      console.log('This is the gridstack initializeGridStack', headerElement);

      if (headerElement) {
        if (this.gridHeader) {
          this.gridHeader.destroy(false); // Destroy the existing GridStack instance to reinitialize
        }
        console.log(
          'This is the gridHeader initializeGridStack',
          headerElement,
        );

        this.headerOptions = {
          animate: false,
          handle: '.drag',
          staticGrid: false,
          disableDrag: true,
          disableResize: true,
          cellHeight: 48,
          margin: 0,
          minRow: 0,
          maxRow: 100,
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

        this.gridInitialized = true;
        // this.renderer.setStyle(
        //   element,
        //   'background-size',
        //   `100px 62px, calc(${
        //     100 / (this.grid.getColumn() as number)
        //   }% + 0px) 100px, 20px 20px, 20px 20px`
        // );
        console.log(
          'Initializing gridstack initializeGridStack',
          this.gridHeader,
        );

        // // if (this.magicModeEnabled && !this.listeningGridEvents) {
        // //   setTimeout(() => {
        this.gridstackHeaderEventListeners();
        // // }, 1500);
        // // }
        // // this.applyCustomColumnStyles(60);
      }

      let bodyELement = document.getElementById(this.element.key + 'body');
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
          // cellHeight: auto,
          margin: 0,
          minRow: 0,
          maxRow: 100,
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

        this.gridBody = GridStack.init(this.bodyOptions, bodyELement);
        // this.grid.disable()

        this.gridBody.column(12, 'none');

        this.gridInitialized = true;
        // this.renderer.setStyle(
        //   element,
        //   'background-size',
        //   `100px 62px, calc(${
        //     100 / (this.grid.getColumn() as number)
        //   }% + 0px) 100px, 20px 20px, 20px 20px`
        // );
        console.log(
          'Initializing gridstack initializeGridStack',
          this.gridBody,
        );

        // // if (this.magicModeEnabled && !this.listeningGridEvents) {
        // //   setTimeout(() => {
        this.gridstackBodyEventListeners();
        // // }, 1500);
        // // }
        // // this.applyCustomColumnStyles(60);
      }
    }
  }
  gridstackHeaderEventListeners() {
    if (this.magicModeEnabled && this.gridHeader) {
      console.log('Listening to events in form');
      this.listeningGridEvents = true;
      this.gridHeader.setStatic(false);

      this.gridHeader.opts.disableDrag = false;

      this.gridHeader.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          console.log('This is change', item);

          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        console.log('These are changed items', changedItems);
      });

      this.gridHeader.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {},
      );
      this.gridHeader.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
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

          console.log('This is the grid', this.gridHeader.el);

          this.renderer.appendChild(this.gridHeader.el, styleElement);

          this.dynamicallyAddedStyle = styleElement;
          // this.commonService.setWidgetDragStart(event, el);
        },
      );
      this.gridHeader.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          console.log('entered dragstop placeholder');
          // if (
          //   this.dynamicallyAddedStyle &&
          //   this.dynamicallyAddedStyle.parentNode === this.grid.el
          // ) {
          //   this.renderer.removeChild(this.grid.el, this.dynamicallyAddedStyle);
          //   this.dynamicallyAddedStyle = null; // Reset reference
          //   console.log('removed reorder placeholder');
          // }
        },
      );
    }
  }
  gridstackBodyEventListeners() {
    if (this.magicModeEnabled && this.gridBody) {
      console.log('Listening to events in form');
      this.listeningGridEvents = true;
      this.gridBody.setStatic(false);

      this.gridBody.opts.disableDrag = false;

      this.gridBody.on('change', (event: Event, items: GridStackNode[]) => {
        let changedItems: any = {};
        items.forEach((item: GridStackNode) => {
          console.log('This is change', item);

          let node: GridStackNode = item.el?.gridstackNode || {}; // {x, y, width, height, id, ....}
          let contentElement = item.el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';
          changedItems[id] = node;
        });
        console.log('These are changed items', changedItems);
      });

      this.gridBody.on(
        'dropped',
        (
          event: Event,
          previousWidget: GridStackNode,
          newWidget: GridStackNode,
        ) => {},
      );
      this.gridBody.on('dragstart', (event: Event, el: GridItemHTMLElement) => {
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

        console.log('This is the grid', this.gridBody.el);

        this.renderer.appendChild(this.gridBody.el, styleElement);

        this.dynamicallyAddedStyle = styleElement;
        // this.commonService.setWidgetDragStart(event, el);
      });
      this.gridBody.on('dragstop', (event: Event, el: GridItemHTMLElement) => {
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
