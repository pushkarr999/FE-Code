import { Component } from '@angular/core';

@Component({
  selector: 'app-list-view-component',
  templateUrl: './list-view-component.component.html',
  styleUrls: ['./list-view-component.component.scss']
})
export class ListViewComponent {

  ngOnInit(){
    console.log("called list view component");
  }

}
