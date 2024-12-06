import {
  Component,
  EventEmitter,
  Output,
  Renderer2,
  OnInit,
  OnDestroy,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';

@Component({
  selector: 'app-focused-search',
  templateUrl: './focused-search.component.html',
  styleUrls: ['./focused-search.component.scss'],
})
export class FocusedSearchComponent implements OnInit, OnDestroy {
  fValue: string = ''; // User input
  chips: {
    id: string;
    name: string;
    editableValue: string;
    isEditing: boolean;
  }[] = []; // Array to store chip data
  @Output() textTyped = new EventEmitter<string>(); // Emit input value
  getChipDataSubscription!: Subscription; // Subscription for receiving chip data
  separatorKeysCodes: number[] = [13, 188]; // Enter, Comma for adding chips
  addOnBlur = true;
  constructor(
    private renderer: Renderer2,
    private commonService: CommonService,
  ) {}

  ngOnInit() {
    // Subscribe to the service to receive data for chips
    this.getChipDataSubscription = this.commonService
      .getDataForChip()
      .subscribe((data: any) => {
        console.log('Receiving data from service:', data);
        // Add data as chips
        this.addChip(data);
      });
  }

  ngOnDestroy() {
    // Unsubscribe to avoid memory leaks
    if (this.getChipDataSubscription) {
      this.getChipDataSubscription.unsubscribe();
    }
  }

  // Handle input event to emit the user input value
  onInput(event: Event): void {
    const input = (event.target as HTMLTextAreaElement).value.trim(); // Get trimmed value
    this.textTyped.emit(input); // Emit the input value
  }

  // Stop event propagation to prevent textarea interactions
  stopPropogation(event: any) {
    event.stopPropagation();
  }

  // Add new chip to the list
  addChip(data: any) {
    console.log('adding chip', data, this.fValue);
    if (data) {
      this.chips.push({
        id: data._id, // Chip ID from data
        name: data.name, // Chip name from data
        editableValue: this.fValue, // Initially set the editable value as the name
        isEditing: false, // Start in "view" mode
      });
      this.fValue = ''; // Clear the input field after adding the chip
    }
  }

  // Remove chip from the list
  removeChip(index: number) {
    this.chips.splice(index, 1);
  }

  // Toggle between editing and viewing a chip
  // toggleEdit(index: number,event:Event) {
  //   const chip = this.chips[index];
  //   chip.isEditing = !chip.isEditing; // Toggle editing state
  //   if (!chip.isEditing) {
  //     chip.name = chip.editableValue; // Update the name with the new value after editing
  //   }
  //   this.stopPropogation(event)
  // }
}
