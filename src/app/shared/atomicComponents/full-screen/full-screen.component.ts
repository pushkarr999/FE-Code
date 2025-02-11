import { Component, Inject, HostListener } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-full-screen',
  templateUrl: './full-screen.component.html',
  styleUrls: ['./full-screen.component.scss']
})
export class FullScreenComponent {
  
  widgetCardFields: any
  dashBoardViewMap: any
  viewMap: any
  isEmpty!: boolean
  gridOptions: any
  
  constructor(
    private dialogRef: MatDialogRef<FullScreenComponent>,
    @Inject(MAT_DIALOG_DATA) public dialogData: any
  ){}
  
  ngOnInit(){
    console.log("Getting dialogData ", this.dialogData)
    Object.keys(this.dialogData.dashboardViewMap.view.body).forEach((bodyId) => {
      if(this.dialogData.dashboardViewMap.view.body[bodyId].key === 'canvas'){
        this.dialogData.dashboardViewMap.view.body[bodyId].key = `${this.dialogData.dashboardViewMap.view.body[bodyId].key}fullScreen`
      }
    })
    this.widgetCardFields = this.dialogData.widgetCardFields
    this.dashBoardViewMap = this.dialogData.dashboardViewMap
    this.viewMap = this.dialogData.viewMap
    this.gridOptions = this.dialogData.gridOptions
    this.isEmpty = this.dialogData.isEmpty
  }
  
  ngOnDestory(){
    console.log("Calling ngOnDestory in fullScreen")
  }
  
  @HostListener('document:keydown.escape', ['$event'])
  onEsc(event: KeyboardEvent) {
    this.destroyDialog();
  }

  destroyDialog() {
    this.dialogRef.close(); // Close the dialog
  }

}
