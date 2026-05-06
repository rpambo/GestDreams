import { Component } from '@angular/core';
import { HomeEmpresa } from "../../components/empresa/home-empresa/home-empresa";
import { Navbar } from "../../components/header/navbar/navbar";
import { Dados } from "../../components/empresa/dados/dados";
import { Progresso } from '../../components/empresa/progresso/progresso';
import { Founder } from '../../components/empresa/founder/founder';
import { Footer } from '../../components/footer/footer';
import { EmpresaCallInA } from '../../components/empresa/empresa-call-in-a/empresa-call-in-a';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-empresa',
  imports: [HomeEmpresa, Navbar, Dados, Progresso, Founder, Footer, EmpresaCallInA],
  templateUrl: './empresa.html',
  styleUrl: './empresa.css',
})
export class Empresa {
  constructor(
    private meta: Meta,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.setMetaTags();
  }

  private setMetaTags(): void {
    // Título da página
    this.titleService.setTitle('Para empresas | GestDreams - Soluções Corporativas');

    // Meta description
    this.meta.updateTag({
      name: 'description',
      content: 'Conheça os programas de saúde mental da GestDreams para empresas: palestras, workshops, treinamentos, mentoria para gestores e ginástica laboral. Soluções personalizadas para Angola.'
    });

    // Keywords
    this.meta.updateTag({
      name: 'keywords',
      content: 'programas saúde mental Angola, workshops stress, treinamentos corporativos, mentoria gestores, ginástica laboral Luanda, palestras bem-estar, programas empresa, saúde mental corporativa'
    });

    // Open Graph tags
    this.meta.updateTag({ 
      property: 'og:title', 
      content: 'Para empresas | GestDreams - Soluções Corporativas' 
    });
    
    this.meta.updateTag({ 
      property: 'og:description', 
      content: 'Programas completos de saúde mental para empresas: desde palestras até mentoria para gestores. Soluções personalizadas para o contexto angolano.' 
    });
    
    this.meta.updateTag({ 
      property: 'og:image', 
      content: 'https://gestdreams.com/imagens/upload/programas/og-programas.jpg' 
    });
    
    this.meta.updateTag({ 
      property: 'og:url', 
      content: 'https://gestdreams.com/programas' 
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
      content: 'Para empresas | GestDreams - Soluções Corporativas' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:description', 
      content: 'Descubra nossos programas corporativos de saúde mental e bem-estar no trabalho em Angola' 
    });
    
    this.meta.updateTag({ 
      name: 'twitter:image', 
      content: 'https://gestdreams.com/imagens/upload/programas/twitter-programas.jpg' 
    });

    // Canonical URL
    this.meta.updateTag({ 
      rel: 'canonical', 
      href: 'https://gestdreams.com/programas' 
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

    // Program-specific meta tags
    this.meta.updateTag({ 
      name: 'program:type', 
      content: 'corporate mental health' 
    });
    
    this.meta.updateTag({ 
      name: 'program:location', 
      content: 'Angola, Luanda' 
    });
  }
}
