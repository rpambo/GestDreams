import { Component } from '@angular/core';
import { Header } from '../../components/contacto/header/header';
import { Navbar } from '../../components/header/navbar/navbar';
import { Footer } from '../../components/footer/footer';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-contacto',
  imports: [Header, Navbar, Footer],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.setMetaTags();
  }

  private setMetaTags(): void {
    // Título da página
    this.titleService.setTitle('Contacte-nos | GestDreams - Saúde Mental Corporativa em Angola');

    // Meta description
    this.meta.updateTag({
      name: 'description',
      content: 'Entre em contacto com a GestDreams para saber mais sobre nossos programas de saúde mental, treinamentos corporativos e consultoria em qualidade de vida no trabalho em Angola. Telefone: +244 945 348 723'
    });

    // Keywords
    this.meta.updateTag({
      name: 'keywords',
      content: 'contacto GestDreams, Angola, Luanda, saúde mental empresa, consultoria corporativa, treinamentos Angola, orçamento programas, informações, gestdreams@gmail.com'
    });

    // Open Graph tags
    this.meta.updateTag({ 
      property: 'og:title', 
      content: 'Contacte a GestDreams - Programas de Saúde Mental para Empresas em Angola' 
    });
    
    this.meta.updateTag({ 
      property: 'og:description', 
      content: 'Solicite informações sobre nossos programas de saúde mental corporativa e qualidade de vida no trabalho. Empresa angolana especializada em Luanda.' 
    });
    
    this.meta.updateTag({ 
      property: 'og:image', 
      content: 'https://gestdreams.com/imagens/upload/logo/logo-gestdreams-original.svg' 
    });
    
    this.meta.updateTag({ 
      property: 'og:url', 
      content: 'https://gestdreams.com/contacto' 
    });
    
    this.meta.updateTag({ 
      property: 'og:type', 
      content: 'website' 
    });

    // Twitter Card tags
    this.meta.updateTag({ 
      name: 'twitter:card', 
      content: 'summary_large_image' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:title', 
      content: 'Contacte a GestDreams | Programas de Saúde Mental Corporativa' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: 'Fale connosco para programas de saúde mental e qualidade de vida no trabalho para sua empresa em Angola.' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:image', 
      content: 'https://gestdreams.com/imagens/upload/logo/logo-gestdreams-original.svg' 
    });

    // Canonical URL
    this.meta.updateTag({ 
      rel: 'canonical', 
      href: 'https://gestdreams.com/contacto' 
    });

    // Additional meta tags
    this.meta.updateTag({ 
      name: 'author', 
      content: 'GestDreams LDA' 
    });
    
    this.meta.updateTag({ 
      name: 'robots', 
      content: 'index, follow' 
    });

    // Contact information meta tags
    this.meta.updateTag({ 
      name: 'contact:phone', 
      content: '+244 945 348 723' 
    });
    
    this.meta.updateTag({ 
      name: 'contact:email', 
      content: 'gestdreams@gmail.com' 
    });
    
    this.meta.updateTag({ 
      name: 'contact:address', 
      content: 'Rua Comandante Gika, Nº62, adjacente ao Hotel Alvalade, Luanda, Angola' 
    });

    // Geo tags for Angola/Luanda
    this.meta.updateTag({ 
      name: 'geo.region', 
      content: 'AO-LUA' 
    });
    
    this.meta.updateTag({ 
      name: 'geo.placename', 
      content: 'Luanda' 
    });
    
    this.meta.updateTag({ 
      name: 'ICBM', 
      content: '-8.839988, 13.289437' 
    });
  }
}
