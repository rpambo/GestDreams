import { Routes } from '@angular/router';
import { HomeComponent } from './paginas/home/home.component';
import { AboutUs } from './paginas/about-us/about-us';
import { Servico } from './paginas/servico/servico';
import { Empresa } from './paginas/empresa/empresa';
import { Contacto } from './paginas/contacto/contacto';
import { Palestra } from './paginas/palestra/palestra';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: 'home', component: HomeComponent },
    { path: 'sobre-a-gestdreans', component: AboutUs },
    { path: 'Servicos', component: Servico },
    { path: 'empresa', component: Empresa },
    { path: 'contacto', component: Contacto },
    { path: 'palestras-e-workshop', component: Palestra}
];