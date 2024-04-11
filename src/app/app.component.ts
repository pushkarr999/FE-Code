import { IconRegistryService } from './../assets/icon-registry.service';
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'frontend';
  constructor(private iconRegistryService: IconRegistryService) {}
  ngOnInit() {
    this.iconRegistryService.registerIconsFromSVG();
  }
}
