import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { showAPIStatus } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-choose-org-uc',
  templateUrl: './choose-org-uc.component.html',
  styleUrls: ['./choose-org-uc.component.scss'],
})
export class ChooseOrgUcComponent implements OnInit, OnChanges {
  @Input() isChangeOrgModal: boolean = false;
  @Output() orgSelected: EventEmitter<any> = new EventEmitter<any>();
  // @Output() loader: EventEmitter<boolean> = new EventEmitter<boolean>();
  orgList: Array<any> = [
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
    {
      title: 'Org 1',
      icon: 'delete',
    },
    {
      title: 'Org 2',
      icon: 'magicAdd',
    },
  ];
  filteredOrgList: Array<any> = [];
  searchOrgElement = {
    placeHolder: 'Search',
    fValue: '',
    canEdit: true,
    prefixIcon: 'search',
    visibility: 3,
    '1240': {
      valRepresentation: 11,
    },
  };
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}
  isLoading: boolean = false;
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
    let orgs = this.commonService.getOrgList();
    if (this.isChangeOrgModal) {
      const userCredentials = this.commonService.getUserCredentials();
      const data = {
        roles_id: userCredentials.roleId,
        users_id: userCredentials.userId,
        orgs_id: userCredentials.orgId,
        collection: 'users',
        fields: {
          nameOfOrgs: 1,
          orgs: 1,
          query: `_id eq '${userCredentials.userId}'`,
        },
      };
      this.isLoading = true;
      this.backendService.readv4(data).subscribe((result: any) => {
        console.log('orgs list read result', result.result.data);
        if (result.result.data.nameOfOrgs) {
          // orgs = result.result.data.nameOfOrgs.map((org: any) => ({
          //   title: name,
          //   orgs_id: org._id,
          //   orgs_name: org.name,
          // }));
          const orgs = result.result.data.nameOfOrgs
            .filter((org: any) =>
              result.result.data.orgs.some(
                (user: any) => user.orgs_id === org._id && user.users_state,
              ),
            )
            .map((org: any) => ({
              title: org.name,
              orgs_id: org._id,
              orgs_name: org.name,
            }));

          orgs?.forEach(
            (org: { orgs_id: any; orgs_name: any; departments_id: any }) => {
              const indexOf = this.orgList.findIndex(
                (savedOrg) => savedOrg.orgs_id == org.orgs_id,
              );
              if (indexOf == -1) {
                this.orgList.push({
                  title: org.orgs_name,
                  orgs_id: org.orgs_id,
                  departments_id: org.departments_id,
                  icon: 'magicAdd',
                });
              }
            },
          );
        }
        this.isLoading = false;
      });
    }
    this.orgList = [];
    orgs?.forEach((org) => {
      const indexOf = this.orgList.findIndex(
        (savedOrg) => savedOrg.orgs_id == org.orgs_id,
      );
      if (indexOf == -1) {
        this.orgList.push({
          title: org.orgs_name,
          orgs_id: org.orgs_id,
          departments_id: org.departments_id,
          icon: 'magicAdd',
        });
      }
    });

    console.log('$chooseOrg Init', orgs, this.orgList);
    this.filteredOrgList = this.orgList || [];
  }
  chooseOrg(org: any) {
    this.orgSelected.emit(org);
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
      org.departments_id,
    );
    this.getToken(token, type, org.orgs_id);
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
      orgs_id: orgs_id,
      // departments_id: departments_id,
    };
    this.backendService.getToken(tokenData).subscribe(
      (getTokenResult: any) => {
        this.commonService.setOrgList([]);
        const accessToken = getTokenResult.headers.get('access-token');
        const refreshToken = getTokenResult.headers.get('refresh-token');
        const workflowToken = getTokenResult.headers.get('workflow-token');

        let rememberMe =
          localStorage.getItem('rememberMe') == 'true' ? true : false;
        if (rememberMe == undefined) {
          rememberMe = true;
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
          const orgName = getTokenResult.body.result.orgs[0].orgs_name
          const userName = getTokenResult.body.result.orgs.name;
          const data = {
            orgId: orgId,
            userId: userId,
            roleId: roleId,
            emailId: emailId,
            orgName: orgName,
            userName: userName,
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
        this.snackBar.openFromComponent(
          ToasterComponent,
          showAPIStatus([], error.error.message, 'chooseOrg'),
        );
      },
    );
  }
}
