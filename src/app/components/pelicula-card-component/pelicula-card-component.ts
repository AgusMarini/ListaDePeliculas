import { Component, input } from '@angular/core';
import { Peliculas } from '../../models/Peliculas';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pelicula-card-component',
  imports: [],
  templateUrl: './pelicula-card-component.html',
  styleUrl: './pelicula-card-component.css',
})
export class PeliculaCardComponent {
  pelicula = input.required<Peliculas>()
  private router = new Router();

   goToDetail() {
    this.router.navigate([`/peliculas/${this.pelicula().id}`]);
  }
}
