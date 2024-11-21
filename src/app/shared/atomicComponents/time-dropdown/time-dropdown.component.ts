import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-time-dropdown',
  templateUrl: './time-dropdown.component.html',
  styleUrls: ['./time-dropdown.component.scss']
})
export class TimeDropdownComponent {
@Input() element:any
}
