import { Component, input } from '@angular/core';
import { GifListItemComponent } from "./gif-list-item/gif-list-item.component";
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'gif-list',
  imports: [GifListItemComponent],
  templateUrl: './gif-list.component.html',
})
export class GifListComponent {
  //gifs= input.required<string[]>()
  gifs = input.required<Gif[]>();
  //es lo que espera recibir de su componente padre
  //es un input obligatorio
  //es tipo Gif[]
  //es un signal (variable reactiva, se actualiza en la vista automaticamente si cambia)
}



