import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';
import BreadcrumbInterface from 'src/app/utilities/interfaces/breadcrumb.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';




@Component({
  selector: 'app-list-view-component',
  templateUrl: './list-view-component.component.html',
  styleUrls: ['./list-view-component.component.scss']
})
export class ListViewComponent {
  
  constructor(
    private commonService : CommonService,
    private router : Router
  ){
    
  }

  

  ngOnInit(){
    console.log("LIST VIEW COMPONENT INIT");
  }

}
