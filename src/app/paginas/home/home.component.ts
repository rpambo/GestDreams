import { Component } from '@angular/core';
import { Navbar } from '../../components/header/navbar/navbar';
import { SectionHeader } from '../../components/header/section-header/section-header';
import { Confianca } from '../../components/confianca/confianca';
import { Footer } from "../../components/footer/footer";
import { WhatWeDoSection } from "../../components/what-we-do-section/what-we-do-section";
import { OndaSection } from "../../components/onda-section/onda-section";
import { ComoComecar } from "../../components/como-comecar/como-comecar";
import { Fazemos } from '../../components/fazemos/fazemos';
import { Founder } from "../../components/founder/founder";
import { Feq } from "../../components/feq/feq";

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, SectionHeader, Confianca, Footer, WhatWeDoSection, OndaSection, ComoComecar, Fazemos, Founder, Feq],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}