import { Component, inject, signal } from '@angular/core';
import { GifListComponent } from '../../components/gif-list/gif-list.component';
import { GifService } from '../../services/gifs.service';
import { Gif } from '../../interfaces/gif.interface';

@Component({
  selector: 'app-search-page',
  imports: [GifListComponent],
  templateUrl: './search-page.component.html',
})
export default class SearchPageComponent {
  gifService = inject(GifService);  //se inyecta el servicio
  gifs = signal<Gif[]>([]);  //lo inicializamos como un arreglo vacio y como una senal


  //Metodo de busqueda de gifs
  onSearch(query: string) {    //el usuario busca algo
    this.gifService.searchGifs(query).subscribe((resp) => {    //hace el llamado al servicio que hace la peticion http, y nos subscribimos pq es una operacion asincronica, esperamos la respuesta
      this.gifs.set(resp); //res es el array de gifs, usamos .set() pq gif es un signal y con set actualizamos elsignlgif y la vista o pantalla cambia, se actualiza
    });
  }
}
