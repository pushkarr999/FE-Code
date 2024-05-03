import { Component, Input, ViewChild } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-date-time-picker',
  templateUrl: './date-time-picker.component.html',
  styleUrls: ['./date-time-picker.component.scss']
})
export class DateTimePickerComponent {
  @Input() element!: FieldInterface;

  showDatepicker: boolean = true;

  public dateTimeInput!: Date;
  public dateTimePicker!: Date;

  @ViewChild('dateDialog') menu: any;

  timePicker: FieldInterface = {
    valRepresentation: 18,
    isVisible: {
      '1400': true
    },
    layout:{
      x:15,
      y:10,
      rows:15,
      cols:15
    },
    fValue: 'ABC',
    fLabel: 'placeholder123',
    fKey: 'DATE123',
  }
  
  ngOnInit(){
    this.dateTimeInput = structuredClone(this.element.fValue);
  }

  openMatMenu(){
    this.dateTimePicker = structuredClone(this.dateTimeInput);
    this.showDatepicker = true;
    // this.dateTimePicker.open();
  }
  
  closeMenu(){
    console.log("hii")
    this.showDatepicker = false;
  }

  stopPropagation(event: any){
    if(event.target !== null && event.target.className == 'setButton'){
      this.dateTimeInput = structuredClone(this.dateTimePicker);
      this.showDatepicker = false;
      this.element.fValue = structuredClone(this.dateTimeInput);
    }
    else{
      event.stopPropagation();
    }
  }
}
