import { Component } from '@angular/core';
import { Navbar } from '../../components/header/navbar/navbar';
import { Header } from '../../components/palestra-e-workshop/header/header';
import { Footer } from '../../components/footer/footer';

@Component({
  selector: 'app-palestra',
  imports: [Navbar, Header, Footer],
  templateUrl: './palestra.html',
  styleUrl: './palestra.css',
})
export class Palestra {

}
