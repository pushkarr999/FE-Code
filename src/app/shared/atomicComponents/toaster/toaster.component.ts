import { Component, Inject, Input, OnInit } from '@angular/core';
import {
  MatSnackBarRef,
  MAT_SNACK_BAR_DATA,
  MatSnackBar,
} from '@angular/material/snack-bar';
@Component({
  selector: 'app-toaster',
  templateUrl: './toaster.component.html',
  styleUrls: ['./toaster.component.scss'],
})
export class ToasterComponent implements OnInit {
  constructor(
    @Inject(MAT_SNACK_BAR_DATA) public data: any,
    private snackBarRef: MatSnackBar
  ) {}
  ngOnInit(): void {
    if (this.data.title.length > 60) {
      console.log(
        'this.data.title.slice(0, 60); ',
        this.data.title.slice(0, 60)
      );
      this.data.title = this.data.title.slice(0, 60) + '...';
    }
    if (this.data.message) {
      if (this.data.message.length > 160) {
        console.log(
          'this.data.message.slice(0, 160); ',
          this.data.message.slice(0, 160)
        );
        this.data.message = this.data.message.slice(0, 160) + '...';
      }
    }
  }
  closeToaster() {
    if (this.snackBarRef) {
      this.snackBarRef.dismiss();
    }
  }
  getIcon() {
    let icon = 'tick';
    if (this.data.isError) {
      icon = 'error';
    } else if (this.data.isInfo) {
      icon = 'info';
    } else if (this.data.isWarn) {
      icon = 'warn';
    }
    return icon;
  }
}
