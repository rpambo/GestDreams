import { Component } from '@angular/core';
import { Header } from '../../components/contacto/header/header';
import { Navbar } from '../../components/header/navbar/navbar';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-contacto',
  imports: [Header, Navbar, Footer],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {

}
