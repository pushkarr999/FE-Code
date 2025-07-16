import {
  AfterViewInit,
  Component,
  Inject,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import {
  ADD_SIDEBAR_PER_VIEW,
  CONTAINER_BREAKPOINT,
} from 'src/app/utilities/constants/constants';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { FilterComponent } from '../filter/filter.component';
@Component({
  selector: 'app-change-org-modal',
  templateUrl: './change-org-modal.component.html',
  styleUrls: ['./change-org-modal.component.scss'],
})
export class ChangeOrgModalComponent {
  @ViewChild('searchBar') searchBar!: FilterComponent; //Child reference for filter component
  groupByPaginationSubscription!: Subscription;
  getSearchTextSubscription!: Subscription;
  collectionTitle!: string;
  constructor(
    private router: Router,
    private backendService: BackendService,
    private commonService: CommonService,
    public dialogRef: MatDialogRef<ChangeOrgModalComponent>,
    private activatedRoute: ActivatedRoute,

    private route: Router,

    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  displayedColumns: string[] = ['check'];

  isLoading: boolean = true;

  closeButtonPolicy: { [key: string]: any } = {
    edit: { isEditable: true },
    '1240': {
      isVisible: true,
      theme: {
        width: '22px !important',
        height: '22px !important',
        color: '#6C757D',
        '--button-background-color': '#fff',
        '--button-hover-color': '#DEE2E6',
        '--button-click-color': '#CED4DA',
      },
      valRepresentation: 2,
      fIcon: 'modalcross',
      name: '',
      visibility: 1,
      edit: { isEditable: true },
      stroke: false,
      white: true,
      elementType: 11,
    },
  };

  ngOnInit() {}

  close() {
    this.dialogRef.close();
  }
}
