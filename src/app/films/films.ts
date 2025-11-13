import { Component, OnInit } from '@angular/core';
import { FilmService } from '../service/film-service';
import { Film } from '../model/film';

@Component({
  selector: 'app-films',
  imports: [],
  templateUrl: './films.html',
})
export class Films implements OnInit {
  TFilms!: Film[];
  constructor(private filmService: FilmService) {}
  getFilms() {
    this.filmService.getAllFilms().subscribe((data) => {
      this.TFilms = data;
    });
  }
  ngOnInit(): void {
    this.getFilms();
  }
  supprimer(id: number) {
    if (confirm('Voulez-vous vraiment supprimer ce film ?')) {
      this.filmService.supprimer(id).subscribe(() => {
        this.getFilms();
      });
    }
  }
  modifier(film: Film) {
    const nouveauTitre = prompt('Entrez le nouveau titre du film :', film.title);
    if (nouveauTitre !== null && nouveauTitre.trim() !== '') {
      const filmModifie = { ...film, title: nouveauTitre.trim() };
      this.filmService.modifier(filmModifie).subscribe(() => {
        this.getFilms();
      });
    }
  }
  
}
