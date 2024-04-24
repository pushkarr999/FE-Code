import { Component, Input } from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isNotPresent } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss']
})
export class ButtonComponent {
  @Input() element!: FieldInterface;

  constructor(private commonService: CommonService){}

  callCta(item : FieldInterface){
    console.log("Clicked Item",item)
    if(!isNotPresent(item.cta)){
      this.commonService.callCta(item);
    }
  }
}
