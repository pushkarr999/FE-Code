import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-table-group-by',
  templateUrl: './table-group-by.component.html',
  styleUrls: ['./table-group-by.component.scss'],
})
export class TableGroupByComponent {
  // @Input() dataSource!: MatTableDataSource<any>;
  @Input() dataSource!: any;
  @Input() column: any;
  @Input() type!: string;

  @Input() columnWidth!: number;
  @Input() groupId!: number;
  dynamicHeight: number = 500;
  @Input() element!: FieldInterface;

  @Output() panelOpenedEvent = new EventEmitter<any>();
  @Output() panelClosedEvent = new EventEmitter<any>();

  ngOnInit() {
    this.dynamicHeight = this.dataSource.data.length * 52;
  }

  panelOpened(group: any) {
    this.panelOpenedEvent.emit(group);
  }

  panelClosed(group: any) {
    this.panelClosedEvent.emit(group);
  }

  callCta(element: any) {}
}
