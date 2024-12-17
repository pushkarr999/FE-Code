import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ToasterComponent } from 'src/app/shared/atomicComponents/toaster/toaster.component';
import { showAPIStatus } from 'src/app/utilities/helpers';

@Component({
  selector: 'app-choose-org',
  templateUrl: './choose-org.component.html',
  styleUrls: ['./choose-org.component.scss'],
})
export class ChooseOrgComponent implements OnInit {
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
    placeholder: 'Search',
    fValue: '',
    canEdit: true,
    prefixIcon: 'search',
  };
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private router: Router,
  ) {}
  searchOrg() {
    console.log('searchOrgElement ', this.searchOrgElement);
    const filtered = this.orgList.filter((org) => {
      return org.title
        .toLowerCase()
        .includes(this.searchOrgElement.fValue.toLowerCase());
    });
    this.filteredOrgList = filtered;
  }
  ngOnInit(): void {
    const orgs = this.commonService.getOrgList();
    console.log('ORGLIST', structuredClone(orgs));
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

    this.filteredOrgList = this.orgList || [];
  }
  chooseOrg(org: any) {
    console.log('CHOOSE ORG: ', org);
    const token = this.commonService.getLoginToken();
    const type = this.commonService.getLoginTokenType();
    console.log('CHOOSE ORG: ', token, type);

    this.getToken(token, type, org.orgs_id, org.departments_id);
  }
  getToken(
    token: string,
    type: string,
    orgs_id: string,
    departments_id: string,
  ) {
    const tokenData = {
      token: token,
      type: type,
      orgs_id: orgs_id,
      // departments_id: departments_id,
    };
    this.backendService.getToken(tokenData).subscribe(
      (getTokenResult: any) => {
        this.commonService.setOrgList([]);

        console.log('!! getTokenResult', getTokenResult);
        // console.log('!! rememberMe', this.rememberMeElement.fValue);
        const accessToken = getTokenResult.headers.get('access-token');
        const refreshToken = getTokenResult.headers.get('refresh-token');
        const workflowToken = getTokenResult.headers.get('workflow-token');

        let rememberMe = this.commonService.getRememberMe();
        if (rememberMe == undefined) {
          rememberMe = true;
        }
        this.commonService.setToken(accessToken, refreshToken, rememberMe);
        this.commonService.setWorkflowToken(workflowToken);

        if (
          getTokenResult.body.result &&
          getTokenResult.body.result.orgs?.length > 0
        ) {
          const orgId = getTokenResult.body.result.orgs[0].orgs_id;
          const userId = getTokenResult.body.result._id;
          const roleId = getTokenResult.body.result.orgs[0].roles_id;
          const emailId = getTokenResult.body.result.email;
          const data = {
            orgId: orgId,
            userId: userId,
            roleId: roleId,
            emailId: emailId,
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
