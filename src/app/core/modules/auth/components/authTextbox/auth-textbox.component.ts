import { EventEmitter, Component, Input, Output } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { Observable } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { EMAIL_PATTERN } from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-auth-textbox',
  templateUrl: './auth-textbox.component.html',
  styleUrls: ['./auth-textbox.component.scss'],
})
export class AuthTextboxComponent {
  // @Input() element: any = {
  //   label: 'Label 1',
  //   canEdit: true,
  //   placeholder: 'Placeholder',
  // };
  // valueChanges(event: Event) {}

  constructor(
    private backendService: BackendService,
    private commonService: CommonService
  ) {}

  @Input() element: any = {
    label: 'Label 1',
    canEdit: true,
    placeholder: 'Placeholder',
  };
  // @Input() setError!: Observable<any>;
  textboxFormField!: FormControl;
  passControl: any;
  hide: boolean = true;
  @Output() input = new EventEmitter<any>();
  @Output() value = new EventEmitter<any>();
  @Output() fieldStatus = new EventEmitter<any>();

  ngOnInit() {
    // getting error if got pattern errors from api - reset password
    this.commonService.getPassError().subscribe((error: any) => {
      console.log(
        'pass error from reset password',
        error,
        structuredClone(this.element)
      );
    });
    if (this.element.type == 'password') {
      this.hide = true;
    } else {
      this.hide = false;
    }
    console.log('>>>', structuredClone(this.element));
    if (this.element.error) {
      this.textboxFormField = new FormControl(
        { value: this.element.fValue, disabled: !this.element.canEdit },
        [Validators.required, Validators.pattern(this.element.pattern)]
      );
      this.textboxFormField.markAsDirty();
      // used to emit validity status to disable api calls if password pattern didn't match
      this.textboxFormField.statusChanges.subscribe((status: any) => {
        this.fieldStatus.emit(this.textboxFormField.status);
        console.log('status..', status);
      });
    }
  }

  inputChanges(event: Event) {
    console.log('INPUT CHANGED', event);
    this.input.emit(event);
  }
  valueChanges(event: Event) {
    console.log('VALUE CHANGED', event);
    this.value.emit(event);
  }
}
