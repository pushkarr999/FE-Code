import {
  Component,
  Input,
  OnDestroy,
  OnInit,
  ViewEncapsulation,
} from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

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
    private route: ActivatedRoute
  ) {}
  @Input() element!: FieldInterface;
  @Input() completeElement!: FieldInterface;
  isMagicModeEnabled: boolean = false;

  magicModeToggleSubscription!: Subscription;

  ngOnDestroy(): void {
    if (this.magicModeToggleSubscription)
      this.magicModeToggleSubscription.unsubscribe();
  }
  ngOnInit() {
    this.completeElement.fValue = false;
    console.log(
      'custom checkbox init...',
      structuredClone(this.element),
      structuredClone(this.completeElement)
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
    if (event.target) {
      this.completeElement.fValue = event.target.checked;
    }

    console.log(
      'custom checkbox init...',
      structuredClone(this.element),
      structuredClone(this.completeElement),
      event
    );

    this.commonService.updateCheckBoxListener(this.completeElement);
    console.log(
      'checked...',
      structuredClone(this.element),
      structuredClone(this.completeElement)
    );
  }
  deleteClicked() {
    if (this.isMagicModeEnabled) return false;
    else return true;
  }
}
