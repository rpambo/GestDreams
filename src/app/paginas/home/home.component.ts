import { Component } from '@angular/core';
import { Navbar } from '../../components/header/navbar/navbar';
import { SectionHeader } from '../../components/header/section-header/section-header';
import { WhatWeDoSection } from '../../components/what-we-do-section/what-we-do-section';
import { P7Section } from '../../components/p7-section/p7-section';
import { ImpactSection } from '../../components/impact-section/impact-section';
import { Confianca } from '../../components/confianca/confianca';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, SectionHeader, WhatWeDoSection, P7Section, ImpactSection, Confianca],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}