import { Component, Input } from '@angular/core';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-radio-button',
  templateUrl: './radio-button.component.html',
  styleUrls: ['./radio-button.component.scss'],
})
export class RadioButtonComponent {
  @Input() magicModeEnabled!: boolean;
  @Input() element: FieldInterface = {
    label: 'mainLabel',
    canEdit: true,
    fValue: '',
    valueOptions: [
      { key: 'Label1', canEdit: true, label: 'Label 1' },
      { key: 'Label2', canEdit: true, label: 'Label 2' },
    ],
    visibility: 1,
  };

  constructor(private commonService: CommonService) {}

  VISIBILITY_ENUM = VISIBILITY_ENUM;

  valueChanged(event: any): void {
    console.log('radio..', event);

    this.onChange(event);
    // this.element.fValue = value;
  }
  writeValue(input: any) {
    this.element.fValue = input;
  }

  onChange = (input: any) => {};

  registerOnChange(onChange: any) {
    this.onChange = onChange;
  }

  trackByKey(index: number, item: any): any {
    // Assuming each item has a unique fieldviews_id or key
    return item.key;
  }

  ngOnInit() {
    this.magicModeEnabled = this.commonService.getMagicMode();

    //indicating a boolean field
    if (this.element.valueType == 0 && this.element.type == 0) {
      this.element.valueOptions = [
        {
          key: true,
          label: '',
        },
      ];
    }
    console.log('magiccheck', this.magicModeEnabled);
  }
}
