import { Component, Input, OnInit } from '@angular/core';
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
    {
      description: 'Every last day of the month at 5 PM',
      expression: '0 17 28-31 * *',
      notes: "Needs extra check to confirm it's the month's last day.",
    },
  ];

  inputChange(event: any) {
    this.humanInput = event.value;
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
    if (match) return (this.element.fValue = `${match[1]} * * * *`);

    match = input.match(/^every (\d+)(st|nd|rd|th)? (minute|min)s?$/);
    if (match) return (this.element.fValue = `*/${match[1]} * * * *`);

    match = input.match(/^every (\d+)(st|nd|rd|th)? (hour|hr|hrs)$/);
    if (match) return (this.element.fValue = `0 */${match[1]} * * *`);

    match = input.match(/^every hour$/);
    if (match) return (this.element.fValue = '0 * * * *');

    match = input.match(/^every minute$/);
    if (match) return (this.element.fValue = '*/1 * * * *');

    match = input.match(/^every day$/);
    if (match) return (this.element.fValue = '0 0 * * *');

    match = input.match(/^every month$/);
    if (match) return (this.element.fValue = '0 0 1 * *');

    match = input.match(/^every day at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      return (this.element.fValue = `${minute} ${hour} * * *`);
    }

    match = input.match(
      /^every day between (\d{1,2}) ?(am|pm)? to (\d{1,2}) ?(am|pm)?$/
    );
    if (match) {
      const start = to24Hour(+match[1], match[2]);
      const end = to24Hour(+match[3], match[4]);
      return (this.element.fValue = `0 ${start}-${end} * * *`);
    }

    match = input.match(
      /^every hour between (\d{1,2})(am|pm)? to (\d{1,2})(am|pm)?$/
    );
    if (match) {
      const start = to24Hour(+match[1], match[2]);
      const end = to24Hour(+match[3], match[4]);
      return (this.element.fValue = `0 ${start}-${end} * * *`);
    }

    match = input.match(/^every weekday$/);
    if (match) return (this.element.fValue = '0 0 * * 1-5');

    match = input.match(/^every weekday at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      return (this.element.fValue = `${minute} ${hour} * * 1-5`);
    }

    match = input.match(/^every weekend at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/);
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      return (this.element.fValue = `${minute} ${hour} * * 6,0`);
    }

    match = input.match(
      /^every (mon|tue|wed|thu|fri|sat|sun)(,\s*(mon|tue|wed|thu|fri|sat|sun))* at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/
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
      return (this.element.fValue = `${minute} ${hour} * * ${days}`);
    }

    match = input.match(
      /^every (\w+)(?:day)? at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/
    );
    if (match) {
      const dow = dayMap[match[1]] ?? shortDayMap[match[1]];
      if (dow !== undefined) {
        dayOfWeek = dow;
        hour = to24Hour(+match[2], match[5]).toString();
        minute = match[4] || '0';
        return (this.element.fValue = `${minute} ${hour} * * ${dayOfWeek}`);
      }
    }

    match = input.match(
      /^every (\d{1,2})(st|nd|rd|th)? of (month)( at (\d{1,2})(:(\d{2}))? ?(am|pm)?)?$/
    );
    if (match) {
      dayOfMonth = match[1];
      if (match[5]) {
        hour = to24Hour(+match[5], match[8]).toString();
        minute = match[7] || '0';
      }
      return (this.element.fValue = `${minute} ${hour} ${dayOfMonth} * *`);
    }

    match = input.match(
      /^every last day of the month at (\d{1,2})(:(\d{2}))? ?(am|pm)?$/
    );
    if (match) {
      hour = to24Hour(+match[1], match[4]).toString();
      minute = match[3] || '0';
      return (this.element.fValue = `${minute} ${hour} 28-31 * *`);
    }
    match = input.match(
      /^every (\d{1,2})(st|nd|rd|th) of the month at (\d{1,2})(:(\d{2}))?\s*(am|pm)?$/
    );
    if (match) {
      console.log(
        '/^every (d{1,2})(st|nd|rd|th) of the month at (d{1,2})(:(d{2}))?s*(am|pm)?$/ ',
        match
      );
      hour = to24Hour(+match[3], match[6]).toString();
      minute = match[5] || '0';
      let date = match[1] || '*';
      return (this.element.fValue = `${minute} ${hour} ${date} * *`);
    }

    this.element.fValue = `Unrecognized format`;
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
    const [min, hr, dom, mon, dow] = this.element.fValue.trim().split(' ');

    const dayNames = [
      'Sunday',
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ];
    const monthNames = [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ];

    const parseTime = (h: string, m: string) => {
      let hour = parseInt(h);
      const minute = m.padStart(2, '0');
      const suffix = hour >= 12 ? 'PM' : 'AM';
      hour = hour % 12 || 12;
      return `${hour}:${minute} ${suffix}`;
    };

    const time = parseTime(hr, min);

    if (this.element.fValue === '* * * * *') return 'Every minute';
    if (min.startsWith('*/')) return `Every ${min.slice(2)} minute(s)`;
    if (hr.startsWith('*/')) return `Every ${hr.slice(2)} hour(s) at minute 0`;

    // Daily
    if (
      hr !== '*' &&
      min !== '*' &&
      dom === '*' &&
      mon === '*' &&
      dow === '*'
    ) {
      return `Every day at ${time}`;
    }

    // Specific day(s) of week
    if (dow !== '*' && dom === '*' && mon === '*') {
      const days = dow
        .split(',')
        .map((d: any) => dayNames[parseInt(d)])
        .join(', ');
      return `Every ${days} at ${time}`;
    }

    // Specific date of the month
    if (dom !== '*' && mon === '*' && dow === '*') {
      return `Every month on the ${dom}${this.getOrdinal(dom)} at ${time}`;
    }

    // Specific month(s)
    if (mon !== '*' && dom !== '*') {
      const months = mon
        .split(',')
        .map((m: any) => monthNames[parseInt(m) - 1])
        .join(', ');
      return `On the ${dom}${this.getOrdinal(dom)} of ${months} at ${time}`;
    }

    // Every X days
    if (dom.startsWith('*/')) return `Every ${dom.slice(2)} day(s) at ${time}`;
    if (mon.startsWith('*/'))
      return `Every ${mon.slice(2)} month(s) on the 1st at ${time}`;

    return `${this.element.fValue}`;
  }

  getOrdinal(n: string | number): string {
    const num = typeof n === 'string' ? parseInt(n) : n;
    if ([11, 12, 13].includes(num % 100)) return 'th';
    const lastDigit = num % 10;
    return ['th', 'st', 'nd', 'rd'][lastDigit] || 'th';
  }
}
