import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { PopupComponent } from '../popup/popup.component';

@Component({
  selector: 'app-cron-input',
  templateUrl: './cron-input.component.html',
  styleUrls: ['./cron-input.component.scss'],
})
export class CronInputComponent implements OnInit {
  @Input() element!: FieldInterface;
  @Output() valueChange = new EventEmitter<string>();
  humanInput!: string;

  cronList = [
    {
      description: 'Every 15 minutes',
      expression: '*/15 * * * *',
      notes: 'Runs every 15 minutes, like 12:00, 12:15, 12:30, etc.',
    },
    {
      description: 'Every 15th minute of the hour',
      expression: '15 * * * *',
      notes: 'Runs once every hour at 15 minutes past (e.g., 1:15, 2:15).',
    },
    {
      description: 'Every hour',
      expression: '0 * * * *',
      notes: 'Runs at the start of every hour (e.g., 1:00, 2:00).',
    },
    {
      description: 'Every day between 3 AM to 7 PM',
      expression: '0 3-19 * * *',
      notes: 'Runs hourly from 3 in the morning to 7 in the evening.',
    },
    {
      description: 'Every day at 12:00 AM',
      expression: '0 0 * * *',
      notes: 'Runs once a day at midnight.',
    },
    {
      description: 'Every day',
      expression: '0 0 * * *',
      notes: 'Same as above — runs daily at midnight.',
    },
    {
      description: 'Every weekday',
      expression: '0 0 * * 1-5',
      notes: 'Runs at midnight only on weekdays (Monday to Friday).',
    },
    {
      description: 'Every weekday at 5 PM',
      expression: '0 17 * * 1-5',
      notes: 'Runs at 5 PM from Monday to Friday.',
    },
    {
      description: 'Every Tuesday at 9 PM',
      expression: '0 21 * * 2',
      notes: 'Runs only on Tuesdays at 9 PM.',
    },
    {
      description: 'Every weekend at 7:30 PM',
      expression: '30 19 * * 6,0',
      notes: 'Runs at 7:30 PM on Saturday and Sunday.',
    },
    {
      description: 'Every 1st of the month at 5 PM',
      expression: '0 17 1 * *',
      notes: 'Runs at 5 PM on the 1st day of every month.',
    },
    {
      description: 'Every 7th of the month at 6:30 PM',
      expression: '30 18 7 * *',
      notes: 'Runs at 6:30 PM on the 7th day of every month.',
    },
    {
      description: 'Every month',
      expression: '0 0 1 * *',
      notes: 'Runs once a month at midnight on the 1st.',
    },
    // {
    //   description: 'Every last day of the month at 5 PM',
    //   expression: '0 17 28-31 * *',
    //   notes: "Needs extra check to confirm it's the month's last day.",
    // },
  ];
  isError: boolean = false;

