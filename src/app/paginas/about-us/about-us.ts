import { Component } from '@angular/core';
import { Navbar } from "../../components/header/navbar/navbar";
import { Header } from "../../components/aboutComponente/header/header";
import { MissaoValoresVisao } from '../../components/aboutComponente/missao-valores-visao/missao-valores-visao';
import { Footer } from "../../components/footer/footer";
import { Confianca } from "../../components/confianca/confianca";

@Component({
  selector: 'app-about-us',
  imports: [Navbar, Header, MissaoValoresVisao, Footer, Confianca],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {

}
