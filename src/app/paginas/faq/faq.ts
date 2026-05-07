import { Component } from '@angular/core';
import { Footer } from "../../components/footer/footer";
import { Navbar } from "../../components/header/navbar/navbar";
import { FaqEmpresa } from '../../components/faq/faq-empresa/faq-empresa';
import { FaqIndividuo } from "../../components/faq/faq-individuo/faq-individuo";
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-faq',
  imports: [Footer, Navbar, FaqEmpresa, FaqIndividuo],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  constructor(
  private meta: Meta,
  private titleService: Title
) {}

ngOnInit(): void {
  this.setMetaTags();
}

private setMetaTags(): void {

  // Título
  this.titleService.setTitle('Perguntas Frequentes | GestDreams');

  // Description
  this.meta.updateTag({
    name: 'description',
    content: 'Tire suas dúvidas sobre saúde mental, produtividade e os programas da GestDreams. Informações claras para empresas e indivíduos em Angola.'
  });

  // Keywords (sem exagero de spam)
  this.meta.updateTag({
    name: 'keywords',
    content: 'FAQ saúde mental Angola, dúvidas produtividade, GestDreams perguntas frequentes, bem-estar no trabalho, saúde mental Luanda'
  });

  // Open Graph
  this.meta.updateTag({
    property: 'og:title',
    content: 'Perguntas Frequentes | GestDreams'
  });

  this.meta.updateTag({
    property: 'og:description',
    content: 'Encontre respostas sobre saúde mental, produtividade e nossos programas para empresas e indivíduos.'
  });

  this.meta.updateTag({
    property: 'og:image',
    content: 'https://gestdreams.com/imagens/upload/faq/og-faq.jpg'
  });

  this.meta.updateTag({
    property: 'og:url',
    content: 'https://gestdreams.com/perguntas-frenquentes'
  });

  this.meta.updateTag({
    property: 'og:type',
    content: 'website'
  });

  // Twitter
  this.meta.updateTag({
    name: 'twitter:card',
    content: 'summary_large_image'
  });

  this.meta.updateTag({
    name: 'twitter:title',
    content: 'Perguntas Frequentes | GestDreams'
  });

  this.meta.updateTag({
    name: 'twitter:description',
    content: 'Dúvidas sobre saúde mental e produtividade? Veja as respostas da GestDreams.'
  });

  this.meta.updateTag({
    name: 'twitter:image',
    content: 'https://gestdreams.com/imagens/upload/faq/twitter-faq.jpg'
  });

  // ⚠️ Canonical NÃO é meta comum
  // Angular não trata bem isso com Meta, então faz assim:
  const link: HTMLLinkElement = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', 'https://gestdreams.com/perguntas-frequentes');
  document.head.appendChild(link);

  // Extras
  this.meta.updateTag({
    name: 'author',
    content: 'GestDreams LDA'
  });

  this.meta.updateTag({
    name: 'robots',
    content: 'index, follow'
  });

  // Contexto da página
  this.meta.updateTag({
    name: 'page:type',
    content: 'faq'
  });

  this.meta.updateTag({
    name: 'content:audience',
    content: 'empresas e indivíduos'
  });
}
}
