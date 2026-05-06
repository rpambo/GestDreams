import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Footer } from "../../components/footer/footer";
import { Navbar } from "../../components/header/navbar/navbar";

@Component({
  selector: 'app-politica-de-privacidade',
  imports: [Footer, Navbar],
  templateUrl: './politica-de-privacidade.html',
  styleUrl: './politica-de-privacidade.css',
})
export class PoliticaDePrivacidade {
  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.setMetaTags();
  }

  private setMetaTags(): void {
    // Título da página
    this.titleService.setTitle('Política de Cookies | GestDreams - Saúde Mental Corporativa');

    // Meta description
    this.meta.updateTag({
      name: 'description',
      content: 'Política de Cookies da GestDreams. Saiba como utilizamos cookies para melhorar sua experiência no nosso site. Conheça os tipos de cookies e como gerir suas preferências.'
    });

    // Keywords
    this.meta.updateTag({
      name: 'keywords',
      content: 'política de cookies GestDreams, cookies Angola, privacidade dados, RGPD Angola, consentimento cookies, gestão cookies, segurança dados'
    });

    // Open Graph tags
    this.meta.updateTag({ 
      property: 'og:title', 
      content: 'Política de Cookies - GestDreams' 
    });
    
    this.meta.updateTag({ 
      property: 'og:description', 
      content: 'Informações sobre a utilização de cookies no site da GestDreams e como gerir suas preferências de privacidade.' 
    });
    
    this.meta.updateTag({ 
      property: 'og:image', 
      content: 'https://gestdreams.com/imagens/upload/logo/logo-gestdreams-original.svg' 
    });
    
    this.meta.updateTag({ 
      property: 'og:url', 
      content: 'https://gestdreams.com/politica-cookies' 
    });
    
    this.meta.updateTag({ 
      property: 'og:type', 
      content: 'website' 
    });

    // Twitter Card tags
    this.meta.updateTag({ 
      name: 'twitter:card', 
      content: 'summary' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:title', 
      content: 'Política de Cookies - GestDreams' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: 'Informações sobre cookies e privacidade no site da GestDreams' 
    });

    // Canonical URL
    this.meta.updateTag({ 
      rel: 'canonical', 
      href: 'https://gestdreams.com/politica-cookies' 
    });

    // Additional meta tags
    this.meta.updateTag({ 
      name: 'author', 
      content: 'GestDreams LDA' 
    });
    
    this.meta.updateTag({ 
      name: 'robots', 
      content: 'noindex, follow' // Geralmente políticas não são indexadas
    });
  }
}
