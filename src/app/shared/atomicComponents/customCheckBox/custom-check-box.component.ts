import { Component, Input } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-custom-check-box',
  templateUrl: './custom-check-box.component.html',
  styleUrls: ['./custom-check-box.component.scss'],
})
export class CustomCheckBoxComponent {
  constructor(
    private commonService: CommonService,
    private backendService: BackendService
  ) {}
  @Input() element!: FieldInterface;
  @Input() completeElement!: FieldInterface;
  @Input() section!: any;

  // sectionKey = this.section.key;
  ngOnInit() {
    this.completeElement.fValue = false;
    console.log(
      'custom checkbox init...',
      structuredClone(this.element),
      structuredClone(this.completeElement)
    );
  }
  selectedElement(event: any) {
    if (event.target) {
      this.completeElement.fValue = event.target.checked;
    }

    console.log(
      'custom checkbox init...',
      structuredClone(this.element),
      structuredClone(this.completeElement),
      structuredClone(this.section)
    );
    let obj = {
      element: this.completeElement,
      sectionKey: this.section.key,
    };

    console.log('before updateCheckboxListener');

    this.commonService.updateCheckBoxListener(obj);
    console.log(
      'checked...',
      structuredClone(this.element),
      structuredClone(this.completeElement)
    );
  }
  deleteClicked() {}
}
