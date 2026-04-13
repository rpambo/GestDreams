import { Component } from '@angular/core';
import { HomeEmpresa } from "../../components/empresa/home-empresa/home-empresa";
import { Navbar } from "../../components/header/navbar/navbar";
import { Dados } from "../../components/empresa/dados/dados";
import { Progresso } from '../../components/empresa/progresso/progresso';

@Component({
  selector: 'app-empresa',
  imports: [HomeEmpresa, Navbar, Dados, Progresso],
  templateUrl: './empresa.html',
  styleUrl: './empresa.css',
})
export class Empresa {

}
