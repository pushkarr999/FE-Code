import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  Input,
  ViewChild,
  ElementRef,
} from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-caroursel',
  templateUrl: './image-caroursel.component.html',
  styleUrls: ['./image-caroursel.component.scss'],
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  imports: [CommonModule],
})
export class ImageCarourselComponent {
  @Input() element: any;
}
