import { Component, input } from '@angular/core';

@Component({
  selector: 'gif-list-item',
  imports: [],
  templateUrl: './gif-list-item.component.html',
})
export class GifListItemComponent {
  //RECIBIMOS EL imageUrl: string; input

  //es un input signal
  imageUrl = input.required<string>();
}
