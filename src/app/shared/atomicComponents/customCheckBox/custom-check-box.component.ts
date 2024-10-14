import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewEncapsulation,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { DeleteFilterModalComponent } from '../deleteFilterModal/delete-filter-modal.component';
import { VISIBILITY_ENUM } from 'src/app/utilities/constants/constants';

@Component({
  selector: 'app-custom-check-box',
  templateUrl: './custom-check-box.component.html',
  styleUrls: ['./custom-check-box.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class CustomCheckBoxComponent implements OnInit, OnDestroy {
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private route: ActivatedRoute,
    private dialog: MatDialog,
  ) {}
  @Input() element!: FieldInterface;
  @Input() completeElement!: FieldInterface;
  @Input() section!: any;
  VISIBILITY_ENUM = VISIBILITY_ENUM;
  // @Input() isMagicModeEnabled!: boolean;
  isMagicModeEnabled: boolean = false;
  magicModeToggleSubscription!: Subscription;

  ngOnDestroy(): void {
    if (this.magicModeToggleSubscription)
      this.magicModeToggleSubscription.unsubscribe();
  }

  // sectionKey = this.section.key;
  ngOnInit() {
    this.completeElement.fValue = false;
    console.log(
      'custom checkbox init...',
      structuredClone(this.element),
      structuredClone(this.completeElement),
    );
    this.route.queryParams.subscribe((params) => {
      if (params['magic'] != undefined) {
        this.isMagicModeEnabled = params['magic'];
      }
    });
    this.magicModeToggleSubscription = this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        console.log('isMagicMode ', element);
        if (typeof element['isMagicEnabled'] == 'boolean') {
          this.isMagicModeEnabled = element['isMagicEnabled'];
        }
      });
  }

  selectedElement(event: any) {
    if (
      this.isMagicModeEnabled ||
      (!this.isMagicModeEnabled && !this.completeElement.canEdit)
    ) {
      return true;
    }
    if (event.target) {
      this.completeElement.fValue =
        event.target.checked || !this.completeElement.fValue;
    }

    let obj = {
      element: this.completeElement,
      sectionKey: this.section.key,
    };

    this.commonService.updateCheckBoxListener(obj);
    console.log(
      'checked...',
      structuredClone(this.element),
      structuredClone(this.completeElement),
    );
    return true;
  }
  deleteClicked() {
    console.log('delete clicked...', this.completeElement);
    if (!this.isMagicModeEnabled) {
      const deleteDialog = this.dialog.open(DeleteFilterModalComponent, {
        height: '10rem',
        width: '25rem',
        data: this.completeElement,
      });

      deleteDialog.afterClosed().subscribe((result: any) => {
        if (!!result && result.action === 'delete') {
          console.log(
            'query to be deleted...',
            structuredClone(result.element),
          );
          this.commonService.updateDeleteFilterListener(result.element);
        }
      });
    }
  }
}
