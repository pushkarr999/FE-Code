import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-toggle',
  templateUrl: './toggle.component.html',
  styleUrls: ['./toggle.component.scss'],
})
export class ToggleComponent {
  @Input() element = {
    fKey: 'checkbox' + Math.random(),
    fLabel: 'Check Me!',
    desc: 'Check',
    fValue: true,
    canEdit: true,
  };
}
