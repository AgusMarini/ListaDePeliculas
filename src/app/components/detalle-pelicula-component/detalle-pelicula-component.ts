import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PeliculaService } from '../../services/pelicula-service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-detalle-pelicula-component',
  imports: [],
  templateUrl: './detalle-pelicula-component.html',
  styleUrl: './detalle-pelicula-component.css',
})
export class DetallePeliculaComponent {
private route = inject(ActivatedRoute);
private service = inject(PeliculaService);

pelicula = toSignal(
  this.service.getById(this.route.snapshot.paramMap.get('id')!)
)
}
