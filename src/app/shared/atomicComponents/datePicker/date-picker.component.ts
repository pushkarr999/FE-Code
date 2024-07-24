import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';


@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss'],
})
export class DatePickerComponent {
  @Input() element!: FieldInterface;
  @Output() onChange: EventEmitter<any> = new EventEmitter();

  showDatepicker: boolean = true;

  public dateTimeInput!: Date;
  public dateTimePicker!: Date;

  @ViewChild('dateDialog') menu: any;

  ngOnInit() {
    this.dateTimeInput = structuredClone(
      this.element.fValue || this.element.value
    );
    this.dateTimeInput = new Date((this.dateTimeInput as any) * 1000) as Date;
    console.log('on date input ', this.element, this.dateTimeInput);
  }

  openMatMenu() {
    this.dateTimePicker = structuredClone(this.dateTimeInput);
    this.showDatepicker = true;
    // this.dateTimePicker.open();
  }

  closeMenu() {
    console.log('hii', this.dateTimePicker);
    this.dateTimeInput = this.dateTimePicker;
    this.showDatepicker = false;
    this.onChange.emit({
      value: Math.floor((this.dateTimePicker as any) / 1000),
    });
  }

  stopPropagation(event: any) {
    if (event.target !== null && event.target.className == 'setButton') {
      this.dateTimeInput = structuredClone(this.dateTimePicker);
      this.showDatepicker = false;
      this.element.fValue = structuredClone(this.dateTimeInput);
    } else {
      event.stopPropagation();
    }
  }

}
