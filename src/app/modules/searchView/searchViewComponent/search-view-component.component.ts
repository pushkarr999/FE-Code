import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import { BackendService } from 'src/app/core/commonServices/backend.service';
import { CommonService } from 'src/app/core/commonServices/common.service';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import ViewMapInterface from 'src/app/utilities/interfaces/viewMap.interface';

@Component({
  selector: 'app-search-view-component',
  templateUrl: './search-view-component.component.html',
  styleUrls: ['./search-view-component.component.scss'],
})
export class SearchViewComponent {
  constructor(
    private commonService: CommonService,
    private backendService: BackendService,
    private snackBar: MatSnackBar,
    private activatedRoute: ActivatedRoute,
    private route: Router,
  ) {}
  isMagicModeEnabled: boolean = false;
  viewMap!: ViewMapInterface;
  viewMapId: string = '';

  ngOnInit() {
    // this.collection = this.route;
    if (this.route.url.includes('magic=true')) {
      this.isMagicModeEnabled = true;
    }
    this.activatedRoute.queryParams.subscribe((params) => {
      if (params['collection'] != undefined) {
        // this.collection = params['collection'];
      }
    });

    this.commonService
      .getMagicModeToggle()
      .subscribe((element: { [key: string]: string | boolean }) => {
        if (typeof element['isMagicEnabled'] == 'boolean')
          this.isMagicModeEnabled = element['isMagicEnabled'];
      });

    this.commonService.getPageListener().subscribe((page: number) => {
      // this.isMagicModeEnabled = false;
      // setTimeout(() => {
      //   this.isMagicModeEnabled = true;
      // }, 200);
    });
  }
}
