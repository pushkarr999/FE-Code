import { Component, Input, OnInit } from '@angular/core';
import { BreadcrumbService } from './breadcrumb.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { distinctUntilChanged, every, filter, map } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';


export interface BreadCrumb {
  label?: string;
  url?: string;
};


@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})


export class BreadcrumbComponent implements OnInit{

  constructor(private commonService: CommonService, private router: Router){
    console.log("breadcrumb constructor");
    
  }

  @Input() breadcrumbs!: [BreadCrumb];
  
  currentUrl = this.router.url;

  ngOnInit(): void {
    
    this.commonService.getRefreshListener().subscribe((str: string)=>{
      console.log("entered breadcrumb on init", this.breadcrumbs, ">>>", this.router.url);

    })
  }

  onClick(item: BreadCrumb){
    if(this.currentUrl != item.url){
      this.breadcrumbs.push(item);
      localStorage.setItem('breadcrumbs', JSON.stringify(this.breadcrumbs));
    }
  }

}