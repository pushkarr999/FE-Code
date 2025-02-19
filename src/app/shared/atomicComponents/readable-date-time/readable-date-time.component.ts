import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ToasterComponent } from '../toaster/toaster.component';
import { EnumInterface } from 'src/app/utilities/interfaces/common.interface';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-readable-date-time',
  templateUrl: './readable-date-time.component.html',
  styleUrls: ['./readable-date-time.component.scss'],
})
export class ReadableDateTimeComponent implements OnInit, OnChanges {
  @Input() item!: FieldInterface;
  @Input() visibility!: any;
  @Input() isMagicModeEnabled!: boolean;

  VISIBILITY_ENUM = VISIBILITY_ENUM;
  headerTooltipText: string | undefined;
  tooltipText: any = '';
  ngOnInit(): void {
    console.log('$readableDATETIME FORMAT ', structuredClone(this.item.fValue));
    this.item.fValue = this.formatUnixTimestamp(
      this.item.fValue,
      'DD-MMM-YY HH:mm:SS A',
    );
  }
  ngOnChanges(changes: SimpleChanges): void {
    // if (typeof this.item.fValue == 'number')
    // this.item.fValue = this.formatUnixTimestamp(
    //   this.item.fValue,
    //   'DD-MMM-YYYY HH :MM :SS'
    // );
  }
  constructor(private snackBar: MatSnackBar) {}
  formatUnixTimestamp(timestamp: number, format: string) {
    // Check if timestamp is in milliseconds or seconds
    if (timestamp.toString().length === 10) {
      timestamp *= 1000; // Convert seconds to milliseconds
    }

    const date = new Date(timestamp);

    // Get the browser's timezone offset in minutes
    // const timeZoneOffset = date.getTimezoneOffset(); // Offset in minutes from UTC

    // Adjust the timestamp by the timezone offset
    // date.setMinutes(date.getMinutes() - timeZoneOffset);

    const hours24 = date.getHours(); // 24-hour format
    const hours12 = hours24 % 12 || 12; // Convert to 12-hour format
    const ampm = hours24 >= 12 ? 'PM' : 'AM';

    const formatMap: any = {
      YYYY: date.getFullYear(),
      YY: date.getFullYear().toString().substr(-2),
      MM: String(date.getMonth() + 1).padStart(2, '0'),
      DD: String(date.getDate()).padStart(2, '0'),
      HH: String(hours24).padStart(2, '0'),
      hh: String(hours12).padStart(2, '0'),
      mm: String(date.getMinutes()).padStart(2, '0'),
      SS: String(date.getSeconds()).padStart(2, '0'),
      A: ampm,
      a: ampm.toLowerCase(),
      MMM: date.toLocaleString('en-US', { month: 'short' }).replace('.', ''),
      MMMM: date.toLocaleString('en-US', { month: 'long' }),
      DDD: date.toLocaleString('en-US', { weekday: 'short' }),
      DDDD: date.toLocaleString('en-US', { weekday: 'long' }),
    };

    // Check if the format contains "A" or "a"
    if (format.includes('A') || format.includes('a')) {
      // Replace hours with 12-hour format and add AM/PM
      formatMap['HH'] = String(hours12).padStart(2, '0');
    } else {
      formatMap['hh'] = String(hours24).padStart(2, '0');
    }

    return format.replace(
      /YYYY|YY|MMMM|MMM|DDDD|DDD|MM|DD|HH|mm|SS|a|A/g,
      (match) => formatMap[match],
    );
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
