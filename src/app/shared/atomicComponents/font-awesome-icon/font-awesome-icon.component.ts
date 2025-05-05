import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-font-awesome-icon',
  templateUrl: './font-awesome-icon.component.html',
  styleUrls: ['./font-awesome-icon.component.scss'],
})
export class FontAwesomeIconComponent implements OnInit, OnChanges {
  // fValue!: string;
  @Input() element!: FieldInterface;
  parsedFvalue!: string;
  ngOnInit() {
    // console.log('Font Awesome Icon Component', this.element);
    if (this.element['1240'].fValue) {
      this.parsedFvalue = 'fa-' + this.element['1240'].fValue;
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    console.log('$cahnged in font-awesome');
    if (this.element['1240'].fValue) {
      this.parsedFvalue = 'fa-' + this.element['1240'].fValue;
    }
  }
}
