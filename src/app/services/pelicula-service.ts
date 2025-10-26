import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Peliculas } from '../models/Peliculas';

@Injectable({
  providedIn: 'root'
})
export class PeliculaService {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:3000/movies';

  getAll():Observable<Peliculas[]>{
    return this.http.get<Peliculas[]>(this.baseUrl)
  }
  getById(id:number | string):Observable<Peliculas>{
    return this.http.get<Peliculas>(`${this.baseUrl}/${id}`)
  }
  create(pelicula: Omit<Peliculas, 'id'>): Observable<Peliculas> {
    return this.http.post<Peliculas>(this.baseUrl,pelicula)
  }
}
