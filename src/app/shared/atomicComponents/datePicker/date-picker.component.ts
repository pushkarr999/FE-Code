import { AfterViewInit, Component, ElementRef, Input, ViewChild } from '@angular/core';
import { MatMenuTrigger } from '@angular/material/menu';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';


@Component({
  selector: 'app-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss']
})
export class DatePickerComponent {
  @Input() element!: FieldInterface;

  showDatepicker: boolean = true;

  public dateTimeInput!: Date;
  public dateTimePicker!: Date;

  @ViewChild('dateDialog') menu: any;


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
