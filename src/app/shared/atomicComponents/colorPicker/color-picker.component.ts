import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  HostListener,
  Input,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-color-picker',
  templateUrl: './color-picker.component.html',
  styleUrls: ['./color-picker.component.scss'],
})
export class ColorPickerComponent {
  colorInput: string = '#b4da55';
  colorPickerColor: string = '#b4da55';
  @ViewChild('menuContacts') trigger!: any;
  colorPickerValueSet(colorChanged: string) {
    console.log('colorPickerValueSet ', colorChanged);
    if (colorChanged) {
      this.colorInput = colorChanged;
      this.colorPickerColor = colorChanged;
    }
    this.trigger?.closeMenu();
  }
}
