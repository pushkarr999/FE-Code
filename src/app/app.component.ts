import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { IconRegistryService } from './../assets/icon-registry.service';
import { Component } from '@angular/core';
import { CommonService } from './core/commonServices/common.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'EazyIoT';
  magicToggleSubscription!: Subscription;
  magicModeEnabled: boolean = false;
  // subscription: Subscription;
  constructor(
    private iconRegistryService: IconRegistryService,
    private commonService: CommonService,
    private router: Router
  ) {
    // localStorage.setItem('breadcrumb', '');
    // this.subscription =router.events.subscribe((event)=>{
    //   if(event instanceof NavigationStart){
    //     const str = localStorage.getItem('lastElement');
    //     if(str != null){
    //     }
    //   }
    // })
    console.log('Testing Code of Console');
  }

  ngOnDestroy() {
    if (this.magicToggleSubscription)
      this.magicToggleSubscription.unsubscribe();
  }

  ngOnInit() {
    this.iconRegistryService.registerIconsFromSVG();

    if (this.router.url.includes('magic=true')) {
      this.magicModeEnabled = true;
    }
    this.magicToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.magicModeEnabled = element['isMagicEnabled'];
      });

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const currentUrl = event.urlAfterRedirects;
        this.commonService.currentUrl = currentUrl;
      }
    });
  }
}
