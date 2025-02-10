import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ChangeDetectorRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-font-awesome-icon-menu',
  templateUrl: './font-awesome-icon-menu.component.html',
  styleUrls: ['./font-awesome-icon-menu.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      multi: true,
      useExisting: FontAwesomeIconMenuComponent,
    },
  ],
})
export class FontAwesomeIconMenuComponent
  implements OnInit, AfterViewInit, ControlValueAccessor
{
  constructor(private cdr: ChangeDetectorRef) {}
  @Input() element: FieldInterface = {};
  @Input() magicModeEnabled!: boolean;
  @Input() inMagicModal: boolean = false;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  selectedIcon: string | null = null;
  @ViewChild('labelContent') labelContent!: ElementRef;
  @ViewChild('dateDialog') menu: any;
  tooltipText: string | undefined;
  icons: string[] = [
    'user',
    'home',
    'cog',
    'bell',
    'envelope',
    'lock',
    'camera',
    'download',
    'upload',
    'trash',
    'search',
    'eye',
    'edit',
    'save',
    'globe',
    'phone',
    'calendar',
    'map-marker',
    'chart-bar',
    'shopping-cart',
    'folder',
    'file',
    'plus',
    'minus',
    'check',
  ];
  ngOnInit() {
    console.log('Logging the valoptions', this.element.valueOptions);
  }
  ngAfterViewInit() {
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth
      ) {
        this.tooltipText = this.element.name;
      } else {
        this.tooltipText = undefined;
      }
    }, 1000);
  }
  selectIcon(icon: any) {
    console.log('Selecting an icon', icon);
    this.selectedIcon = icon;
    this.element['1240'].fValue = icon;
    this.element.fValue = icon;
    this.onChange(this.element.fValue);
    this.cdr.detectChanges();
  }

  openMenu() {
    // document.getElementById('icon-menu')?.click();
  }
  valueChanged(event: any): void {
    this.onChange(event);
  }
  writeValue(input: any) {
    if (input && input != null) this.element.fValue = input;
    this.selectedIcon = this.element.fValue
      ? this.element.fValue
      : this.element['1240'].fValue;
    // this.commonService.callCta(this.element['1240']);
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: any) {}
}
