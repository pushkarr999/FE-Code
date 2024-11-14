import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Subscription } from 'rxjs';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ValOptionsComponent } from 'src/app/shared/atomicComponents/valOptions/valOptions.component';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-label-button',
  templateUrl: './magic-label-button.component.html',
  styleUrls: ['./magic-label-button.component.scss'],
})
export class MagicLabelButtonComponent implements OnInit, OnDestroy {
  @Input() element!: FieldInterface;
  @Input() selectedElement!: FieldInterface;
  newDataSubscription!: Subscription;
  valOptions: any[] = [];

  constructor(
    private dialog: MatDialog,
    private commonService: CommonService,
  ) {}

  ngOnInit(): void {
    // this.element=structuredClone(this.element)
    this.valOptions = structuredClone(this.selectedElement.valueOptions || []);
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
    this.valOptions = structuredClone(this.selectedElement.valueOptions || []);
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
    if (this.selectedElement.fType == 4) {
      this.newDataSubscription = this.commonService
        .getCodeUpdate()
        .subscribe((newCode: any) => {
          console.log(
            'Code update...',
            structuredClone(newCode),
            typeof newCode,
          );
          if (newCode != undefined) {
            console.log('setting selection', newCode);

            //formatting

            const updatedArray = newCode.map(
              (item: { label: any; key: any }) => {
                return {
                  label: item.label,
                  key: item.key,
                };
              },
            );
            // this.selectedElement.valueOptions = updatedArray;
            this.element.fValue = updatedArray;
            this.valOptions = updatedArray;
            this.newDataSubscription && this.newDataSubscription.unsubscribe();
          }
        });
      this.openValOptions(this.valOptions);
    }
  }
}
