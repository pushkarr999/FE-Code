import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  Renderer2,
} from '@angular/core';
import { GridStack, GridStackOptions } from 'gridstack';

@Component({
  selector: 'app-digital-twin',
  templateUrl: './digital-twin.component.html',
  styleUrls: ['./digital-twin.component.scss'],
})
export class DigitalTwinComponent implements AfterViewInit {
  grid!: GridStack;
  rowOptions!: GridStackOptions;
  @Input() element: any = {};
  @Input() isMagicModal = false;
  ngAfterViewInit() {
    this.initializeGridStack();
  }
  constructor(
    private renderer: Renderer2,
    private el: ElementRef,
  ) {}
  private initializeGridStack(): void {
    console.log('initializeGridStack in canvas ');
    // if (this.element.key !== undefined) {
    let gridELement = document.getElementById(
      this.element._id + (this.isMagicModal ? 'fullScreen' : ''),
    );

    if (gridELement) {
      if (this.grid) {
        this.grid.destroy(false); // Destroy the existing GridStack instance to reinitialize
      }

      this.rowOptions = {
        animate: false,
        handle: '.drag',
        disableDrag: false,
        disableResize: false,
        staticGrid: false,
        cellHeight: 24,
        margin: '10px',
        minRow: this.element.rowCount || 50,
        maxRow: this.element.rowCount || 50,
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
          // handles: 'se',
        },
      };

      this.grid = GridStack.init(this.rowOptions, gridELement);
      this.grid.disable();

      this.grid.column(this.element.columnCount || 10, 'none');
      // const component = this.el.nativeElement.getElementById(
      //   this.element._id,
      // );
      // this.renderer.setStyle(component, 'visibility', 'hidden');

      // this.gridstackEventListener();
      // this.gridInitialized = true;

      // this.commonService.setGridInitialized(this.element.parentGridKey);
    }
    // }
  }
}