  inputChange(event: any) {
    this.humanInput = event.value;
    this.valueChange.emit(event.value);
    this.convertToCron();
  }
  ngOnInit(): void {
    this.humanInput = this.parseCronToHuman();
  }
  convertToCron() {
    const input = this.humanInput.toLowerCase().trim().replace(/\s+/g, ' ');

    const dayMap: Record<string, string> = {
      sunday: '0',
      monday: '1',
      tuesday: '2',
      wednesday: '3',
      thursday: '4',
      friday: '5',
      saturday: '6',
    };

    const shortDayMap: Record<string, number> = {
      sun: 0,
      mon: 1,
      tue: 2,
      wed: 3,
      thu: 4,
      fri: 5,
      sat: 6,
    };

    const to24Hour = (hour: number, ampm?: string): number => {
      if (!ampm) return hour;
      if (ampm === 'pm' && hour < 12) return hour + 12;
      if (ampm === 'am' && hour === 12) return 0;
      return hour;
    };

    let minute = '0',
      hour = '0',
      dayOfMonth = '*',
      month = '*',
      dayOfWeek = '*';

    let match: RegExpMatchArray | null;

    match = input.match(/^every (\d+)(st|nd|rd|th)? minute of (the )?hour$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = `${match[1]} * * * *`);
    }
    match = input.match(/^every (\d+)(st|nd|rd|th)? (minute|min)s?$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = `*/${match[1]} * * * *`);
    }

    match = input.match(/^every (\d+)(st|nd|rd|th)? (hour|hr|hrs)$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = `0 */${match[1]} * * *`);
    }

    match = input.match(/^every hour$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = '0 * * * *');
    }

    match = input.match(/^every minute$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = '*/1 * * * *');
    }

    match = input.match(/^every day$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = '0 0 * * *');
    }

    match = input.match(/^every month$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = '0 0 1 * *');
    }

    match = input.match(/^every day at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      this.isError = false;
      return (this.element.fValue = `${parseInt(minute)} ${hour} * * *`);
    }

    match = input.match(
      /^every day between (\d{1,2}) ?(am|pm)? to (\d{1,2}) ?(am|pm)?$/,
    );
    if (match) {
      const start = to24Hour(+match[1], match[2]);
      const end = to24Hour(+match[3], match[4]);
      this.isError = false;
      return (this.element.fValue = `0 ${start}-${end} * * *`);
    }

    match = input.match(
      /^every weekday between (\d{1,2}) ?(am|pm)? to (\d{1,2}) ?(am|pm)?$/,
    );
    if (match) {
      const start = to24Hour(+match[1], match[2]);
      const end = to24Hour(+match[3], match[4]);
      this.isError = false;
      return (this.element.fValue = `0 ${start}-${end} * * 1-5`);
    }
    match = input.match(
      /^every weekend between (\d{1,2}) ?(am|pm)? to (\d{1,2}) ?(am|pm)?$/,
    );
    console.log('timeMatch ', match, input);
    if (match) {
      const start = to24Hour(+match[1], match[2]);
      const end = to24Hour(+match[3], match[4]);
      this.isError = false;
      return (this.element.fValue = `0 ${start}-${end} * * 6,0`);
    }

    match = input.match(
      /^every hour between (\d{1,2})(am|pm)? to (\d{1,2})(am|pm)?$/,
    );
    if (match) {
      const start = to24Hour(+match[1], match[2]);
      const end = to24Hour(+match[3], match[4]);
      this.isError = false;
      return (this.element.fValue = `0 ${start}-${end} * * *`);
    }

    match = input.match(/^every weekday$/);
    if (match) {
      this.isError = false;
      return (this.element.fValue = '0 0 * * 1-5');
    }

    match = input.match(/^every weekday at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      this.isError = false;
      return (this.element.fValue = `${minute} ${hour} * * 1-5`);
    }

    match = input.match(/^every weekend at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      this.isError = false;
      return (this.element.fValue = `${minute} ${hour} * * 6,0`);
    }

    match = input.match(
      /^every (mon|tue|wed|thu|fri|sat|sun)(,\s*(mon|tue|wed|thu|fri|sat|sun))* at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/,
    );
    if (match) {
      const days =
        input
          .match(/(mon|tue|wed|thu|fri|sat|sun)/g)
          ?.map((d) => shortDayMap[d])
          .join(',') ?? '*';
      const timeMatch = input.match(/(\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
      if (timeMatch) {
        hour = to24Hour(+timeMatch[1], timeMatch[4]).toString();
        minute = timeMatch[3] || '0';
      }
      this.isError = false;
      return (this.element.fValue = `${minute} ${hour} * * ${days}`);
    }

    match = input.match(
      /^every (\w+)(?:day)? at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/,
    );
    if (match) {
      const dow = dayMap[match[1]] ?? shortDayMap[match[1]];
      if (dow !== undefined) {
        dayOfWeek = dow;
        hour = to24Hour(+match[2], match[5]).toString();
        minute = match[4] || '0';
        this.isError = false;
        return (this.element.fValue = `${minute} ${hour} * * ${dayOfWeek}`);
      }
    }

    match = input.match(
      /^every (\d{1,2})(st|nd|rd|th)? of (month)( at (\d{1,2})(:(\d{2}))? ?(am|pm)?)?$/,
    );
    if (match) {
      dayOfMonth = match[1];
      if (match[5]) {
        hour = to24Hour(+match[5], match[8]).toString();
        minute = match[7] || '0';
      }
      this.isError = false;
      return (this.element.fValue = `${minute} ${hour} ${dayOfMonth} * *`);
    }

    match = input.match(
      /^every last day of the month at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/,
    );
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      this.isError = false;
      return (this.element.fValue = `${minute} ${hour} 28-31 * *`);
    }
    match = input.match(
      /^every (\d{1,2})(st|nd|rd|th) of the month at (\d{1,2})(:(\d{2}))?\s*(am|pm)?$/,
    );
    if (match) {
      console.log(
        '/^every (d{1,2})(st|nd|rd|th) of the month at (d{1,2})(:(d{2}))?s*(am|pm)?$/ ',
        match,
      );
      hour = to24Hour(+match[3], match[6]).toString();
      minute = match[5] || '0';
      let date = match[1] || '*';
      this.isError = false;
      return (this.element.fValue = `${minute} ${hour} ${date} * *`);
    }

    this.element.fValue = `Unrecognized format`;
    this.isError = true;
    return;
  }

  addLegend(item: any) {
    this.humanInput = item + ' ';
    this.convertToCron();
  }

  getTooltip(keyword: string): string {
    const tooltips: { [key: string]: string } = {
      every: 'Used to specify intervals (e.g., every 5 minutes)',
      at: 'Used to specify exact times (e.g., at 2:00 PM)',
      weekday: 'Refers to Monday–Friday',
      hr: 'Short for hour',
      min: 'Short for minute',
      'mon-fri': 'day range for weekdays',
      sunday: 'Day of the week',
      'every other day': 'Runs every 2 days',
      '1st of the month': 'Triggers on day 1 of each month',
    };
    return tooltips[keyword.toLowerCase()] || 'Keyword for cron parsing';
  }
  parseCronToHuman(): string {
    const [min, hour, dom, month, dow] = this.element.fValue.trim().split(' ');

    // Helper functions
    const isEvery = (val: string, total: number) =>
      val === '*' || val === `*/1`;
    const to12Hr = (h: number) => {
      const period = h >= 12 ? 'PM' : 'AM';
      const hr = h % 12 || 12;
      return `${hr} ${period}`;
    };
    const formatTime = (h: string, m: string) => {
      if (h.includes('-')) {
        const timeMatch: any = h.trim().match(/^(\d+)\s*(-)\s*(\d+)$/);
        console.log('timeMatch ', timeMatch, '-', h, '-');
        const hourtStart = parseInt(timeMatch[1], 10);
        const ampmStart = hourtStart >= 12 ? 'PM' : 'AM';
        const hour12Start = hourtStart % 12 || 12;

        const hourtEnd = parseInt(timeMatch[3], 10);
        const ampmEnd = hourtEnd >= 12 ? 'PM' : 'AM';
        const hour12End = hourtEnd % 12 || 12;
        return `between ${hour12Start} ${ampmStart} to ${hour12End} ${ampmEnd}`;
      }
      const hour = parseInt(h, 10);
      const minute = parseInt(m, 10);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const hour12 = hour % 12 || 12;
      return `at ${hour12}:${minute.toString().padStart(2, '0')} ${ampm}`;
    };

    if (
      /^\*\/\d+$/.test(min) &&
      hour === '*' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every ${min.replace('*/', '')} minutes`;
    }

    if (
      /^\d+$/.test(min) &&
      hour === '*' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every ${min}th minute of the hour`;
    }

    if (
      min === '0' &&
      /^\*\/\d+$/.test(hour) &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every ${hour.replace('*/', '')} hours`;
    }

    if (
      min === '0' &&
      hour === '*' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every hour`;
    }

    if (
      min === '0' &&
      hour.match(/^\d+-\d+$/) &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      const [from, to] = hour.split('-').map(Number);
      return `Every day between ${to12Hr(from)} to ${to12Hr(to)}`;
    }

    if (
      min === '0' &&
      hour === '0' &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every day at 12:00 AM`;
    }

    if (
      min === '0' &&
      hour === '0' &&
      dom === '*' &&
      month === '*' &&
      dow === '1-5'
    ) {
      return `Every weekday`;
    }

    if (dow === '1-5') {
      return `Every weekday ${formatTime(hour, min)}`;
    }
    if (dow === '6,0') {
      return `Every weekend ${formatTime(hour, min)}`;
    }

    if (/^[0-6]$/.test(dow) && dom === '*' && month === '*') {
      const days = [
        'Sunday',
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
      ];
      return `Every ${days[parseInt(dow)]} ${formatTime(hour, min)}`;
    }

    if (dow === '6,0') {
      return `Every weekend ${formatTime(hour, min)}`;
    }

    if (dom === '1' && month === '*' && dow === '*') {
      return `Every 1st of the month ${formatTime(hour, min)}`;
    }

    if (dom === '7' && month === '*' && dow === '*') {
      return `Every 7th of the month ${formatTime(hour, min)}`;
    }

    if (dom === '1' && hour === '0' && min === '0') {
      return `Every month`;
    }

    if (dom === '28-31' && month === '*' && dow === '*') {
      return `Every last day of the month ${formatTime(hour, min)}`;
    }

    if (
      !isNaN(parseInt(min, 10)) &&
      !isNaN(parseInt(hour, 10)) &&
      dom === '*' &&
      month === '*' &&
      dow === '*'
    ) {
      return `Every day at ${formatTime(hour, min)}`;
    }

    return `Unrecognized cron expression`;
  }

  getOrdinal(n: string | number): string {
    const num = typeof n === 'string' ? parseInt(n) : n;
    if ([11, 12, 13].includes(num % 100)) return 'th';
    const lastDigit = num % 10;
    return ['th', 'st', 'nd', 'rd'][lastDigit] || 'th';
  }
}
