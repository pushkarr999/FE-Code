import { Router } from '@angular/router';
import { IconRegistryService } from './../assets/icon-registry.service';
import { Component } from '@angular/core';
import { CommonService } from './core/commonServices/common.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'EazyIoT';
  constructor(private iconRegistryService: IconRegistryService, private commonService: CommonService, private router: Router) {

    // localStorage.setItem('breadcrumbs', '');
    
  }
  ngOnInit() {
    this.iconRegistryService.registerIconsFromSVG();
    
    console.log("inside app component", this.router);

    this.commonService.setRefreshListener();
  }
}
