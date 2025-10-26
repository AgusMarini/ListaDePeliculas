import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PeliculaService } from '../../services/pelicula-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cargar-pelicula-component',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './cargar-pelicula-component.html',
  styleUrl: './cargar-pelicula-component.css',
})
export class CargarPeliculaComponent {
  private fb = inject(NonNullableFormBuilder);
  private service = inject(PeliculaService);
  private router = inject(Router);

  form = this.fb.group({
    title:['',[Validators.required,Validators.minLength(3)]],
    description:['',[Validators.required]],
    duration: [0,[Validators.required,Validators.min(30),Validators.max(300)]]
  })
 submit() {
  if (this.form.valid) {
    const nuevaPelicula = this.form.getRawValue(); 
    this.service.create(nuevaPelicula).subscribe({
      next: () => {
        this.router.navigate(['/peliculas']);
      },
      error: (err) => console.error(err)
    });
  }
}

}
