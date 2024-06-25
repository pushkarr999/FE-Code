import { Component, OnInit } from '@angular/core';
import { NavigationEnd, NavigationStart, Router } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  constructor(private commonService: CommonService, private router: Router) {}

  enableBack: boolean = false;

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
      this.router.url.includes('signInWithLink') == true ||
      this.router.url.includes('verify') == true
    ) {
      this.router.navigate(['/login']);
    }
  }
}
