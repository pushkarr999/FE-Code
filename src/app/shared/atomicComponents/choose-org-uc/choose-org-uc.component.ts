import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { isNotPresent, showAPIStatus } from 'src/app/utilities/helpers';
import { GenericDialogModalComponent } from '../generic-dialog-modal/generic-dialog-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { OverlayContainer } from '@angular/cdk/overlay';
import { CONTAINER_BREAKPOINT } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-choose-org-uc',
  templateUrl: './choose-org-uc.component.html',
  styleUrls: ['./choose-org-uc.component.scss']
})
export class ChooseOrgUcComponent implements OnInit, OnChanges, AfterViewInit {
  @Input() isChangeOrgModal: boolean = false;
  @Input() dialogRef!: any;
  @Output() orgSelected: EventEmitter<any> = new EventEmitter<any>();
  isHorizantal: boolean = true;
  // @Output() loader: EventEmitter<boolean> = new EventEmitter<boolean>();
  orgId: string = '';
  orgList: Array<any> = [];
  filteredOrgList: Array<any> = [];
  searchOrgElement = {
    placeHolder: 'Search',
    fValue: '',
    edit: { isEditable: true },
    prefixIcon: 'search',
    visibility: 3,
    '1240': {
      isVisible: true,
      valRepresentation: 11,
      theme: {
        height: '24px !important;'
      }
    }
  };
  getTokenRequest: any;
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router,
    private overlayContainer: OverlayContainer,
    private dialog: MatDialog
  ) {}
  isLoading: boolean = false;
  ngAfterViewInit(): void {
    this.isHorizantal = window.innerWidth > CONTAINER_BREAKPOINT;
  }
  searchOrg() {
    const filtered = this.orgList.filter((org) => {
      return org.title
        .toLowerCase()
        .includes(this.searchOrgElement.fValue.toLowerCase());
    });
    this.filteredOrgList = filtered;
  }
  ngOnChanges(changes: SimpleChanges) {
    // this.loader.emit(this.isLoading)
  }
  ngOnInit(): void {
    if (this.dialogRef) {
      this.dialogRef.afterClosed().subscribe((result: any) => {
        if (this.getTokenRequest) {
          this.getTokenRequest.unsubscribe();
        }
      });
    }

    const userCredentials = this.commonService.getUserCredentials();
    this.orgId = userCredentials?.orgId || '';
    let orgs = this.commonService.getOrgList();
    if (this.isChangeOrgModal) {
      const data = {
        roles_id: userCredentials.roleId,
        users_id: userCredentials.userId,
        orgs_id: userCredentials.orgId,
        collection: 'users',
        fields: {
          // nameOfOrgs: 1,
          orgs: {
            idx: 1,
            orgs_id: 1,
            query: `_id eq '${userCredentials.userId}' and orgs.users_state eq true `
          }
          // query: `_id eq '${userCredentials.userId}'`,
        }
      };
      this.isLoading = true;
      this.backendService.readv4(data).subscribe(
        (result: any) => {
          console.log('orgs list read result', result.result.data);
          if (result.result.data.orgs) {
            // orgs = result.result.data.nameOfOrgs.map((org: any) => ({
            //   title: name,
            //   orgs_id: org._id,
            //   orgs_name: org.name,
            // }));
            const orgs = result.result.data.orgs.map((org: any) => ({
              title: org?.orgs_id?.name,
              orgs_id: org?.orgs_id?._id,
              orgs_name: org?.orgs_id?.name,
              icon: 'magicAdd'
            }));
            this.orgList = orgs;
            console.log('$orgList ', this.orgList, userCredentials.orgId);
            // orgs?.forEach(
            //   (org: { orgs_id: any; orgs_name: any; }) => {
            //     const indexOf = this.orgList.findIndex(
            //       (savedOrg) => savedOrg.orgs_id == org.orgs_id,
            //     );
            //     if (indexOf == -1) {
            //       this.orgList.push({
            //         title: org.orgs_id.orgs_name,
            //         orgs_id: org.orgs_id._id,
            //         icon: 'magicAdd',
            //       });
            //     }
            //   },
            // );
            this.filteredOrgList = this.orgList || [];
          }
          this.isLoading = false;
        },
        (error: any) => {
          this.isLoading = false;
        }
      );
    }
    this.orgList = [];
    orgs?.forEach((org) => {
      const indexOf = this.orgList.findIndex(
        (savedOrg) => savedOrg.orgs_id == org.orgs_id
      );
      if (indexOf == -1) {
        this.orgList.push({
          title: org.orgs_name,
          orgs_id: org.orgs_id,
          departments_id: org.departments_id,
          icon: 'magicAdd'
        });
      }
    });

    console.log('$chooseOrg Init', orgs, this.orgList);
    this.filteredOrgList = this.orgList || [];
  }
  chooseOrg(org: any) {
    const token = this.isChangeOrgModal
      ? this.getTokenForModal()
      : this.commonService.getLoginToken();
    const type = this.isChangeOrgModal
      ? 'refreshToken'
      : this.commonService.getLoginTokenType();
    console.log(
      'Logging the orgs ',
      token,
      type,
      org.orgs_id,
      org.departments_id
    );
    if (isNotPresent(token) || token?.length == 0) {
      const dialogRef = this.dialog.open(GenericDialogModalComponent, {
        data: {
          title: 'Session Expired',
          description: 'It looks like your session expired. Please log out.',
          buttonLabel: 'Sign in Again',
          buttonIcon: ''
        }
      });

      dialogRef.afterClosed().subscribe(() => {
        localStorage.clear();
        sessionStorage.clear();
        this.router.navigate(['/login']);

        const overlayElement = this.overlayContainer.getContainerElement();
        overlayElement
          .querySelectorAll('.cdk-overlay-pane')
          .forEach((el) => (el as HTMLElement).remove());
        overlayElement
          .querySelectorAll('.cdk-overlay-backdrop')
          .forEach((el) => (el as HTMLElement).remove());
      });
    } else {
      this.commonService.clearNotFoundId();
      this.getToken(token, type, org.orgs_id);
    }
  }
  getTokenForModal(): string {
    const rememberMe = localStorage.getItem('rememberMe');
    const sessionToken = sessionStorage.getItem('refreshToken');
    const localToken = localStorage.getItem('refreshToken');

    console.log('rememberMe flag for choose Org:', rememberMe);
    console.log('localStorage accessToken:', localToken);
    console.log('sessionStorage accessToken:', sessionToken);

    if (rememberMe && rememberMe !== 'false') {
      // Use the token from localStorage
      return localToken ?? '';
    } else if (sessionToken) {
      // Use the token from sessionStorage
      return sessionToken;
    }
    // Fallback: return an empty string
    return '';
  }

  getToken(token: string, type: string, orgs_id: string) {
    const tokenData = {
      token: token,
      type: type,
      orgs_id: orgs_id
      // departments_id: departments_id,
    };
    this.isLoading = true;
    this.getTokenRequest = this.backendService.getToken(tokenData).subscribe(
      (getTokenResult: any) => {
        this.orgSelected.emit();

        this.commonService.setOrgList([]);
        const accessToken = getTokenResult.headers.get('access-token');
        const refreshToken = getTokenResult.headers.get('refresh-token');
        const workflowToken = getTokenResult.headers.get('workflow-token');

        let rememberMe =
          localStorage.getItem('rememberMe') == 'true' ? true : false;
        if (rememberMe == undefined) {
          rememberMe = true;
        }

        //if we have already logged in and we are changing org, then dont set in localstorage
        if (localStorage.getItem('orgId') != undefined) {
          rememberMe = false;
          sessionStorage.setItem('rememberMe', 'false');
        }

        this.commonService.setToken(accessToken, refreshToken);
        this.commonService.setWorkflowToken(workflowToken);

        if (
          getTokenResult.body.result &&
          getTokenResult.body.result.orgs?.length > 0
        ) {
          const orgId = getTokenResult.body.result.orgs[0].orgs_id;
          const userId = getTokenResult.body.result._id;
          const roleId = getTokenResult.body.result.orgs[0].roles_id;
          const emailId = getTokenResult.body.result.email;
          const orgName = getTokenResult.body.result.orgs[0].orgs_name;
          const userName = getTokenResult.body.result.name;

          const hasDeveloperModeAccess =
            getTokenResult.body.result.developermode;
          const hasWorkflowAccess =
            getTokenResult.body.result.hasWorkflowAccess;
          const hasMagicModeAccess = getTokenResult.body.result.magicmode;
          const rolelevel =
            getTokenResult.body.result.roleDoc.rolelevel !== undefined
              ? getTokenResult.body.result.roleDoc.rolelevel
              : 10;

          this.commonService.setDeveloperAccess(hasDeveloperModeAccess);
          this.commonService.setWorkflowAccess(hasWorkflowAccess);
          this.commonService.setMagicModeAccess(hasMagicModeAccess);
          this.commonService.setRoleLevel(rolelevel);

          const data = {
            orgId: orgId,
            userId: userId,
            roleId: roleId,
            emailId: emailId,
            orgName: orgName,
            userName: userName
          };
          this.commonService.setUserCredentials(data);
        }

        this.router
          .navigateByUrl('/loader', { skipLocationChange: true })
          .then(() => {
            this.router.navigateByUrl('/main');
          });
      },
      (error: any) => {
        this.isLoading = false;
        // console.log("jwt expiredddd", error)
        if (error.status == 419) {
          const dialogRef = this.dialog.open(GenericDialogModalComponent, {
            data: {
              title: 'Session Expired',
              description:
                'It looks like your session expired. Please log out.',
              buttonLabel: 'Sign in Again',
              buttonIcon: ''
            }
          });

          dialogRef.afterClosed().subscribe(() => {
            localStorage.clear();
            sessionStorage.clear();
            this.router.navigate(['/login']);

            const overlayElement = this.overlayContainer.getContainerElement();
            overlayElement
              .querySelectorAll('.cdk-overlay-pane')
              .forEach((el) => (el as HTMLElement).remove());
            overlayElement
              .querySelectorAll('.cdk-overlay-backdrop')
              .forEach((el) => (el as HTMLElement).remove());
          });
        } else {
          this.snackBar.openFromComponent(
            ToasterComponent,
            showAPIStatus([], error.error.message, 'chooseOrg')
          );
        }
      }
    );
  }
}
