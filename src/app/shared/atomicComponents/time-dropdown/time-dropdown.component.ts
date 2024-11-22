import { Component, Input } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { MatMenuTrigger } from '@angular/material/menu';

@Component({
  selector: 'app-time-dropdown',
  templateUrl: './time-dropdown.component.html',
  styleUrls: ['./time-dropdown.component.scss']
})
export class TimeDropdownComponent {
  constructor(public dialogRef: MatDialogRef<TimeDropdownComponent>,){}
@Input() element!:any;
@Input() menuTrigger!: MatMenuTrigger; 
duration: number | null = null; 
unitOfTime: string | null = null; 

// Handles changes to the duration input
onDurationChange(value: number): void {
  console.log('Duration changed:', value);
  this.duration = value;
}

// Handles changes to the unit of time selection
onUnitOfTimeChange(event: any): void {
  console.log('Unit of time changed:', event.value);
  this.unitOfTime = event.value;
}

// Clear the inputs
clearSelections(): void {
  this.duration = null;
  this.unitOfTime = null;
  console.log('Selections cleared');
}


applySelections(): void {
  //C_1_D_X: C: Current, 1 is the Duration, D is the unit of time, X is the inclusion type
const state = 'C'; 
  const duration = this.duration ? this.duration : 1; 

  let unit = '';
  switch (this.unitOfTime) {
    case 'minutes':
      unit = 'H'; 
      break;
    case 'hours':
      unit = 'H';
      break;
    case 'days':
      unit = 'D';
      break;
    case 'weeks':
      unit = 'W';
      break;
    case 'months':
      unit = 'M';
      break;
    case 'years':
      unit = 'Y';
      break;
    default:
      unit = 'H'; 
  }

  const inclusionType = 'X'; 

 
  const formattedOutput = `${state}_${duration}_${unit}_${inclusionType}`;

  console.log('Formatted Output:', formattedOutput);
  if (this.menuTrigger) {
    this.menuTrigger.closeMenu();
  }
  
}

}
