import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss'],
})
export class LoaderComponent {
  @Input() type: string = 'user';
  navbarBodyLoader = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  navbarBodyColumns = [0, 1, 2];
  searchViewBody = [0, 1, 2, 3, 4, 5, 6];
}
