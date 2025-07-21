import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';
// import { LISTVIEW } from 'src/app/utilities/constants/headerConstants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-ui-view',
  templateUrl: './ui-view.component.html',
  styleUrls: ['./ui-view.component.scss'],
})
export class UiViewComponent implements OnChanges {
  @Input() gridsterPolicy: { [key: string]: FieldInterface & any } = {};
  @Input() sourceFieldView!: any;
  @Input() gridTemplate!: string;
  @Input() viewType!: number;

  activatedRouteSubscription!: any;

  titleField: FieldInterface = {};
  addButton: FieldInterface = {};
  actionButton: FieldInterface = {};
  toggleButton: FieldInterface = {};
  saveButton: FieldInterface = {};
  secondaryButton: FieldInterface = {};
  goToDetailPage: FieldInterface = {};
  searchBoxField: (FieldInterface & { page_type: string }) | any = {
    page_type: '',
  };

  paginatorField: (FieldInterface & { page_type: string }) | any = {};
  collection: string | undefined;
  constructor(
    private activatedRoute: ActivatedRoute,
    private commonService: CommonService,
  ) {}
  ngOnInit() {
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
          this.makeElements();

          console.log(
            ' $UiViewComponent ',
            this.gridsterPolicy,
            // this.apiData,
            // this.activePage
          );
        }
      },
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    this.makeElements();
  }
  makeElements() {
    const modalFields = this.commonService.getNavbarFieldsData();
    const selectedModal = modalFields.find((field: FieldInterface) => {
      return field.key == this.collection;
    });
    const collectionName = selectedModal?.name;
    const policyKeys = Object.keys(this.gridsterPolicy);
    const importCollection = ['devicetypes', 'widgettypes', 'reporttypes'];

    policyKeys.forEach((fieldId: string) => {
      let field: FieldInterface = this.gridsterPolicy[fieldId];
      console.log(
        '$UIVIEWCOMPONENT ',
        field.key,
        field,
        collectionName,
        fieldId,
      );
      if (field.key == 'textTitle' || field.key == 'name') {
        field.name = collectionName;
        field['1240'].name = collectionName;
        this.titleField = field;
        // field['1240'].name = collectionName;
      } else if (field.key?.includes('searchBox')) {
        this.searchBoxField = field;
      } else if (field.key?.includes('paginator')) {
        this.paginatorField = field;
      } else if (field.key?.includes('add')) {
        this.addButton = field;
      } else if (field.key?.includes('actionButton')) {
        this.actionButton = field;
      } else if (field.key == 'toggleEditMode') {
        this.toggleButton = field;
      } else if (field.key == 'saveDashboard' || field.key == 'save') {
        this.saveButton = field;
      } else if (field.key == 'changePassword') {
        const qParams = this.activatedRoute.snapshot.queryParams;

        const userCreds = this.commonService.getUserCredentials();
        console.log('changePassword ', qParams, userCreds);
        this.secondaryButton = field;
        this.secondaryButton[1240].isVisible =
          qParams['resourceId'] == userCreds.userId;
      } else if (
        field.key == 'export' ||
        (field.key == 'fetch' &&
          collectionName &&
          importCollection?.includes(selectedModal?.key as any)) ||
        field.key == 'publishAsset'
      ) {
        this.secondaryButton = field;
      } else if (field.key == 'navigatetoDetail') {
        this.goToDetailPage = field;
      }
      this.gridsterPolicy[fieldId] = field;
    });
    console.log(
      '$UiViewComponent ',
      this.gridsterPolicy,
      this.saveButton,
      collectionName,
      selectedModal,
    );
  }
}
