import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthTextboxComponent } from './components/authTextbox/auth-textbox.component';
import { LoginComponent } from './login/login.component';
import { AuthRoutingModule } from './auth-routing.module';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { AuthComponent } from './auth/auth.component';
import { MatInputModule } from '@angular/material/input';
import { MaterialModule } from '../material/material.module';
import { AuthButtonComponent } from './components/authButton/auth-button.component';
import { SignInWithLinkComponent } from './signInWithLink/sign-in-with-link.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { AuthCheckboxComponent } from './components/authCheckbox/auth-checkbox.component';
import { VerifyComponent } from './verify/verify.component';
import { MatButtonModule } from '@angular/material/button';
import { AuthCardsComponent } from './components/auth-cards/auth-cards.component';
import { ChooseOrgComponent } from './choose-org/choose-org.component';
import { OnboardingComponent } from './onboarding/onboarding.component';
import { SignupComponent } from './signup/signup.component';
import { RegisterComponent } from './register/register.component';
let AuthModule = class AuthModule {
};
AuthModule = __decorate([
    NgModule({
        declarations: [
            AuthTextboxComponent,
            LoginComponent,
            AuthComponent,
            AuthButtonComponent,
            SignInWithLinkComponent,
            ChangePasswordComponent,
            ForgotPasswordComponent,
            AuthCheckboxComponent,
            VerifyComponent,
            AuthCardsComponent,
            ChooseOrgComponent,
            OnboardingComponent,
            SignupComponent,
            RegisterComponent,
        ],
        imports: [
            CommonModule,
            MatFormFieldModule,
            MatIconModule,
            FormsModule,
            AuthRoutingModule,
            MatButtonModule,
            MaterialModule,
            MatInputModule,
        ],
        exports: [ChooseOrgComponent],
    })
], AuthModule);
export { AuthModule };
//# sourceMappingURL=auth.module.js.map