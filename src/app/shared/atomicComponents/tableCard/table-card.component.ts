import { Component, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { getKeysFromViewMap, makeGridsterPolicy, newGETFormat } from 'src/app/utilities/helpers';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import GridTypeInterface from 'src/app/utilities/interfaces/gridType.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-table-card',
  templateUrl: './table-card.component.html',
  styleUrls: ['./table-card.component.scss'],
})
export class TableCardComponent {
  @Input() element!:FieldInterface;
  isElementSelectedInMagicMode:boolean = false;
  viewMap!: any;
  viewMapId:string = ''
  limitFromViewMap:number = 10;
  resourcePerPage:number = 10;
  sortInViewMap:string = '';
  activePage: number = 1;

  tableKeys: { key: string; elementType: number }[] = [];
  fieldViewIds: string[] = [];
  fieldProjection: any = {};

  gridstackPolicy:any;

  sfgData: any = {
    sfg_type: 'list', // 'list' 'group'
  };

  tableData: { [key: string]: any } = {};
  resourceId:string = '';
  viewMapSource:string = '';
  selectedSubscription: any;

  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private activatedRoute: ActivatedRoute,
    public router: Router,
  ){

  }

  ngOnInit(){

    //we need resource ID to fetch data of table
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['resourceId'] != undefined) {
        this.resourceId = params['resourceId'];
      }       
    });

    this.selectedSubscription = this.commonService
      .getSelectedElement()      
      .subscribe((elementKey: GridTypeInterface) => {
        console.log("This is a table card",elementKey);
        
        if(elementKey.key == this.element._id){
          this.isElementSelectedInMagicMode = !this.isElementSelectedInMagicMode;
        }
        else if(elementKey.key != 'addTab'){
          this.isElementSelectedInMagicMode = false
        }
      });    
  }

  ngAfterViewInit(){
    //this function calls read API
    if(this.element._id){
      //fetch saved viewMap
      this.viewMap = this.commonService.getOtherViewMaps()[this.element._id].view
      this.viewMapId = this.commonService.getOtherViewMaps()[this.element._id]._id
      this.viewMapSource = this.commonService.getOtherViewMaps()[this.element._id].source
      this.gridstackPolicy = structuredClone(this.viewMap)
      this.callReadApi();
    }
  }

  ngOnDestroy(){
    if(this.selectedSubscription) this.selectedSubscription.unsubscribe()
  }
  callReadApi(){
    if(this.viewMap){
      this.limitFromViewMap = this.viewMap.lmt || 10;
      this.resourcePerPage = this.limitFromViewMap;
      let sortFromViewMap = this.viewMap.srt;
      this.sortInViewMap = sortFromViewMap;
      const [
        fieldKeys,
        fieldViewIDs,
        tableKeys,
        tableViewIDs,
        tableProjection,
      ] = getKeysFromViewMap(this.viewMap, {}, [], [], [], {});

      let query: any = [];
      let projection = fieldKeys;
      let fieldviews_id: string[] = fieldViewIDs || [];


      this.tableKeys = tableKeys || [];
      this.fieldViewIds = fieldViewIDs || [];
      this.fieldProjection = projection;
      let limit = '',
        skip = '',
        sort = '';

      if (tableKeys !== undefined && tableKeys.length > 0) {
        console.log('tableKeystableKeystableKeys ', tableKeys);
        let tablekey = tableKeys.find((tablekey: any) => {
          console.log('tableKeystableKeystableKeys  ', tablekey);
          return tablekey.elementType == 0;
        });
        console.log('tableKeystableKeystableKeys  ', tablekey);
        skip = `${tablekey.key} skip ${
          (this.activePage - 1) * this.limitFromViewMap
        }`;

        //> update here to get skip, limit and sort from result of getView
        if (this.limitFromViewMap != undefined) {
          limit = `${tablekey.key} limit ${this.limitFromViewMap}`;
        } else {
          limit = '';
        }
        //skip = `${tableKeys[0]} skip 0`;
        if (sortFromViewMap != undefined) {
          sort = sortFromViewMap;
        } else {
          sort = '';
        }

        console.log("This is the newFieldFormat", structuredClone(projection))

        this.getViewData(query, projection, fieldviews_id, skip, limit, sort);
      }
    }
  }


  //calls the actual read API
  getViewData(
    query: any,
    projection: any,
    fieldviews_id: string[],
    skip: string,
    limit: string,
    sort: string,
  ) {
    let projectionTemp = projection;

    let newFieldFormat = newGETFormat(
      projectionTemp,
      query,
      this.tableKeys,
      '',
      skip,
      limit,
      sort,
    );

    const userCredentials = this.commonService.getUserCredentials();

    console.log("This is the newFieldFormat", structuredClone(newFieldFormat))

    this.tableKeys.forEach((tableKey) => {
      if (
        newFieldFormat[tableKey.key] &&
        newFieldFormat[tableKey.key]['query'].length <= 0
      ) {
        delete newFieldFormat[tableKey.key]['query'];
      }

      if(this.resourceId != ''){
        if(newFieldFormat[tableKey.key]['query'] == ''){
          newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.queryKey} eq '${this.resourceId}'`
        }
        else if(newFieldFormat[tableKey.key]['query'] == undefined){
          newFieldFormat[tableKey.key]['query'] = `${this.element.relation?.queryKey} eq '${this.resourceId}'`
        }
        else{
          newFieldFormat[tableKey.key]['query'] = `and ${this.element.relation?.queryKey} eq '${this.resourceId}'`
        }
      }
    });

    if (this.tableKeys.length === 1) {
      const tableKey = this.tableKeys[0].key;
      if (!!newFieldFormat.paginator && !!newFieldFormat[tableKey]) {
        newFieldFormat.paginator = { _id: 1 };
        if (newFieldFormat[tableKey].query)
          newFieldFormat.paginator.query = newFieldFormat[tableKey].query;
        if (newFieldFormat[tableKey].search)
          newFieldFormat.paginator.search = newFieldFormat[tableKey].search;
        if (newFieldFormat[tableKey].groupBy)
          newFieldFormat.paginator.groupBy = newFieldFormat[tableKey].groupBy;
      }
    }

    const data = {
      orgs_id: userCredentials.orgId,
      users_id: userCredentials.userId,
      roles_id: userCredentials.roleId,
      fields: newFieldFormat,
      fieldViews: fieldviews_id,
      collection: this.element.relation?.source,
      showHidden: false,
    };

    this.backendService.readv4(data).subscribe(
      (result: any) => {

        
        this.gridstackPolicy['header'] = structuredClone(
          this.viewMap.header,
        ) as any;
        makeGridsterPolicy(
          this.gridstackPolicy['header'],
          result.result.fields,
          result.result.fieldView,
          result.result.data,
          150, //pass deviceCount here
          this.resourcePerPage, //pass items per page hardcode 50
          this.activePage, //always first page is 1 while init
        );
         

        this.gridstackPolicy['body'] = (structuredClone(this.viewMap.body) as any);
        console.log('list view data...', structuredClone(this.viewMap.body));

        makeGridsterPolicy(
          this.gridstackPolicy['body'],
          result.result.fields,
          result.result.fieldView,
          result.result.data,
          150, //pass deviceCount here
          this.resourcePerPage, //pass items per page hardcode 50
          this.activePage, //always first page is 1 while init
          this.commonService,
          'list',
          {},
        );
        // console.log("to be added in groupby element", result);

        // this.tableKeys.forEach((tableKey) => {
        //   this.groupByElements = result.result?.data
        //     ? result.result?.data[tableKey.key]
        //     : [];
        // });
        // Object.keys(this.gridsterPolicy['body']).forEach((bd: any) => {
        //   if (!!this.gridsterPolicy['body'][bd].groupChild) {

        //     const updatedFValue = addDataToFvalue(
        //       this.gridsterPolicy['body'][bd].fValue,
        //       this.commonService,
        //       this.gridsterPolicy['body'][bd].groupChild,
        //       this.sfgData.sfg_type,
        //       this.filterObj,
        //       this.activeGroupbyPage,
        //       this.groupResourceCount,
        //     );
        //     console.log(
        //       'Updated fValue in getViewData ',
        //       updatedFValue,
        //       this.activeGroupbyPage,
        //       this.groupResourceCount,
        //     );
        //     this.gridsterPolicy['body'][bd].fValue = updatedFValue;
        //   }
        // });



      },
      (error: any) => {
        console.log('!! error from read', error);
      },
    );
  }

  //used to navigate to the magic mode of the embedded viewMap
  openEditMode(event:any){
    event.stopPropagation();
    this.router.navigate(['list'], { 
      queryParams:{
        collection:this.element.relation?.source,
        tabId:this.element._id,
        collectionId:this.viewMapSource,
        magic:true
      }
     });
  }
}
