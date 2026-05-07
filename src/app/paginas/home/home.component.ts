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
import { Feq } from "../../components/faq/feq/feq";
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [Navbar, SectionHeader, Confianca, Footer, WhatWeDoSection, OndaSection, ComoComecar, Fazemos, Founder, Feq],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
  constructor(private meta: Meta, private titleService: Title) {}

  ngOnInit() {
    this.setMetaTags();
    this.addStructuredData();
  }

  private setMetaTags(): void {
    // Título da página
    this.titleService.setTitle('GestDreams - Saúde Mental e Qualidade de Vida no Trabalho | Angola');

    // Meta description
    this.meta.updateTag({
      name: 'description',
      content: 'A GestDreams é uma empresa angolana especializada em promover saúde mental e qualidade de vida no trabalho através de programas corporativos, treinamentos e consultoria em Luanda, Angola.'
    });

    // Keywords
    this.meta.updateTag({
      name: 'keywords',
      content: 'saúde mental Angola, qualidade de vida no trabalho, empresa Luanda, programas corporativos, treinamentos, psicologia positiva, inteligência emocional, coaching, neurociência, prevenção burnout'
    });

    // Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: 'GestDreams - Saúde Mental Corporativa em Angola' });
    this.meta.updateTag({ 
      property: 'og:description', 
      content: 'Promovemos saúde mental e bem-estar no ambiente de trabalho através de metodologias científicas e programas personalizados para empresas.' 
    });
    this.meta.updateTag({ property: 'og:image', content: 'https://gestdreams.com/assets/images/og-image.jpg' });
    this.meta.updateTag({ property: 'og:url', content: 'https://gestdreams.com' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });

    // Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: 'GestDreams - Saúde Mental no Trabalho' });
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: 'Empresa angolana líder em programas de saúde mental corporativa e qualidade de vida no trabalho.' 
    });
    this.meta.updateTag({ name: 'twitter:image', content: 'https://gestdreams.com/assets/images/twitter-card.jpg' });

    // Additional meta tags
    this.meta.updateTag({ name: 'author', content: 'GestDreams LDA' });
    this.meta.updateTag({ name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' });
    
    // Canonical URL
    this.meta.updateTag({ rel: 'canonical', href: 'https://gestdreams.com' });

    // Geo tags for Angola/Luanda
    this.meta.updateTag({ name: 'geo.region', content: 'AO-LUA' });
    this.meta.updateTag({ name: 'geo.placename', content: 'Luanda' });
    this.meta.updateTag({ name: 'geo.position', content: '-8.839988;13.289437' });
    this.meta.updateTag({ name: 'ICBM', content: '-8.839988, 13.289437' });
  }

  private addStructuredData(): void {
    // Schema.org structured data for better SEO
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      'name': 'GestDreams LDA',
      'description': 'Empresa angolana especializada em promoção de saúde mental e qualidade de vida no ambiente corporativo.',
      'url': 'https://gestdreams.com',
      'logo': 'https://gestdreams.com/assets/images/logo.png',
      'foundingDate': '2016',
      'founders': [{
        '@type': 'Person',
        'name': 'Bernardino António'
      }],
      'address': {
        '@type': 'PostalAddress',
        'streetAddress': 'Rua Comandante Gika, Nº62, adjacente ao Hotel Alvalade',
        'addressLocality': 'Luanda',
        'addressCountry': 'AO'
      },
      'contactPoint': {
        '@type': 'ContactPoint',
        'telephone': '+244-945-348-723',
        'contactType': 'customer service',
        'email': 'gestdreams@gmail.com',
        'areaServed': 'AO',
        'availableLanguage': ['Portuguese']
      },
      'sameAs': [
        'https://ondabranca.com',
        'https://bernardinoantonio.com'
      ],
      'knowsAbout': [
        'Saúde Mental no Trabalho',
        'Psicologia Positiva',
        'Inteligência Emocional',
        'Coaching Corporativo',
        'Neurociência',
        'Prevenção de Burnout',
        'Qualidade de Vida no Trabalho'
      ]
    };

    // Add script element with structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);
  }
}