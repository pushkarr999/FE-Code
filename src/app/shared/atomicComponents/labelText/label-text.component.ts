import { Component, Input, OnInit } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ClipboardModule } from '@angular/cdk/clipboard';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToasterComponent } from '../toaster/toaster.component';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-label-text',
  templateUrl: './label-text.component.html',
  styleUrls: ['./label-text.component.scss'],
})
export class LabelTextComponent implements OnInit {
  constructor(private snackBar: MatSnackBar) {}
  @Input() item!: FieldInterface;
  @Input() element!: FieldInterface;
  @Input() visibility!: any;
  @Input() isMagicModeEnabled!: boolean;
  @Input() showToolTip: boolean = false;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  ngOnInit(): void {
    console.log('element in label text component', this.item);

    if (
      this.item.label &&
      this.item.label.length > 25 &&
      !this.item.skipValidation &&
      this.item.elementType == 7
    ) {
      this.item.label = this.item.label.substring(0, 157) + '...';
    } else if (
      this.item.label &&
      this.item.label.length > 25 &&
      !this.item.skipValidation
    ) {
      this.item.label = this.item.label.substring(0, 22) + '...';
    }
  }

  copyClicked(label: any) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      data: {
        isSuccess: true,
        title: label + ' copied to clipboard!!',
      },
    });
  }
}
