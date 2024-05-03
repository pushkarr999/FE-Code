import { Component, Input } from '@angular/core';
import { GridsterConfig } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-accordion',
  templateUrl: './accordion.component.html',
  styleUrls: ['./accordion.component.scss'],
})
export class AccordionComponent {
  @Input() element!: FieldInterface;
  @Input() gridsterPolicy!: {[key:string]: FieldInterface};
  appIcon: FieldInterface = {}
  expansionPanelIcon: FieldInterface = {
    fValue: 'downArrow',
    fKey: 'downArrowExpansionPanel',
    theme:{
      'scale':'0.66'
    }
  }
  rows: number = 2;
  constructor(private commonService: CommonService){}

  ngOnInit(){

    for(let child in this.element.childs){
      this.rows+= 2;
    }

    this.appIcon = {
      fValue: this.element.fIcon,
      fKey: 'icon' + this.element.fKey,
    }

    if(this.element.fValue){
      this.expansionPanelIcon['fValue'] = 'upArrowActive';

      if(this.element.layout !== undefined){
        this.element.layout = {...this.element.layout, rows: this.rows}
      }
    }
    else{
      this.expansionPanelIcon['fValue'] = 'downArrow';
      if(this.element.layout !== undefined){
        this.element.layout = {...this.element.layout, rows: 2}
      }
    }
  }

  openPanel(event: Event){
    event.stopPropagation();
    this.element.fValue = !this.element.fValue;
    if(this.element.fValue){
      this.expansionPanelIcon['fValue'] = 'upArrowActive';
      if(this.element.layout !== undefined){
        this.element.layout = {...this.element.layout, rows: this.rows}
        this.commonService.emitGridster({
          y: this.element.layout.y,
          action: 'push',
          rows: this.rows
        }) 
      }
    }
    else{
      this.expansionPanelIcon['fValue'] = 'downArrow';
      if(this.element.layout !== undefined){
        this.element.layout = {...this.element.layout, rows: 2}
        this.commonService.emitGridster({
          y: this.element.layout.y,
          action: 'pull',
          rows: this.rows
        }) 
      }
    }
  }

}
