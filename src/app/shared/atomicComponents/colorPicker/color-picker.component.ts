import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-color-picker',
  templateUrl: './color-picker.component.html',
  styleUrls: ['./color-picker.component.scss'],
})
export class ColorPickerComponent implements OnInit {
  @Input() colorInput: string = '#b4da55';
  @Input() element!: FieldInterface;
  colorPickerColor: string = '#b4da55';
  hasError: boolean = false;
  @ViewChild('menuContacts') trigger!: any;

  ngOnInit() {
    this.colorPickerColor = this.colorInput;
  }

  colorPickerValueSet(colorChanged: string) {
    console.log('colorPickerValueSet ', colorChanged);
    if (colorChanged) {
      this.colorInput = colorChanged;
      this.colorPickerColor = colorChanged;
    }
    this.trigger?.closeMenu();
  }
  changeColorInput(color: string) {
    console.log('colorChanged', color);
    if (color.includes('#')) {
      this.hasError = false;
      this.colorPickerColor = color;
    } else {
      this.hasError = true;
    }
  }
}
