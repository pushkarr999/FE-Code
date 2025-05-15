import { __decorate } from "tslib";
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { AuthComponent } from './auth/auth.component';
import { SignInWithLinkComponent } from './signInWithLink/sign-in-with-link.component';
import { ChangePasswordComponent } from './change-password/change-password.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { VerifyComponent } from './verify/verify.component';
import { ChooseOrgComponent } from './choose-org/choose-org.component';
import { AuthGuard } from './auth-guard';
import { OnboardingComponent } from './onboarding/onboarding.component';
import { SignupComponent } from './signup/signup.component';
import { RegisterComponent } from './register/register.component';
const routes = [
    {
        path: '',
        component: AuthComponent,
        children: [
            {
                path: 'login',
                canActivate: [AuthGuard],
                component: LoginComponent,
            },
            {
                path: 'signInWithLink',
                canActivate: [AuthGuard],
                component: SignInWithLinkComponent,
            },
            {
                path: 'signUp',
                component: SignupComponent,
            },
            {
                path: 'register',
                canActivate: [AuthGuard],
                component: RegisterComponent,
            },
            {
                path: 'changePassword',
                component: ChangePasswordComponent,
                canActivate: [AuthGuard],
            },
            {
                path: 'forgotPassword',
                canActivate: [AuthGuard],
                component: ForgotPasswordComponent,
            },
            {
                path: 'verify',
                canActivate: [AuthGuard],
                component: VerifyComponent,
            },
            {
                path: 'verifyMail',
                canActivate: [AuthGuard],
                component: VerifyComponent,
            },
            {
                path: 'onboarding',
                canActivate: [AuthGuard],
                component: OnboardingComponent,
            },
        ],
    },
    {
        path: 'chooseOrg',
        canActivate: [AuthGuard],
        component: ChooseOrgComponent,
    },
];
let AuthRoutingModule = class AuthRoutingModule {
};
AuthRoutingModule = __decorate([
    NgModule({
        imports: [RouterModule.forChild(routes)],
        exports: [RouterModule],
    })
], AuthRoutingModule);
export { AuthRoutingModule };
//# sourceMappingURL=auth-routing.module.js.map