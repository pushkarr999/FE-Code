import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-accordions',
  templateUrl: './magic-accordions.component.html',
  styleUrls: ['./magic-accordions.component.scss'],
})
export class MagicAccordionsComponent implements OnInit, OnChanges {
  @Input() label!: string;
  @Input() existingFieldList!: any[];
  @Input() element!: any;

  filteredList!: any[];
  searchText!: string;
  searchField: FieldInterface = {
    placeholder: 'Search',
    canEdit: true,
    fIcon: 'search',
  };
  ngOnInit(): void {
    console.log('ACCORDION ELEMENT ', structuredClone(this.element));

    this.filteredList = structuredClone(this.existingFieldList);
  }
  ngOnChanges(changes: SimpleChanges): void {
    console.log(' ACCORDION ON CHANGE ', this.existingFieldList);
    this.filteredList = structuredClone(this.existingFieldList);
  }

  onChange(event: any) {
    this.filteredList = structuredClone(this.existingFieldList);

    this.searchText = (event?.target?.value).toLowerCase();
    console.log('FILTERING EXISTING FIELDS', event);
    const tempList = this.filteredList.filter((field) => {
      // console.log(
      //   'FILTERING EXISTING FIELDS ',
      //   field.label.toLowerCase(),
      //   this.searchText.toLowerCase(),
      //   field.label.toLowerCase().includes(this.searchText.toLowerCase())
      // );
      return field.label.toLowerCase().includes(this.searchText.toLowerCase());
    });
    this.filteredList = tempList;
  }
}
