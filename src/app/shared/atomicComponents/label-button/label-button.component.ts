import {
  Component,
  EventEmitter,
  Input,
  Output,
  SimpleChanges,
} from '@angular/core';
import { ValOptionsComponent } from '../valOptions/valOptions.component';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { ControlValueAccessor } from '@angular/forms';

@Component({
  selector: 'app-label-button',
  templateUrl: './label-button.component.html',
  styleUrls: ['./label-button.component.scss'],
})
export class LabelButtonComponent implements ControlValueAccessor {
  @Input() element!: FieldInterface;
  @Input() selectedElement!: FieldInterface;
  @Output() dataEmitted: EventEmitter<any> = new EventEmitter<any>();
  newDataSubscription!: Subscription;
  valOptions: any[] = [];
  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};
  constructor(
    private dialog: MatDialog,
    private commonService: CommonService,
  ) {}

  ngOnInit(): void {
    // this.element=structuredClone(this.element)
    this.valOptions = structuredClone(this.element.fValue || []);
    // this.valOptions = [
    //   // { label: 'test11', key: 'test11' },
    //   // { label: 'test12', key: 'test12' },
    //   // { label: 'test13', key: 'test13' },
    //   // { label: 'test14', key: 'test14' },
    // ];
    console.log(
      'elementss',
      this.element,
      this.valOptions,
      this.selectedElement,
    );
  }
  ngOnChanges(changes: SimpleChanges) {
    // console.log();
    this.valOptions = structuredClone(this.element.fValue || []);
    console.log(
      'elementss',
      this.element,
      this.valOptions,
      this.selectedElement,
    );
  }
  ngOnDestroy(): void {
    if (this.newDataSubscription) {
      this.newDataSubscription.unsubscribe();
    }
  }

  openValOptions(valOptions: any) {
    let action = 'edit';
    this.dialog.open(ValOptionsComponent, {
      height: '41.3rem',
      width: '20rem',
      data: { action, valOptions },
    });
  }
  onClickAction() {
    // if (this.selectedElement.type == 4) {
    this.newDataSubscription = this.commonService
      .getCodeUpdate()
      .subscribe((newCode: any) => {
        console.log('Code update...', structuredClone(newCode), typeof newCode);

        if (newCode != undefined) {
          console.log('setting selection', newCode);

          //formatting

          const updatedArray = newCode.map((item: { label: any; key: any }) => {
            return {
              label: item.label,
              key: item.key,
            };
          });
          // this.selectedElement.valueOptions = updatedArray;
          this.element.fValue = updatedArray;
          this.valOptions = updatedArray;
          console.log(
            'updated array in label button',
            updatedArray,
            this.element.fValue,
          );
          this.dataEmitted.emit({
            value: this.element.fValue,
          });
          this.onChange(this.element.fValue);
          this.newDataSubscription && this.newDataSubscription.unsubscribe();
        }
      });
    this.openValOptions(this.valOptions);
    this.onChange(this.element.fValue);
  }
  writeValue(input: any) {
    this.element.fValue = input;
  }

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }
  registerOnTouched(onTouched: any) {
    this.onTouched = onTouched;
  }
}

// }s
