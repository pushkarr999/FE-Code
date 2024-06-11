import { Component, Input } from '@angular/core';
import FieldInterface from 'src/app/utilities/interfaces/field.interface';

@Component({
  selector: 'app-magic-cards',
  templateUrl: './magic-cards.component.html',
  styleUrls: ['./magic-cards.component.scss'],
})
export class MagicCardsComponent {
  @Input() element!: {
    icon: string;
    disabled: boolean;
    data: any;
    label: string;
  };
  onDragStart(event: any, item: FieldInterface) {
    if (item['action'] == undefined) item['action'] = 'create';
    // item['gridKey'] = this.gridKey;
    event?.dataTransfer.setData('application/json', JSON.stringify(item));
    event.dataTransfer.dropEffect = 'move';
    console.log('drag started', item, event);
  }
}
