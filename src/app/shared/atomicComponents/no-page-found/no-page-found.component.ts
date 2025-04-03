import { Component } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-no-page-found',
  templateUrl: './no-page-found.component.html',
  styleUrls: ['./no-page-found.component.scss'],
})
export class NoPageFoundComponent {
  correctButton: FieldInterface = {
    name: 'Go to correct url',
    key: 'naviagateButton',
    '1240': {
      valRepresentation: 2,
      theme: { color: '#326EE9', border: '1px solid #326EE9' },
    },
  };
}
