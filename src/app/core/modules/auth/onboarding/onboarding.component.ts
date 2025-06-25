import { Component, HostListener } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import {
  EMAIL_PATTERN,
  MOBILE_NUM_PATTERN,
  NAME_PATTERN,
  ORG_PATTERN,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-onboarding',
  templateUrl: './onboarding.component.html',
  styleUrls: ['./onboarding.component.scss'],
})
export class OnboardingComponent {
  constructor(
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute,
    private snackBar: MatSnackBar,
    private router: Router,
    private commonService: CommonService,
  ) {}
  verifyData: any = {};
  formData: any[] = [];
  emailElement: any = {
    name: 'E-mail',
    placeholder: 'Enter E-mail',
    fValue: '',
    edit: {
      isEditable: false,
    },
    disabled: true,
    pattern: EMAIL_PATTERN,
    error: 'Invalid Email Format',
    status: '',
  };
  unameElement: any = {
    name: 'Name',
    placeholder: 'Enter Full Name',
    fValue: '',
    edit: {
      isEditable: true,
    },
    pattern: NAME_PATTERN,
    error: 'Invalid User Name',
    status: '',
  };
  cnameElement: any = {
    name: 'Organisation Name ',
    placeholder: 'Enter Organisation Name',
    fValue: '',
    edit: {
      isEditable: false,
    },
    pattern: ORG_PATTERN,
    error: 'Invalid Email Format',
    status: '',
  };
  pnumElement: any = {
    name: 'Mobile Number',
    placeholder: 'Enter Mobile Number',
    fValue: '',
    edit: {
      isEditable: true,
    },
    pattern: MOBILE_NUM_PATTERN,
    error: 'Invalid Mobile Number ',
    status: '',
  };
  createPassElement: any = {
    name: 'Password',
    placeholder: 'Min 6 chars, incl. A-Z, a-z, 0-9, special char',
    fValue: '',
    edit: {
      isEditable: true,
    },
    type: 'password',
    // pattern: '^$',
    error: 'Invalid Password',
    status: '',
    autoComplete: false,
  };

  isEmailInvalid: boolean = false;
  isLoading: boolean = false;

  ngOnInit(): void {
    // this.callLoginApi();
    this.commonService.setUserVerified(false);
    this.verifyData = this.commonService.getVerifyData();

    if (
      this.verifyData &&
      this.verifyData[0].body &&
      this.verifyData[0].body.result
    ) {
      this.emailElement.fValue = this.verifyData[0].body.result.email;
      this.cnameElement.fValue =
        this.verifyData[0].body.result.orgs[0].orgs_name;
    }
  }

  @HostListener('window:keydown.enter', ['$event'])
  onEnter() {
    this.continueApi(this.emailElement, this.isEmailInvalid);
  }

  goBack() {
    this.router.navigate(['/login']);
  }
  continueApi(emailElement: FieldInterface, isEmailInvalid: boolean) {
    // if (this.emailElement.status == 'VALID' && !this.isLoading) {
    //   this.isLoading = true;

    //   // call send link api

    //   const data = {
    //     email: emailElement.fValue,
    //     type: 'forgot',
    //   };
    //   console.log('inside forgot password', emailElement, isEmailInvalid, data);
    //   this.backendService.sendLink(data).subscribe(
    //     (result: any) => {
    //       this.isLoading = false;
    //       console.log('!! response from sendLink', result);
    //       this.commonService.setAuthDetail(data);
    //       this.snackBar.openFromComponent(ToasterComponent, {
    //         duration: 5000,
    //         horizontalPosition: 'start',
    //         verticalPosition: 'bottom',
    //         data: {
    //           isSuccess: true,
    //           title: result.body.message,
    //         },
    //       });
    //       this.router.navigateByUrl('/verify');
    //     },
    //     (error: any) => {
    //       this.isLoading = false;
    //       console.log('!! error from sendLink', error);
    //       this.snackBar.openFromComponent(ToasterComponent, {
    //         duration: 5000,
    //         horizontalPosition: 'start',
    //         verticalPosition: 'bottom',
    //         data: {
    //           isError: true,
    //           title: error.error.message,
    //         },
    //       });
    //     },
    //   );
    // }
    let name = '';
    let mobNum;
    let password = '';

    this.formData.forEach((element) => {
      if (element.name === 'User Name') {
        name = element.value;
      } else if (element.name === 'Phone Number') {
        mobNum = element.value;
      } else if (element.name === 'Password') {
        password = element.value;
      }
    });
    let apiInput = {
      name: name,
      countryCode: '+91',
      mobNum: mobNum,
      email: this.verifyData[0].body.result.email,
      type: 'invitation',
      password: password,
      orgs_id: this.verifyData[0].body.result.orgs[0].orgs_id,
    };

    if (
      this.unameElement.status == 'VALID' &&
      this.pnumElement.status == 'VALID'
    ) {
      if (!this.validatePassword(password)) {
        console.log('invalid password');
        this.snackBar.openFromComponent(ToasterComponent, {
          duration: 5000,
          horizontalPosition: 'start',
          verticalPosition: 'bottom',
          data: {
            isError: true,
            title: `Password doesn't satisfy these conditions`,
            message: `• Minimum 6 and Maximum 24 Characters \n
             • Contains 1 uppercase and 1 lowercase letter\n
             • Contains 1 number \n
             • Contains 1 special character`,
            textElipsis: false,
            element: {
              theme: {
                'white-space': 'pre-line',
                width: '20rem !important',
                'line-height': '8px',
                'padding-top': '0.5rem',
              },
            },
          },
        });
        return;
      }

      this.backendService
        .register(apiInput, this.verifyData[1])
        .subscribe((result: any) => {
          console.log('Result for register:', result);
          this.commonService.resetAuthDetail();
          this.router.navigateByUrl('/login');
        });
    }
  }
  onValueChanged(event: any, element: any) {
    const newValue = event.target.value;
    element.fValue = newValue;

    // Check if the element already exists in the array, update it if necessary
    const existingElement = this.formData.find(
      (data) => data.name === element.name,
    );

    if (existingElement) {
      existingElement.value = newValue; // Update the value if the element already exists
    } else {
      // Add the element to the array if it doesn't exist
      this.formData.push({
        name: element.name,
        value: newValue,
      });
    }
  }

  validatePassword(inputStr: string): boolean {
    return (
      inputStr.length >= 6 &&
      inputStr.length <= 24 &&
      /[A-Z]/.test(inputStr) &&
      /[a-z]/.test(inputStr) &&
      /[0-9]/.test(inputStr) &&
      /[!@#$%^&*(),.?":{}|<>]/.test(inputStr)
    );
  }
}
