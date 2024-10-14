import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-textbox',
  templateUrl: './magic-textbox.component.html',
  styleUrls: ['./magic-textbox.component.scss'],
})
export class MagicTextboxComponent {
  constructor(private commonService:CommonService){}  
  @Input() element!: FieldInterface;
  @Output() change = new EventEmitter<any>();
  @Output() input = new EventEmitter<any>();
  @Output() enterPress = new EventEmitter<any>();
  isMagicMode:boolean=false;
  ngOnInit(){
    this.isMagicMode=this.commonService.getMagicMode()
  }
  inputChanges(event: Event) {
    // console.log('INPUT CHANGED', event);
    this.change.emit(event);
  }
  valueChanges(event: any) {
    // console.log('EVENT CHANGED', event, this.input);
    if (event.target && event.target.value) {
      if (this.element.type === 1 || this.element.type === 2) {
        console.log('event.target.value  1st');
        event.target.value = parseFloat(event.target.value);
      }
    }

    this.input.emit(event);
  }
  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.enterPress.emit(event);
    }
  }
}
