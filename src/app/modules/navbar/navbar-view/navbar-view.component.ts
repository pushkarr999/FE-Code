import { Component } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { BackendService } from 'src/app/core/commonServices/backend.service';
@Component({
  selector: 'app-navbar-view',
  templateUrl: './navbar-view.component.html',
  styleUrls: ['./navbar-view.component.scss'],
})
export class NavbarViewComponent {
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
  ) {}

  navbarPolicy!: any;
  // { [key: string]: { [key: string]: FieldInterface; }; }
  viewMap!: ViewMapInterface;
  ngOnInit() {
    this.commonService.getNavbarPolicyListener().subscribe((data) => {
      console.log('DATA ', data);
      this.navbarPolicy = data;
    });
    // this.setNavbarViewMap('00000004');
    this.commonService.getNavbarViewMapSubscription().subscribe((data: any) => {
      console.log('VIEWMAP in NAVBARVIEW ', data);

      this.viewMap = data.view;
    });
  }
  // setNavbarViewMap(_id: string){
  //   const data = {
  //     orgs_id: '00000002',
  //       departments_id: '00000001',
  //       users_id: '00000001',
  //       roles_id: '00000001',
  //       resource_id: [_id],
  //       fields: {
  //         projection: {},
  //         query: [],
  //         fieldViews: [],
  //       },
  //       collection: 'viewmaps',
  //   };
  //   this.backendService.read(data).subscribe(
  //     (result:any)=>{
  //       console.log('read response',result);
  //       this.viewMap=result.result.data.view;
  //       this.commonService.setNavbarViewMap(result.result.data);

  //     }
  //   )
  // }
  // this.commonService.setNavbarViewMap(this.viewMap).subscribe((data)=>{
  //   console.log("CompleteViewMap",data);
  //   this.viewMap=data;
  // })
}
