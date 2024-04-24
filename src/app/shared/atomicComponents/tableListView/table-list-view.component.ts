import { Component, Input } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { VAL_REPRESENTATION } from 'src/app/utilities/constants/constants';
import EnumInterface from 'src/app/utilities/interfaces/common.interface';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-table-list-view',
  templateUrl: './table-list-view.component.html',
  styleUrls: ['./table-list-view.component.scss']
})
export class TableListViewComponent {
  @Input() dataSource!: MatTableDataSource<any>;
  @Input() column: any;
  @Input() element!: FieldInterface;
  hoveredRowIndex!:number | null;
  VAL_REPRESENTATION: EnumInterface = VAL_REPRESENTATION;

  ngOnInit(){
    console.log("This is the column", this.column, this.dataSource.data)
  }
}
