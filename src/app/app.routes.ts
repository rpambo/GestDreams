import { Routes } from '@angular/router';
import { HomeComponent } from './paginas/home/home.component';
import { AboutUs } from './paginas/about-us/about-us';
import { Empresa } from './paginas/empresa/empresa';
import { Contacto } from './paginas/contacto/contacto';
import { NotFoundComponent } from './paginas/not-found/not-found';
import { Termos } from './paginas/termos/termos';
import { PoliticaDePrivacidade } from './paginas/politica-de-privacidade/politica-de-privacidade';
import { Faq } from './paginas/faq/faq';
import { CanalDEEtica } from './paginas/canal-deetica/canal-deetica';

export const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'sobre-a-gestdreans', component: AboutUs },
    { path: 'para-empresas', component: Empresa },
    { path: 'contacto', component: Contacto },
    { path: 'termos-de-uso', component: Termos }, 
    { path: 'politica-de-privacidade', component: PoliticaDePrivacidade },
    { path: 'perguntas-frenquentes', component: Faq }, 
    { path: 'sugestoes-e-reclamacoes', component: CanalDEEtica }, 

    { path: '404', component: NotFoundComponent },
    { path: '**', redirectTo: '404' }
];