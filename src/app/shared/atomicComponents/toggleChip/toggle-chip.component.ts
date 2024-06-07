import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-toggle-chip',
  templateUrl: './toggle-chip.component.html',
  styleUrls: ['./toggle-chip.component.scss']
})
export class ToggleChipComponent {
  @Input() element!:FieldInterface;


  ngOnInit(){
    
  }
  callCta(element: FieldInterface){
    console.log(element)
    element.fValue = structuredClone(element.data.pop());
    element.data.unshift(structuredClone(element.fValue));
  }
}
