import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-custom-check-box',
  templateUrl: './custom-check-box.component.html',
  styleUrls: ['./custom-check-box.component.scss'],
})
export class CustomCheckBoxComponent {
  @Input() element!: FieldInterface;
  @Input() completeElement!: FieldInterface;
  ngOnInit() {
    this.completeElement.fValue = false
    console.log('custom checkbox init...', structuredClone(this.element), structuredClone(this.completeElement));
  }
  selectedElement() {
    console.log("checked...", structuredClone(this.element), structuredClone(this.completeElement));

    
  }
  deleteClicked() {}
}
