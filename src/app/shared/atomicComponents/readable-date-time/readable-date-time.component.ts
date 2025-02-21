import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import { formatUnixTimestamp, isNotPresent } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-readable-date-time',
  templateUrl: './readable-date-time.component.html',
  styleUrls: ['./readable-date-time.component.scss'],
})
export class ReadableDateTimeComponent implements OnInit, AfterViewInit, OnChanges {
  @Input() item!: FieldInterface;
  @Input() visibility!: any;
  @Input() isMagicModeEnabled!: boolean;
  @Input() format: string = 'DD-MM-YY HH:mm:SS a';
  @Input() tableInput!: any;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  headerTooltipText: string | undefined;
  tooltipText: any = '';

  truncated: boolean = false;
  beforeTruncated: any = '';
  @ViewChild('labelContents') labelContent!: ElementRef;
  ngOnChanges(changes: SimpleChanges){
    if(typeof this.item.fValue === 'number'){
      this.item.fValue = formatUnixTimestamp(
        this.tableInput || this.item.fValue,
        this.format,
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
  }
  ngOnInit(): void {
    console.log('$readableDATETIME FORMAT ', structuredClone(this.item));
    if (isNotPresent(this.format)) {
      this.format = 'DD-MM-YY HH:mm:SS a';
    }
    this.item.fValue = formatUnixTimestamp(
      this.tableInput || this.item.fValue,
      this.format,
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
    setTimeout(() => {
      if (
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.clientWidth ||
        this.labelContent?.nativeElement?.scrollWidth >
          this.labelContent?.nativeElement?.offsetWidth ||
        this.truncated
      ) {
        this.tooltipText = this.beforeTruncated;
        this.headerTooltipText = this.item.fValue
          ? this.item.fValue
          : this.item.name
            ? this.item.name
            : '';
      } else {
        this.tooltipText = undefined;
        this.headerTooltipText = undefined;
      }
    }, 1000);
  }

  constructor(private snackBar: MatSnackBar) {}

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
