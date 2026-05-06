import { Component } from '@angular/core';
import { Footer } from "../../components/footer/footer";
import { Navbar } from "../../components/header/navbar/navbar";
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-termos',
  imports: [Footer, Navbar],
  templateUrl: './termos.html',
  styleUrl: './termos.css',
})
export class Termos {
  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.setMetaTags();
  }

  private setMetaTags(): void {
    // Título da página
    this.titleService.setTitle('Termos de Uso | GestDreams - Saúde Mental Corporativa');

    // Meta description
    this.meta.updateTag({
      name: 'description',
      content: 'Termos de Uso do site da GestDreams. Conheça as condições de utilização dos nossos serviços, informações sobre propriedade intelectual e responsabilidades do usuário.'
    });

    // Keywords
    this.meta.updateTag({
      name: 'keywords',
      content: 'termos de uso GestDreams, condições utilização site, propriedade intelectual Angola, direitos autorais, responsabilidade usuário, aceitação termos'
    });

    // Open Graph tags
    this.meta.updateTag({ 
      property: 'og:title', 
      content: 'Termos de Uso - GestDreams' 
    });
    
    this.meta.updateTag({ 
      property: 'og:description', 
      content: 'Consulte os Termos de Uso do site da GestDreams para informações sobre condições de utilização e responsabilidades.' 
    });
    
    this.meta.updateTag({ 
      property: 'og:image', 
      content: 'https://gestdreams.com/imagens/upload/logo/logo-gestdreams-original.svg' 
    });
    
    this.meta.updateTag({ 
      property: 'og:url', 
      content: 'https://gestdreams.com/termos-de-uso' 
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
      content: 'Termos de Uso - GestDreams' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: 'Condições de utilização do site e serviços da GestDreams' 
    });

    // Canonical URL
    this.meta.updateTag({ 
      rel: 'canonical', 
      href: 'https://gestdreams.com/termos-de-uso' 
    });

    // Additional meta tags
    this.meta.updateTag({ 
      name: 'author', 
      content: 'GestDreams LDA' 
    });
    
    this.meta.updateTag({ 
      name: 'robots', 
      content: 'noindex, follow' // Termos geralmente não são indexados
    });
  }
}
