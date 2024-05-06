import { Component, Input } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-table-group-by',
  templateUrl: './table-group-by.component.html',
  styleUrls: ['./table-group-by.component.scss']
})
export class TableGroupByComponent {
  @Input() dataSource!: MatTableDataSource<any>;
  @Input() column: any;
  @Input() type!: string;

  @Input() columnWidth!: number;
  @Input() groupId!: number;
  dynamicHeight: number = 500;
  @Input() element!: FieldInterface;

  ngOnInit(){
    console.log("Group By Found",this.dataSource.data, this.element);
    this.dynamicHeight = this.dataSource.data.length * 52;
    console.log("Dynamic Height",this.dynamicHeight,this.dataSource.data)
  }

  callCta(element: any){
    console.log("element",element)
  }
}
