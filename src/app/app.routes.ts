import { Routes } from '@angular/router';
import { LoginComponent } from './components/login-component/login-component';
import { CargarPeliculaComponent } from './components/cargar-pelicula-component/cargar-pelicula-component';
import { ListaPeliculasComponent } from './components/lista-peliculas-component/lista-peliculas-component';
import { DetallePeliculaComponent } from './components/detalle-pelicula-component/detalle-pelicula-component';

export const routes: Routes = [
    {path:'login',component:LoginComponent},
    {path:'cargar',component:CargarPeliculaComponent},
    {path:'peliculas',component:ListaPeliculasComponent},
    {path:'peliculas/:id',component:DetallePeliculaComponent},
    {path:'**',redirectTo:'login'}
];
