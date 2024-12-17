import { ChangeDetectorRef } from '@angular/core';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatSelectChange } from '@angular/material/select';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-magic-dropdown',
  templateUrl: './magic-dropdown.component.html',
  styleUrls: ['./magic-dropdown.component.scss'],
})
export class MagicDropdownComponent implements OnChanges {
  constructor(
    private cdr: ChangeDetectorRef,
    private commonService: CommonService,
    private activatedRoute: ActivatedRoute,
    private backendService: BackendService,
    private router: Router,
  ) {}

  queryParamsSubscription!: Subscription;

  @Input() element!: FieldInterface;
  @Output() selectEmitter: EventEmitter<any> = new EventEmitter();
  collection!: string;
  isLoading: boolean = false;
  isEmpty: boolean = false;

  ngOnInit() {
    console.log(
      'property property of accordion ',
      structuredClone(this.element),
    );
    if (
      this.element.key == 'saveSearch' &&
      this.element.valueOptions?.length == 0
    ) {
      this.isLoading = true;
    }

    this.queryParamsSubscription = this.activatedRoute.queryParams.subscribe(
      (params) => {
        if (params['collection'] != undefined) {
          this.collection = params['collection'];
        }
      },
    );

    // !TEMPORARILY DISABLING DEFAULTVIEW DROPDOWN
    if (this.element.key?.includes('defaultView')) {
      this.element.canEdit = false;
    }

    if (this.element.elementType == 8) {
      this.element['isMultiSelect'] = true;
    } else {
      this.element['isMultiSelect'] = false;
    }
    if (this.element.fValue) {
      // ! need for this is in expression builder
      // this.selectEmitter.emit({
      //   value: this.element.fValue,
      // });
      // this.element.fValue='1'
    }
    console.log('property property  ', structuredClone(this.element));
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['element']) {
      console.log('changes in magic dropdown', this.element);
      this.cdr.detectChanges(); // Ensure changes are reflected
    }
  }

  changeViewType() {
    console.log('viewType changed..');
  }
  selectionChange(event: MatSelectChange) {
    console.log('selection change ', event, this.selectEmitter);
    this.selectEmitter.emit(event);
  }

  callApi() {
    console.log('saveSearchout', this.element);
    if (
      this.element.key == 'saveSearch' &&
      this.element.valueOptions?.length == 0 &&
      this.isEmpty != true
    ) {
      console.log('saveSearchinside');
      const userCredentials = this.commonService.getUserCredentials();
      const apitInput = {
        orgs_id: userCredentials.orgId,
        users_id: userCredentials.userId,
        roles_id: userCredentials.roleId,
        fields: {
          listTable: {
            _id: 1,
            name: 1,
            sort: '_id sort 1',
            // query: "state eq 0 and _id ne '00000000'",
            query: `dbConfig.source eq '${this.collection}' and state eq 0 and fType eq 13`,
            // query: ``,
          },
          query: '',
        },
        collection: 'fields',
      };

      this.backendService.readv4(apitInput).subscribe(
        (result: any) => {
          console.log('result of GetSavedSearch ', result);
          const options: any[] = [
            //   { key: '00000000', label: 'Generic View Map' },
          ];
          if (result?.result?.data?.listTable) {
            result.result.data.listTable.forEach((value: any) => {
              options.push({
                key: value._id,
                label: value.name,
              });
            });
          }
          if (result?.result?.data?.listTable == null || options.length == 0) {
            this.isEmpty = true;
          }
          console.log('property property ', options);
          this.element.valueOptions = options;
          this.isLoading = false;
        },
        (err: any) => {
          console.error('Error in GetSavedSearch ', err);
        },
      );
    }
  }
}
