import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { IconRegistryService } from './../assets/icon-registry.service';
import { Component } from '@angular/core';
import { CommonService } from './core/commonServices/common.service';
import { Subscribable, Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'EazyIoT';
  // subscription: Subscription;
  constructor(
    private iconRegistryService: IconRegistryService,
    private commonService: CommonService,
    private router: Router
  ) {
    // localStorage.setItem('breadcrumb', '');
    // this.subscription =router.events.subscribe((event)=>{
    //   if(event instanceof NavigationStart){
    //     console.log("refreshed..", event.url, localStorage.getItem('lastElement'));
    //     const str = localStorage.getItem('lastElement');
    //     if(str != null){
    //       console.log("refreshed..", JSON.parse(str));
          
    //     }
    //   }
    // })
    
  }
  ngOnInit() {
    this.iconRegistryService.registerIconsFromSVG();

    console.log('inside app component', this.router);

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const currentUrl = event.urlAfterRedirects;
        this.commonService.currentUrl = currentUrl;
        // console.log('Current URL:', currentUrl);
      }
    });
  }
}


