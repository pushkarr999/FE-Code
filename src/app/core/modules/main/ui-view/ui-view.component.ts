import { Component, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-ui-view',
  templateUrl: './ui-view.component.html',
  styleUrls: ['./ui-view.component.scss'],
})
export class UiViewComponent {
  @Input() gridsterPolicy: { [key: string]: FieldInterface } = {};
  @Input() sourceFieldView!: any;
  activatedRouteSubscription!: any;

  titleField: FieldInterface = {
    '1240': {
      visibility: 1,
      theme: {
        'font-weight': '500 !important',
        'line-height': '20.8px !important',
        color: '#212529 !important',
        'margin-right': '1.5rem !important',
        'margin-left': '1.5rem !important',
      },
      isVisible: true,
    },
    key: 'textTitle',
    fieldviews_id: '00022242',
    _id: '00023355',
    name: 'Dashboards ',
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
  };

  searchBoxField: FieldInterface & { page_type: string } = {
    page_type: '',
    '1240': {
      visibility: 1,
      theme: {
        'background-color': 'blue',
      },

      fIcon: 'filter',
    },

    fIcon: 'filter',
    visible: {
      isVisible: true,
      condition: {
        dependentField: [],
        expr: '',
      },
    },
  };

  paginatorField: FieldInterface & { page_type: string } = {
    '1240': {
      visibility: 1,

      isVisible: true,
      itemCount: 150,
      itemPerPage: 50,
      pageNumber: 1,
      fValue: 3,

      tempfValue: 3,
      edit: {
        isEditable: false,
        condition: {
          dependentField: [],
          expr: '',
        },
      },
    },
    page_type: '',
    tempfValue: 3,
    fValue: 3,
    itemCount: 150,
    itemPerPage: 50,
    pageNumber: 1,
  };
  constructor(
    private activatedRoute: ActivatedRoute,
    private commonService: CommonService
  ) {}
  ngOnInit() {
    this.activatedRouteSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          const modalFields = this.commonService.getNavbarFieldsData();
          const selectedModal = modalFields.find((field: FieldInterface) => {
            return field.key == params['collection'];
          });
          console.log(
            '$UIVIEWCOMPONENT',
            params['collection'],

            modalFields,
            selectedModal
          );
          const collectionName = selectedModal?.name;

          this.titleField.name = collectionName;
          this.titleField['1240'].name = collectionName;
        }
      }
    );
    console.log('$UiViewComponent ', this.gridsterPolicy);
  }
}
