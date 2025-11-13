import { Component } from '@angular/core';
import { Film } from '../../model/film';
import { FilmService } from '../../service/film-service';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-film',
  imports: [FormsModule],
  templateUrl: './add-film.html',

})
export class AddFilm {
  film: Film = new Film();
  constructor(private fs: FilmService, private router: Router) {}
  creer() {
    if (!this.film.title || !this.film.director || !this.film.year) {
      alert('Veuillez remplir tous les champs');
      return;
    }
    this.fs.creer(this.film).subscribe(() => {
      this.router.navigate(['/films']);
    },
    (error) => {
      alert('Erreur lors de la création du film');
    });
  }
  cancel() {
    this.router.navigate(['/films']);
  }
}
