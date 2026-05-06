import { Component } from '@angular/core';
import { Navbar } from "../../components/header/navbar/navbar";
import { Header } from "../../components/aboutComponente/header/header";
import { MissaoValoresVisao } from '../../components/aboutComponente/missao-valores-visao/missao-valores-visao';
import { Footer } from "../../components/footer/footer";
import { Confianca } from "../../components/confianca/confianca";
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-about-us',
  imports: [Navbar, Header, MissaoValoresVisao, Footer, Confianca],
  templateUrl: './about-us.html',
  styleUrl: './about-us.css',
})
export class AboutUs {
  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.setMetaTags();
  }

  private setMetaTags(): void {
    // Título da página
    this.titleService.setTitle('Sobre a GestDreams | Saúde Mental Corporativa em Angola');

    // Meta description
    this.meta.updateTag({
      name: 'description',
      content: 'Conheça a GestDreams: empresa angolana fundada em 1916, especializada em promover saúde mental e qualidade de vida no trabalho através de Medicina do Trabalho, Psicologia Positiva e Neurociência.'
    });

    // Keywords
    this.meta.updateTag({
      name: 'keywords',
      content: 'sobre GestDreams, história empresa Angola, missão visão valores, empresa saúde mental Luanda, fundador Bernardino António, NIF 5484033870, empresa fundada 1916'
    });

    // Open Graph tags
    this.meta.updateTag({ 
      property: 'og:title', 
      content: 'Sobre a GestDreams - Empresa de Saúde Mental Corporativa' 
    });
    
    this.meta.updateTag({ 
      property: 'og:description', 
      content: 'Desde 1916 promovendo saúde mental e bem-estar no ambiente de trabalho em Angola. Conheça nossa história, missão e valores.' 
    });
    
    this.meta.updateTag({ 
      property: 'og:image', 
      content: 'https://gestdreams.com/imagens/upload/sobre/og-sobre.jpg' 
    });
    
    this.meta.updateTag({ 
      property: 'og:url', 
      content: 'https://gestdreams.com/sobre' 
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
      content: 'Sobre a GestDreams - Empresa Angolana' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: 'Conheça a história e missão da GestDreams, empresa angolana de saúde mental corporativa desde 1916' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:image', 
      content: 'https://gestdreams.com/imagens/upload/sobre/twitter-sobre.jpg' 
    });

    // Canonical URL
    this.meta.updateTag({ 
      rel: 'canonical', 
      href: 'https://gestdreams.com/sobre' 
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

    // Business information meta tags
    this.meta.updateTag({ 
      name: 'business:name', 
      content: 'GestDreams LDA' 
    });
    
    this.meta.updateTag({ 
      name: 'business:foundation', 
      content: '1916' 
    });
    
    this.meta.updateTag({ 
      name: 'business:nif', 
      content: '5484033870' 
    });
    
    this.meta.updateTag({ 
      name: 'business:address', 
      content: 'Rua Comandante Gika, Nº62, adjacente ao Hotel Alvalade, Luanda, Angola' 
    });

    // Founder information
    this.meta.updateTag({ 
      name: 'founder:name', 
      content: 'Bernardino António' 
    });
  }
}
