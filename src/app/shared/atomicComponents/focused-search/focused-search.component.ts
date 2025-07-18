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
    valueType?: any;
    isEditing: boolean;
    type: string;
    key: any;
  }[] = []; // Array to store chip data
  @Output() textTyped = new EventEmitter<string>();
  @Output() enterPressedEmit = new EventEmitter<any[]>();
  @Output() showChipHighlighted = new EventEmitter<Record<string, any>>();
  @Input() isMenuOpen: boolean = false;
  @Input() sourceFieldView: string = '';
  getChipDataSubscription!: Subscription;
  separatorKeysCodes: number[] = [13, 188];
  addOnBlur = true;
  @ViewChild('inputElement', { static: false }) inputElement!: ElementRef;
  tempChips!: any[];
  enterCount = 0;
  constructor(
    private renderer: Renderer2,
    private commonService: CommonService,
  ) {}

  ngOnInit() {
    console.log('isMenuOpen', this.isMenuOpen);
    this.getChipDataSubscription = this.commonService
      .getDataForChip()
      .subscribe((data: any) => {
        console.log(
          'focused search is here Receiving data from service:',
          data,
        );
        if (!isNotPresent(data.data.key)) {
          this.addChip(data.data);
        } else if (
          isNotPresent(data.data.key) &&
          !isNotPresent(data.pointer.key)
        ) {
          this.changeNameInChip(data.pointer, this.index);
        }
      });
    this.tempChips = structuredClone(this.commonService.getChipsForFilter());
    console.log('focused search is here tempChips ', this.tempChips);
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
    this.commonService.setChipsForFilter(this.chips);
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
    if (this.getChipDataSubscription) {
      this.getChipDataSubscription.unsubscribe();
    }
  }
  chipInput(event: any) {}
  backspaceCalled(event: any, index: number) {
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
    if (this.fValue) {
      this.addChip(this.firstElement);
      if (this.inputElement) {
        this.inputElement.nativeElement.focus();
      }
      this.textTyped.emit('');
    } else if (!this.fValue) {
      if (this.chips) {
        this.enterPressedEmit.emit(this.chips);
      } else {
        this.enterPressedEmit.emit([]);
      }
    }
    this.commonService.setChipsForFilter(this.chips);
  }

  backspacePressed(event: Event) {
    // console.log('Backspace pressed in focused search',this.chips,this.chips.length - 1);
    event.stopImmediatePropagation();
    // if (event.key === 'Backspace') {
    // }
    // if (event instanceof KeyboardEvent && event.key == 'Enter') {
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
      this.stopPropogation(event);
    }
    // if (this.chips[this.chips.length - 1].editableValue === '') {
    if (
      (this.chips && this.chips.length > 0 && this.fValue == '') ||
      this.fValue == null
    ) {
      this.removeChip(this.chips.length - 1);
    }
    // }
  }

  onInput(event: Event, chip?: any, index?: any): void {
    if (event instanceof InputEvent) {
      // Handle InputEvent logic
      const input = (event.target as HTMLInputElement).value.trim();
      this.textTyped.emit(input);
    } else if (event instanceof PointerEvent) {
      // Handle PointerEvent logic
      this.textTyped.emit('$pointer$');
      this.index = index;
    }
    this.showChipHighlighted.emit(chip);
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
        this.commonService.setChipsForFilter(this.chips);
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
        valueType: data.valueType,
        isEditing: true,
        type: 'value',
        key: data.key,
      });

      if (this.chips.length > 1) {
        if (this.chips[this.chips.length - 2].type === 'value') {
          console.log('ADDING CHIP ', this.chips, data);
          let chipsName = '&';
          let chipsKey = 'and';
          if (this.chips.length > 3) {
            chipsName = this.chips[1]?.name ?? '&';
            chipsKey = this.chips[1]?.key ?? 'and';
          }
          this.chips.splice(this.chips.length - 1, 0, {
            id: (this.chips.length - 1).toString(),
            name: chipsName,
            type: 'operator',
            editableValue: '',
            isEditing: true,
            key: chipsKey,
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
    this.chips.forEach((chip: any) => {
      if (chip.type === 'operator') {
        chip.name = chip.name === '||' ? '&' : '||';
        chip.key = chip.key === 'or' ? 'and' : 'or';
      }
    });
    this.commonService.setChipsForFilter(this.chips);

    // if (this.chips[index] && this.chips[index].type === 'operator') {
    //   this.chips[index].name = this.chips[index].name === '||' ? '&' : '||';
    //   this.chips[index].key = this.chips[index].key === 'or' ? 'and' : 'or';
    //   this.commonService.setChipsForFilter(this.chips);
    // }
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
    this.commonService.setChipsForFilter(this.chips);
    console.log(
      'Filter data in filter.component.ts Chip removed. Updated chips:',
      this.chips,
      this.inputElement,
    );
  }
  clearChips(event: Event) {
    console.log('Clearing Chip');
    if (event) {
      event.stopPropagation();
    }
    const filterData = this.commonService.getFilter()[this.sourceFieldView];
    console.log('Filter Data in focused search ', filterData);
    if (this.chips && this.chips.length > 0) {
      this.chips = [];
      this.commonService.setChipsForFilter([]);
      if (
        filterData &&
        (filterData.parameters ||
          (filterData.parameters != undefined &&
            (filterData.parameters as Array<any>).length == 0))
      ) {
        this.enterPressedEmit.emit([]);
      }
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
