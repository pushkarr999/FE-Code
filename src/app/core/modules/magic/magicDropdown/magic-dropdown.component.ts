import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-dropdown',
  templateUrl: './magic-dropdown.component.html',
  styleUrls: ['./magic-dropdown.component.scss'],
})
export class MagicDropdownComponent implements OnChanges {
  @Input() element!: FieldInterface;
  @Output() selectEmitter: EventEmitter<any> = new EventEmitter();
  isMagicMode:boolean=false;
  constructor(private commonService:CommonService){}
  ngOnInit() {
    this.isMagicMode=this.commonService.getMagicMode()
    console.log(
      'property property of accordion ',
      structuredClone(this.element),
    );

    // !TEMPORARILY DISABLING DEFAULTVIEW DROPDOWN
    if (this.element.key?.includes('defaultView')) {
      this.element.canEdit = false;
    }

    if (this.element.elementType == 8) {
      this.element['isMultiSelect'] = true;
    } else {
      this.element['isMultiSelect'] = false;
    }
    if (this.element.fValue) {
      // ! need for this is in expression builder
      // this.selectEmitter.emit({
      //   value: this.element.fValue,
      // });
      // this.element.fValue='1'
    }
    console.log('property property  ', structuredClone(this.element));
  }
  ngOnChanges(changes: SimpleChanges): void {
    // console.log(
    //   'dropdown element changed  property property ',
    //   structuredClone(this.element)
    // );
  }

  changeViewType() {
    console.log('viewType changed..');
  }
  selectionChange(event: MatSelectChange) {
    console.log('selection change ', event, this.selectEmitter);
    this.selectEmitter.emit(event);
  }
}
