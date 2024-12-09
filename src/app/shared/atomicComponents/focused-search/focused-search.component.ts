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
import { isNotPresent } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-focused-search',
  templateUrl: './focused-search.component.html',
  styleUrls: ['./focused-search.component.scss'],
})
export class FocusedSearchComponent implements OnInit, OnDestroy {
  fValue: string = ''; // User input
  @Input() firstElement!:object
  index:number = 0;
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
   
    if (this.inputElement) {
      this.inputElement.nativeElement.focus();
    }
    this.getChipDataSubscription = this.commonService
    .getDataForChip()
    .subscribe((data: any) => {
      console.log('Receiving data from service:', data);
     if(!isNotPresent(data.data.key)) {
      console.log("Adding chip",data.data);
      
      this.addChip(data.data);}
      else if(isNotPresent(data.data.key)&&!isNotPresent(data.pointer.key)) {
        console.log("Adding chip - changing option",data.pointer,this.chips,this.index);
        this.changeNameInChip(data.pointer,this.index)
      }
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
  
  onInput(event: Event,chip?:any,index?:any): void {
    console.log("onInput checks",event,chip,index)
    if (event instanceof InputEvent) {
      // Handle InputEvent logic
      const input = (event.target as HTMLInputElement).value.trim();
      console.log("InputEvent value for onInput:", input);
      this.textTyped.emit(input);
    } else if (event instanceof PointerEvent) {
      // Handle PointerEvent logic
      console.log("PointerEvent triggered on onInput");
      this.textTyped.emit("$pointer$")
      this.index=index }
  }

 
  stopPropogation(event: any) {
    event.stopPropagation();
  }

  changeNameInChip(data:Partial<typeof this.chips[0]>,index:number) {
    if(data){
      if (index >= 0 && index < this.chips.length) {
        // Update only matching keys
        this.chips[index] = {
          ...this.chips[index], // Preserve existing keys
          ...data         // Update with matching keys from newContent
        };
        console.log(`Updated chip at index ${index}:`, this.chips[index]);
      } else {
        console.warn(`Index ${index} is out of bounds for the chips array.`);
      }
    }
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
      this.chips[index].key=this.chips[index].key === 'or'?'and':'or'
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
