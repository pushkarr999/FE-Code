import {
  Component,
  EventEmitter,
  Output,
  Renderer2,
  OnInit,
  OnChanges,
  OnDestroy,
  ElementRef,
  ViewChild,
  AfterViewInit,
  Input,
  SimpleChanges,
} from '@angular/core';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { isNotPresent } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-focused-search',
  templateUrl: './focused-search.component.html',
  styleUrls: ['./focused-search.component.scss'],
})
export class FocusedSearchComponent
  implements OnInit, AfterViewInit, OnDestroy, OnChanges
{
  fValue: string = ''; // User input
  @Input() firstElement!: object;
  index: number = 0;
  chips: {
    id: string;
    name: string;
    editableValue: any;
    isEditing: boolean;
    type: string;
    key: any;
  }[] = []; // Array to store chip data
  @Output() textTyped = new EventEmitter<string>();
  @Output() enterPressedEmit = new EventEmitter<any[]>();
  @Input() isMenuOpen: boolean = false;
  getChipDataSubscription!: Subscription;
  separatorKeysCodes: number[] = [13, 188];
  addOnBlur = true;
  @ViewChild('inputElement', { static: false }) inputElement!: ElementRef;
  tempChips!: any[];
  constructor(
    private renderer: Renderer2,
    private commonService: CommonService,
  ) {}

  ngOnInit() {
    console.log('isMenuOpen', this.isMenuOpen);
    this.getChipDataSubscription = this.commonService
      .getDataForChip()
      .subscribe((data: any) => {
        console.log('Receiving data from service:', data);
        if (!isNotPresent(data.data.key)) {
          console.log('Adding chip', data.data);

          this.addChip(data.data);
        } else if (
          isNotPresent(data.data.key) &&
          !isNotPresent(data.pointer.key)
        ) {
          console.log(
            'Adding chip - changing option',
            data.pointer,
            this.chips,
            this.index,
          );
          this.changeNameInChip(data.pointer, this.index);
        }
      });
    this.tempChips = this.commonService.getChipsForFilter();
    if (this.tempChips && this.tempChips.length > 0) {
      this.chips = this.tempChips;
    }
  }
  ngAfterViewInit() {
    console.log('$afterViewInit ');
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
    }
  }
  changedNgModel(event: any) {
    console.log('detecting change in model', event);
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['isMenuOpen']) {
      console.log(
        'Firstelememt in focused search',
        this.firstElement,
        this.inputElement,
        this.isMenuOpen,
      );
      this.textTyped.emit('');
      if (this.inputElement) {
        setTimeout(() => {
          this.inputElement.nativeElement.focus();
        }, 0);
      }
    }
  }
  ngOnDestroy() {
    console.log('On destroy called');

    if (this.getChipDataSubscription) {
      this.getChipDataSubscription.unsubscribe();
    }
  }
  chipInput(event: any) {
    console.log('Event in chipInput', event);
  }
  backspaceCalled(event: any, index: number) {
    console.log('$backspaceCalled', event);
    event.stopImmediatePropagation();
    if (event.key === 'Backspace') {
    }
    if (event instanceof KeyboardEvent && event.key == 'Enter') {
      if (this.inputElement) {
        this.inputElement.nativeElement.focus();
        this.stopPropogation(event);
      }
      if (this.chips[index].editableValue === '') {
        this.removeChip(index);
      }
    }
  }
  containerClicked(event: Event) {
    event.stopPropagation();
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
    }
  }
  enterPressed(event: Event) {
    console.log('enter pressedd', this.firstElement);
    if (this.fValue) {
      this.addChip(this.firstElement);
      if (this.inputElement) {
        this.inputElement.nativeElement.focus();
      }
      this.textTyped.emit('');
    } else if (!this.fValue) {
      console.log('sending to filter', this.chips);
      if (this.chips) {
        this.enterPressedEmit.emit(this.chips);
      } else {
        this.enterPressedEmit.emit([]);
      }
    }
    this.commonService.setChipsForFilter(this.chips);
  }

  onInput(event: Event, chip?: any, index?: any): void {
    console.log('onInput checks', event, chip, index);
    if (event instanceof InputEvent) {
      // Handle InputEvent logic
      const input = (event.target as HTMLInputElement).value.trim();
      console.log('InputEvent value for onInput:', input);
      this.textTyped.emit(input);
    } else if (event instanceof PointerEvent) {
      // Handle PointerEvent logic
      console.log('PointerEvent triggered on onInput');
      this.textTyped.emit('$pointer$');
      this.index = index;
    }
  }

  stopPropogation(event: any) {
    event.stopPropagation();
  }

  changeNameInChip(data: Partial<(typeof this.chips)[0]>, index: number) {
    if (data) {
      if (index >= 0 && index < this.chips.length) {
        // Update only matching keys
        this.chips[index] = {
          ...this.chips[index], // Preserve existing keys
          ...data, // Update with matching keys from newContent
        };
        console.log(`Updated chip at index ${index}:`, this.chips[index]);
      } else {
        console.warn(`Index ${index} is out of bounds for the chips array.`);
      }
    }
  }
  addChip(data: any) {
    if (data && this.fValue != '') {
      this.chips.push({
        id: data._id,
        name: data.name,
        editableValue: this.fValue,
        isEditing: true,
        type: 'value',
        key: data.key,
      });

      if (this.chips.length > 1) {
        if (this.chips[this.chips.length - 2].type === 'value') {
          this.chips.splice(this.chips.length - 1, 0, {
            id: (this.chips.length - 1).toString(),
            name: '&',
            type: 'operator',
            editableValue: '',
            isEditing: true,
            key: 'and',
          });
        }
      }

      this.commonService.setChipsForFilter(this.chips);
      this.fValue = '';

      console.log('Adding chip', data, this.fValue, this.chips);
    }
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
    }
  }

  toggleOperator(index: number) {
    if (this.chips[index] && this.chips[index].type === 'operator') {
      this.chips[index].name = this.chips[index].name === '||' ? '&' : '||';
      this.chips[index].key = this.chips[index].key === 'or' ? 'and' : 'or';
    }
  }

  removeChip(index: number) {
    // Remove the selected chip
    this.chips.splice(index, 1);

    // Handle operators
    if (this.chips.length > 0) {
      if (index > 0 && this.chips[index - 1]?.type === 'operator') {
        // Remove the preceding operator
        this.chips.splice(index - 1, 1);
      } else if (
        index < this.chips.length &&
        this.chips[index]?.type === 'operator'
      ) {
        // Remove the succeeding operator
        this.chips.splice(index, 1);
      }
    }
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
    }
    console.log('Chip removed. Updated chips:', this.chips, this.inputElement);
  }
  clearChips(event: Event) {
    console.log('Clearing Chip');
    if (event) {
      event.stopPropagation();
    }
    if (this.chips && this.chips.length > 0) {
      this.chips = [];
      this.commonService.setChipsForFilter([]);
      this.enterPressedEmit.emit([]);
    }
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
