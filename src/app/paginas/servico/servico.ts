import { Component } from '@angular/core';
import { Navbar } from '../../components/header/navbar/navbar';
import { Header } from "../../components/servicosComponents/header/header";
import { P7Section } from "../../components/servicosComponents/p7-section/p7-section";
import { FormcaoSensibilizacao } from "../../components/servicosComponents/formcao-sensibilizacao/formcao-sensibilizacao";
import { IntervencaoEstruturada } from "../../components/servicosComponents/intervencao-estruturada/intervencao-estruturada";

@Component({
  selector: 'app-servico',
  imports: [Navbar, Header, P7Section, FormcaoSensibilizacao, IntervencaoEstruturada],
  templateUrl: './servico.html',
  styleUrl: './servico.css',
})
export class Servico {

}
