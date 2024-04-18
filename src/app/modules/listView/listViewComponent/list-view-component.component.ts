import { Component } from '@angular/core';





export interface BreadCrumb {
  label?: string;
  url?: string;
};



@Component({
  selector: 'app-list-view-component',
  templateUrl: './list-view-component.component.html',
  styleUrls: ['./list-view-component.component.scss']
})
export class ListViewComponent {
  
  breadcrumbs!: [BreadCrumb];

  ngOnInit(){
    console.log("called list view component");

    const str = localStorage.getItem('breadcrumbs');

    console.log(">>>>>", str);
    
    
    if(str != null){
      this.breadcrumbs = JSON.parse(str)
    }
  }

}
