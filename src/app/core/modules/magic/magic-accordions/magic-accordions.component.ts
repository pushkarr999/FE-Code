import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { Router } from '@angular/router';
import {
  GridItemHTMLElement,
  GridStack,
  GridStackNode,
  GridStackOptions,
} from 'gridstack';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VIEW_MAP_TYPE } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-accordions',
  templateUrl: './magic-accordions.component.html',
  styleUrls: ['./magic-accordions.component.scss'],
})
export class MagicAccordionsComponent implements OnInit, OnChanges {
  @Input() label!: string;
  @Input() existingFieldList!: any[];
  @Input() element!: any;
  @Input() selectedViews!: any;

  filteredList!: any[];
  searchText!: string;
  searchField: FieldInterface = {
    placeholder: 'Search',
    canEdit: true,
    fIcon: 'search',
  };
  defaultViewDropdown1440: any = {
    label: 'Default View',
    key: '1440.defaultView',
    valueOptions: [],
    canEdit: true,
    disabled: false,
  };

  defaultViewDropdown1240: any = {
    label: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    canEdit: true,
    disabled: false,
  };
  defaultViewDropdown900: any = {
    label: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    canEdit: true,
    disabled: false,
  };

  defaultViewDropdown600: any = {
    label: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    canEdit: true,
    disabled: false,
  };

  defaultViewDropdown500: any = {
    label: 'Default View',
    key: '1240.defaultView',
    valueOptions: [],
    canEdit: true,
    disabled: false,
  };
  gridExistingFields!: GridStack;
  rowOptions: GridStackOptions = {
    animate: false,
    handle: '.drag',
    disableDrag: false,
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

  constructor(private commonService: CommonService, private router: Router) {}

  ngOnInit(): void {
    console.log('ACCORDION ELEMENT ', structuredClone(this.element));

    this.filteredList = structuredClone(this.existingFieldList);
  }

  ngAfterViewInit() {
    setTimeout(() => {
      this.initializeGridStack();
    }, 100);
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log(' ACCORDION ON CHANGE ', this.selectedViews);
    let views = VIEW_MAP_TYPE;
    const defaultViewOption: any[] = [];
    this.selectedViews?.forEach((view: any) => {
      defaultViewOption.push({
        key: view,
        label: views[view],
      });
    });
    if (this.element) {
      (this.defaultViewDropdown1440.fValue = this.element['1440.defaultView']),
        (this.defaultViewDropdown1240.fValue =
          this.element['1240.defaultView']),
        (this.defaultViewDropdown900.fValue = this.element['900.defaultView']),
        (this.defaultViewDropdown600.fValue = this.element['600.defaultView']),
        (this.defaultViewDropdown500.fValue = this.element['500.defaultView']),
        (this.defaultViewDropdown1440.valueOptions = defaultViewOption);
      this.defaultViewDropdown1240.valueOptions = defaultViewOption;
      this.defaultViewDropdown900.valueOptions = defaultViewOption;
      this.defaultViewDropdown600.valueOptions = defaultViewOption;
      this.defaultViewDropdown500.valueOptions = defaultViewOption;
    }
    this.filteredList = structuredClone(this.existingFieldList);
  }

  initGrid() {
    this.initializeGridStack();
  }

  destroyGrid() {
    if (this.gridExistingFields) {
      this.gridExistingFields.destroy();
    }
  }

  onChange(event: any) {
    this.filteredList = structuredClone(this.existingFieldList);

    this.searchText = (event?.target?.value).toLowerCase();
    console.log('FILTERING EXISTING FIELDS', event);
    const tempList = this.filteredList.filter((field) => {
      // console.log(
      //   'FILTERING EXISTING FIELDS ',
      //   field.label.toLowerCase(),
      //   this.searchText.toLowerCase(),
      //   field.label.toLowerCase().includes(this.searchText.toLowerCase())
      // );
      return field.label.toLowerCase().includes(this.searchText.toLowerCase());
    });
    this.filteredList = tempList;
  }
  setProperty(value: any, key: string) {
    console.log('visible', value, key);
    this.element[key] = value;
  }

  private initializeGridStack(): void {
    const existingFields = document.getElementById('gridExistingFields');
    if (existingFields) {
      if (this.gridExistingFields) {
        this.gridExistingFields.destroy();
      }

      this.gridExistingFields = GridStack.init(this.rowOptions, existingFields);

      this.gridExistingFields.column(1);
      this.gridExistingFields.on(
        'change',
        (event: Event, items: GridStackNode[]) => {
          items.forEach((item: any) => {
            console.log('This is change', item);
          });
        }
      );

      this.gridExistingFields.on(
        'dragstart',
        (event: Event, el: GridItemHTMLElement) => {
          let node: GridStackNode = el.gridstackNode || {};

          let contentElement = el?.querySelector('.grid-stack-content');
          let id: string = contentElement
            ? contentElement.id.substring(0, 8)
            : '';

          const field = this.filteredList.find((field: any) => field._id == id);
          el.setAttribute('label', field.label);
          el.setAttribute('field_id', id);
          el.setAttribute('key', field.key);
          if (this.router.url.includes('list?')) {
            node.w = 5;
          }
          if (this.router.url.includes('detail?')) {
            node.w = 1;
          }

          this.commonService.setWidgetDragStart(event, el);
        }
      );

      this.gridExistingFields.on(
        'dragstop',
        (event: Event, el: GridItemHTMLElement) => {
          this.commonService.setWidgetDragStop(event, el);
        }
      );
    }
  }
}
