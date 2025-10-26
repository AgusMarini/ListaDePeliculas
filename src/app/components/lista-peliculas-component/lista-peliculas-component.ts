import { Component, inject } from '@angular/core';
import { PeliculaService } from '../../services/pelicula-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { PeliculaCardComponent } from '../pelicula-card-component/pelicula-card-component';

@Component({
  selector: 'app-lista-peliculas-component',
  standalone:true,
  imports: [PeliculaCardComponent],
  templateUrl: './lista-peliculas-component.html',
  styleUrl: './lista-peliculas-component.css',
})
export class ListaPeliculasComponent {
  private service = inject(PeliculaService)
    peliculas= toSignal(this.service.getAll(),{initialValue:[]})
}
