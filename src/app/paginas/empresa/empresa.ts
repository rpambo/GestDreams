import { Component } from '@angular/core';
import { HomeEmpresa } from "../../components/empresa/home-empresa/home-empresa";
import { Navbar } from "../../components/header/navbar/navbar";
import { Dados } from "../../components/empresa/dados/dados";
import { Progresso } from '../../components/empresa/progresso/progresso';
import { Founder } from '../../components/empresa/founder/founder';
import { Footer } from '../../components/footer/footer';
import { EmpresaCallInA } from '../../components/empresa/empresa-call-in-a/empresa-call-in-a';

@Component({
  selector: 'app-empresa',
  imports: [HomeEmpresa, Navbar, Dados, Progresso, Founder, Footer, EmpresaCallInA],
  templateUrl: './empresa.html',
  styleUrl: './empresa.css',
})
export class Empresa {

}
