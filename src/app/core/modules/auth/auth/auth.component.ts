import { Component, OnInit } from '@angular/core';
import {
  NavigationEnd,
  NavigationStart,
  Router,
  RoutesRecognized,
} from '@angular/router';
import { filter, pairwise } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  constructor(
    private commonService: CommonService,
    private router: Router,
  ) {
    this.currentUrl = this.router.url;
    router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.previousUrl = this.currentUrl;
        this.currentUrl = event.url;

        console.log(
          'previous and current route...',
          this.previousUrl,
          this.currentUrl,
        );
      }
    });
  }

  enableBack: boolean = false;
  currentUrl: string;
  previousUrl!: string;

  ngOnInit(): void {
    this.commonService.setDbConfigDetails({
      btnColor: 'red',
    });

    // used to handle reload
    this.enableBack =
      this.router.url.includes('forgotPassword') ||
      this.router.url.includes('signInWithLink') ||
      this.router.url.includes('verify');

    // used to handle navigation
    this.router.events.subscribe((value) => {
      if (value instanceof NavigationEnd) {
        this.enableBack =
          this.router.url.includes('forgotPassword') ||
          this.router.url.includes('signInWithLink') ||
          this.router.url.includes('verify');
      }
    });
  }

  goBack() {
    if (
      this.router.url.includes('forgotPassword') == true ||
      this.router.url.includes('signInWithLink') == true
    ) {
      this.router.navigate(['/login']);
    } else if (this.router.url.includes('verify') == true) {
      this.router.navigate([this.previousUrl]);
    }
  }
}
