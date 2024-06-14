import { Component, Input, OnInit } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-textarea',
  templateUrl: './magic-textarea.component.html',
  styleUrls: ['./magic-textarea.component.scss'],
})
export class MagicTextareaComponent implements OnInit {
  @Input() element!: FieldInterface;
  ngOnInit(): void {
    this.element.fValue = JSON.stringify(this.element.fValue);
  }
}
