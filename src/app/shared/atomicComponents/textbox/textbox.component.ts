import { Component, Input, OnChanges } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-textbox',
  templateUrl: './textbox.component.html',
  styleUrls: ['./textbox.component.scss']
})
export class TextboxComponent{
  @Input() element!: FieldInterface;
  oldValue!: string;

  ngOnInit(){
    console.log("Change Happened")
    this.oldValue = structuredClone(this.element.fValue);
  }

  inputChanges(event: any){
    // if(event.target.value.length > 25){
    //   console.log("Changes", event.target.value)
    //   this.element.fValue = structuredClone(this.oldValue);
    // }
    // else{
    //   this.element.fValue = event.target.value;
    //   this.oldValue = event.target.value;
    // }
  }
}
