import { Component, OnInit } from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-auth',
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss'],
})
export class AuthComponent implements OnInit {
  constructor(private commonService: CommonService) {}
  ngOnInit(): void {
    this.commonService.setDbConfigDetails({
      btnColor: 'red',
    });
  }
}
