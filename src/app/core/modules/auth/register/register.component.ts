import { Component, HostListener } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  EMAIL_PATTERN,
  MOBILE_NUM_PATTERN,
  NAME_PATTERN,
  ORG_PATTERN,
  PASSWORD_PATTERN,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  registerElements: FieldInterface[] | any[] = [
    {
      name: 'E-mail',
      key: 'email',
      placeholder: 'Enter Email-ID',
      fValue: '',
      edit: {
        isEditable: false,
      },
      pattern: EMAIL_PATTERN,
      error: 'Invalid Email Format',
      status: '',
      autoComplete: false,
    },
    {
      name: 'Name',
      placeholder: 'Enter Full Name',
      fValue: '',
      key: 'name',
      edit: {
        isEditable: true,
      },
      pattern: NAME_PATTERN,
      error: 'Invalid User Name',
      status: '',
      autoComplete: false,
    },
    {
      name: 'Organisation Name',
      placeholder: 'Enter Organisation Name',
      fValue: '',
      key: 'orgName',
      edit: {
        isEditable: true,
      },
      pattern: ORG_PATTERN,
      error: 'Invalid Company Name',
      status: '',
      autoComplete: false,
    },
    {
      name: 'Mobile Number',
      placeholder: 'Enter Mobile number',
      fValue: '',
      key: 'mobNum',
      edit: {
        isEditable: true,
      },
      pattern: MOBILE_NUM_PATTERN,
      error: 'Invalid Mobile Number',
      status: '',
      autoComplete: false,
    },
    {
      name: 'Password',
      placeholder: 'Min 6 chars, incl. A-Z, a-z, 0-9, special char',
      fValue: '',
      key: 'password',
      edit: {
        isEditable: true,
      },
      pattern: PASSWORD_PATTERN,
      type: 'password',
      error: 'Invalid Password',
      status: '',
      autoComplete: false,
    },
  ];
  authData!: any;
  isLoading: boolean = false;
  constructor(
    private _commonService: CommonService,
    private _backendService: BackendService,
    private _router: Router,
    private _snackbar: MatSnackBar,
  ) {}
  ngOnInit(): void {
    this._commonService.setUserVerified(false);

    this.authData = this._commonService.getAuthDetail();
    console.log('AUTH DETAILS ', this.authData);
    const authkeys = Object.keys(this.authData || {});
    this.registerElements.forEach((element) => {
      if (authkeys.includes(element.key)) {
        if (element.key == 'mobNum') {
          element.fValue = this.authData[element.key].split('-')[1];
        } else {
          element.fValue = this.authData[element.key];
        }
        element.edit.isEditable = false;
      }
    });
    this._commonService.resetAuthDetail();
  }

  @HostListener('window:beforeunload', ['$event'])
  beforeUnloadHander(event: any) {
    event.preventDefault();
    console.log('reload');

    return (event.returnValue = 'Are you sure you want to exit?');
  }

  setInvalid(value: string, field: any) {
    console.log('$invalid', value);
    if (value == 'INVALID') {
      field.invalid = true;
    } else {
      field.invalid = false;
    }
  }
  @HostListener('window:keydown.enter', ['$event'])
  onEnter() {
    this.registerUser();
  }

  registerUser() {
    if (this.isLoading) return;
    console.log('$calling registerUser');
    const registerData: any = {
      countryCode: '+91',
      type: this.authData.type,
      email: this.authData.email,
    };
    let isValid: boolean = true;
    this.registerElements.forEach((element) => {
      if (element.edit && element.edit.isEditable) {
        registerData[element.key] = element.fValue;
        if (element.invalid && isValid) {
          isValid = false;
          console.log('$invalid', element);
          this._snackbar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,
              title: `Invalid ${element.name}`,
              // message: 'Org created successfully',
            },
          });
        }
      }
    });
    if (!isValid) {
      return;
    }
    const token = this._commonService.getLoginToken();
    this.isLoading = true;
    this._backendService
      .register(registerData, { token: token, type: this.authData.type })
      .subscribe(
        (data) => {
          console.log('$register successfully registered ', data);
          this.isLoading = false;

          this._snackbar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isSuccess: true,
              title: 'Registration Successfully',
              message: 'Org created successfully',
            },
          });

          this._commonService.setAuthDetail({});

          this._router.navigateByUrl('login');
        },
        (error) => {
          this.isLoading = false;
          this._snackbar.openFromComponent(ToasterComponent, {
            duration: 5000,
            horizontalPosition: 'start',
            verticalPosition: 'bottom',
            data: {
              isError: true,

              title: 'Error',
              message: error.error.message,
            },
          });
          console.log('$error: ', error);
        },
      );
  }
}
