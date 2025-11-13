import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Film } from '../model/film';

@Injectable({
  providedIn: 'root',
})
export class FilmService {
  api: string = 'http://localhost:3000/Film';
  constructor(private http: HttpClient) {}
  getAllFilms() : Observable<Film[]> {
    return this.http.get<Film[]>(this.api);
  }
  supprimer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.api}/${id}`);
  }
  modifier(film: Film): Observable<Film> {
    return this.http.put<Film>(`${this.api}/${film.id}`, film);
  }
  creer(film: Film): Observable<Film> {
    return this.http.post<Film>(this.api, film);
  }
}
