import { isNotPresent } from './../../../../utilities/helpers';
import {
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import {
  CompactType,
  DisplayGrid,
  GridType,
  GridsterItem,
  GridsterConfig,
  GridsterComponent,
} from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { Router } from '@angular/router';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';

@Component({
  selector: 'app-ui-builder',
  templateUrl: './ui-builder.component.html',
  styleUrls: ['./ui-builder.component.scss'],
})
export class UiBuilderComponent {
  /**
   * This component provides a rule engine that takes merged policy as an input and outputs the UI.
   */

  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};
  @Input() bgColor!: string;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;
  @Input() gridsterOptions!: GridsterConfig;
  @Input() tableData!: { [key: string]: any };
  @Input() magicModeEnabled: boolean = false;

  isMagic: boolean = false;
  @ViewChild('gridster') gridsterComponent!: GridsterComponent;
  columnWidth!: number;
  numberOfCols: number = 60;
  selectedItem!: FieldInterface | null;
  resizeTimeout!: ReturnType<typeof setTimeout>;
  viewId!: number;

  constructor(private commonService: CommonService, private router: Router) {
    console.log('isMagic', this.isMagic);
  }

  field: FieldInterface = {
    key: 'key1',
    label: 'label1',
  };
  onResized() {
    window.dispatchEvent(new Event('resize'));
    console.log('// this.adjustNameGap( itemComponent)');
  }

  @HostListener('window:resize', ['$event'])
  windowResized() {
    this.onResized();
  }

  breadcrumb!: BreadcrumbInterface[];

  ngOnInit(): void {
    this.viewId = Math.floor(1000 + Math.random() * 9000);
    const str = localStorage.getItem('breadcrumb');

    console.log('>>>>>', str);

    if (str != null) {
      this.breadcrumb = JSON.parse(str);
    }
    console.log('>>>>>>', this.breadcrumb);

    console.log('received policy', this.gridsterPolicy);

    this.commonService.getMagicModeToggle().subscribe((element: boolean) => {
      this.magicModeEnabled = element;
    });
  }

  ngAfterViewInit(): void {
    // this.onResized();
    this.calculateColumnWidth();
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('changes have occurred', changes);
  }


  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    clearTimeout(this.resizeTimeout);
    this.resizeTimeout = setTimeout(() => {
      // this.windowWidth = window.innerWidth;
      this.calculateColumnWidth();
      console.log('window width changed', window.innerWidth);
    }, 500);
  }

  calculateColumnWidth() {
    if (this.gridsterComponent) {
      const gridsterWidth = this.gridsterComponent.el.clientWidth;
      this.columnWidth = gridsterWidth / this.numberOfCols;
      console.log('Column Width:', this.columnWidth, this.gridsterPolicy);
    }
  }
  callCta(item: FieldInterface) {
    console.log('Clicked Item', item);
    if (!isNotPresent(item.cta)) {
      this.commonService.callCta(item);
    }
  }

  //-----------draggable code experimentation
  onDragStart(event: any, item: FieldInterface) {
    item['action'] = 'create';
    event?.dataTransfer.setData('application/json', JSON.stringify(item));
    event.dataTransfer.dropEffect = 'move';
    console.log('drag started');
  }
  //-----------------------------------------
}
