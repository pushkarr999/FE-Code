import {
  Component,
  EventEmitter,
  Output,
  Renderer2,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  Input,
  SimpleChanges,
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
  @Input() firstElement!:object
  chips: {
    id: string;
    name: string;
    editableValue: string;
    isEditing: boolean;
    type:string,
    key:any
  }[] = []; // Array to store chip data
  @Output() textTyped = new EventEmitter<string>();
  @Output() enterPressedEmit = new EventEmitter<any[]>();
  getChipDataSubscription!: Subscription; 
  separatorKeysCodes: number[] = [13, 188];
  addOnBlur = true;
  @ViewChild('inputElement', { static: false }) inputElement!: ElementRef;
  constructor(
    private renderer: Renderer2,
    private commonService: CommonService,
  ) {}

  ngOnInit() {
   
    this.getChipDataSubscription = this.commonService
    .getDataForChip()
    .subscribe((data: any) => {
      console.log('Receiving data from service:', data);
     
      this.addChip(data);
    });
    
  }
 
  ngOnChanges(changes: SimpleChanges){
    console.log("Firstelememt in focused search",this.firstElement)
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
    }
  }
  ngOnDestroy() {
   
    if (this.getChipDataSubscription) {
      this.getChipDataSubscription.unsubscribe();
    }
  }
  chipInput(event:any){
    console.log("Event in chipInput",event)
  }
  backspaceCalled(event:KeyboardEvent,index:number){
   
    if (event.key === 'Backspace') {
      
      if (this.chips[index].editableValue === '') {
        
        // this.removeChip(index);
      }
    }
  }
  containerClicked(event:Event){

    event.stopPropagation();
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
    }
  }
  enterPressed(event:Event){
    console.log("enter pressedd",this.firstElement)
    if(this.fValue){
      this.addChip(this.firstElement)
      if (this.inputElement) {
        this.inputElement.nativeElement.focus();
      }
      this.textTyped.emit("")
    }
    else if (!this.fValue){
      console.log("sending to filter",this.chips)
      if(this.chips){
        this.enterPressedEmit.emit(this.chips)
      }else{
        this.enterPressedEmit.emit([])
      }
      
    }

  }
  
  onInput(event: Event): void {
    const input = (event.target as HTMLTextAreaElement).value.trim();
    console.log("Input value for onInput",typeof input) 
    this.textTyped.emit(input); 
  }

 
  stopPropogation(event: any) {
    event.stopPropagation();
  }

 
  addChip(data: any) {
    if (data) {
      
      this.chips.push({
        id: data._id, 
        name: data.name, 
        editableValue: this.fValue, 
        isEditing: true,
        type: 'value', 
        key:data.key
      });
  
     
      if (this.chips.length > 1) {
       
        if (this.chips[this.chips.length - 2].type === 'value') {
        
          this.chips.splice(this.chips.length - 1, 0, {
            id: (this.chips.length - 1).toString(),
            name: '&', 
            type: 'operator', 
            editableValue: '', 
            isEditing: true,
            key:'and' 
          });
        }
      }
  
   
      this.fValue = '';
      
      console.log('Adding chip', data, this.fValue, this.chips);
    }
  }
  
  toggleOperator(index: number) {
    if (this.chips[index] && this.chips[index].type === 'operator') {
      this.chips[index].name = this.chips[index].name === '||' ? '&' : '||';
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
      } else if (index < this.chips.length && this.chips[index]?.type === 'operator') {
        // Remove the succeeding operator
        this.chips.splice(index, 1);
      }
    }
  
    console.log('Chip removed. Updated chips:', this.chips);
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
