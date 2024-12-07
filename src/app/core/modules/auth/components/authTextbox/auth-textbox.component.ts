import { EventEmitter, Component, Input, Output } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { Observable, Subscription } from 'rxjs';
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
    private commonService: CommonService,
  ) {}

  @Input() element: any = {
    name: 'Label 1',
    canEdit: true,
    placeholder: 'Placeholder',
  };
  @Input() newPassword: string = '';
  // @Input() setError!: Observable<any>;
  textboxFormField!: FormControl;
  passControl: any;
  hide: boolean = true;
  getPassErrorSubscription!: Subscription;
  @Output() input = new EventEmitter<any>();
  @Output() value = new EventEmitter<any>();
  @Output() fieldStatus = new EventEmitter<any>();

  ngOnInit() {
    // getting error if got pattern errors from api - reset password
    this.getPassErrorSubscription = this.commonService
      .getPassError()
      .subscribe((error: any) => {
        console.log(
          'pass error from reset password',
          error,
          structuredClone(this.element),
        );
      });
    if (this.element.type == 'password') {
      this.hide = true;
    } else {
      this.hide = false;
    }
    console.log('>>>', structuredClone(this.element));

    if (this.element.error && this.element.passType == 'change') {
      console.log('first........');
      this.textboxFormField = new FormControl(
        { value: this.element.fValue, disabled: !this.element.canEdit },
        [Validators.required, this.equalValidator.bind(this)],
      );
      this.textboxFormField.statusChanges.subscribe((status: any) => {
        this.element.status = status;
        console.log('status..', status, this.newPassword);
      });
    } else if (this.element.error) {
      this.textboxFormField = new FormControl(
        { value: this.element.fValue, disabled: !this.element.canEdit },
        [Validators.required, Validators.pattern(this.element.pattern)],
      );
      // this.textboxFormField.markAsTouched()

      this.textboxFormField.statusChanges.subscribe((status: any) => {
        this.element.status = status;
        this.fieldStatus.emit(status);
        console.log('status..', status, this.newPassword);
      });
    }
  }

  ngOnDestroy() {
    if (this.getPassErrorSubscription)
      this.getPassErrorSubscription.unsubscribe();
  }
  // getErrors(control: any, errorKey: string) {
  //   return control.controls[errorKey]?.errors?.customError;
  // }

  changeVisibility() {
    console.log('$changeVisibility ', this.element, this.hide);
    if (this.element.canEdit) {
      this.hide = !this.hide;
    }
  }

  equalValidator(control: AbstractControl): ValidationErrors | null {
    let valid = false;
    valid = control.value === this.newPassword;
    console.log('IS VALID ', valid);

    return valid
      ? null
      : { customError: "Password doesn't match with new password" };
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
