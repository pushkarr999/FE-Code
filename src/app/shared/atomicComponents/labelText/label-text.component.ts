import { Component, Input, OnInit, ViewChild, ElementRef } from '@angular/core';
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

  @ViewChild('labelContents') labelContent!: ElementRef;
  tooltipText: any = '';
  truncated: boolean = false;
  beforeTruncated: any = '';

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  ngOnInit(): void {
    console.log(
      'element in label text component',
      this.item,
      this.labelContent,
    );
    this.beforeTruncated = structuredClone(this.item.name);
    if (
      this.item.name &&
      this.item.name.length > 25 &&
      !this.item.skipValidation &&
      this.item.elementType == 7
    ) {
      this.item.name = this.item.name.substring(0, 157) + '...';
      this.truncated = true;
    } else if (
      this.item.name &&
      this.item.name.length > 25 &&
      !this.item.skipValidation
    ) {
      this.item.name = this.item.name.substring(0, 22) + '...';
      this.truncated = true;
    }
  }

  ngAfterViewInit() {
    console.log('afetview', this.tooltipText, this.labelContent, this.element);

    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth ||
        this.truncated
      ) {
        this.tooltipText = this.beforeTruncated;
        console.log('afetview2', this.tooltipText);
      } else {
        this.tooltipText = undefined;
      }
    }, 100);
  }

  copyClicked(label: any) {
    this.snackBar.openFromComponent(ToasterComponent, {
      duration: 5000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      data: {
        isSuccess: true,
        title: name + ' copied to clipboard!!',
      },
    });
  }
}
