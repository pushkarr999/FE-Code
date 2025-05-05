import { DOCUMENT } from '@angular/common';
import { Component, Inject, HostListener } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-full-screen',
  templateUrl: './full-screen.component.html',
  styleUrls: ['./full-screen.component.scss'],
})
export class FullScreenComponent {
  widgetCardFields: any;
  dashBoardViewMap: any;
  viewMap: any;
  isEmpty!: boolean;
  gridOptions: any;
  elem!: any;
  constructor(
    private dialogRef: MatDialogRef<FullScreenComponent>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any,
    @Inject(DOCUMENT) private document: any,
  ) {}

  ngOnInit() {
    console.log('Getting dialogData ', this.dialogData);
    this.widgetCardFields = this.dialogData.widgetCardFields;
    this.dashBoardViewMap = structuredClone(this.dialogData.dashboardViewMap);
    this.viewMap = this.dialogData.viewMap;
    this.gridOptions = this.dialogData.gridOptions;
    this.isEmpty = this.dialogData.isEmpty;
    Object.keys(this.dashBoardViewMap.view.body).forEach((bodyId) => {
      if (this.dashBoardViewMap.view.body[bodyId].key === 'canvas') {
        this.dashBoardViewMap.view.body[bodyId].key =
          `${this.dashBoardViewMap.view.body[bodyId].key}fullScreen`;
        if (this.dashBoardViewMap.view.body[bodyId].childs) {
          Object.keys(this.dashBoardViewMap.view.body[bodyId].childs).forEach(
            (bodyChildId) => {
              this.dashBoardViewMap.view.body[bodyId]['childs'][
                bodyChildId
              ].key =
                `${this.dashBoardViewMap.view.body[bodyId]['childs'][bodyChildId].key}fullScreen`;
            },
          );
        }
      }
    });
  }

  ngOnDestory() {
    console.log('Calling ngOnDestory in fullScreen');
  }

  @HostListener('document:keydown.escape', ['$event'])
  onEsc(event: KeyboardEvent) {
    this.destroyDialog();
  }

  destroyDialog() {
    this.dialogRef.close(); // Close the dialog
  }
}
