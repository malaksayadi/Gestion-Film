import { Routes } from '@angular/router';
import { Films } from './films/films';
import { AddFilm } from './add/add-film/add-film';

export const routes: Routes = [
    {path : 'films', component : Films},
    {path : 'add-film', component: AddFilm},

];
