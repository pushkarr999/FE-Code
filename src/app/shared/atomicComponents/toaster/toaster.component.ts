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
    console.log('dDATA ', this.data);
    if (this.data?.textElipsis) {
      if (this.data.title.length > 30) {
        this.data.title = this.data.title.slice(0, 30) + '...';
      }
      if (this.data.message) {
        if (this.data.message.length > 160) {
          this.data.message = this.data.message.slice(0, 160) + '...';
        }
      }
    }
  }
  closeToaster() {
    if (this.snackBarRef) {
      this.snackBarRef.dismiss();
    }
  }

  //! GIVE PROPER ICONS
  getCloseIcon() {
    let icon = 'modalcross';
    if (this.data.source == 'valOptions') {
      icon = 'modalcross';
    }
    return icon;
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
