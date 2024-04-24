import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CompactType, DisplayGrid, GridType, GridsterConfig } from 'angular-gridster2';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss']
})
export class MainComponent {
  

  constructor(private commonService : CommonService,
    private router: Router){}

  ngOnInit(){

    //this listens to cta emitted from uiBuilder
    this.commonService.getCtaListener().subscribe((element: FieldInterface) => {
      console.log("Got to main",element)
      if(element.cta && element?.cta['click']?.type === 1){
        const url:any = element?.cta['click']?.detail?.view + '/' + element?.cta['click']?.detail?.url;
        this.router.navigateByUrl(url);
      }
    })

  }
}
