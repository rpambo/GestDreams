import { Component } from '@angular/core';
import { Footer } from "../../components/footer/footer";
import { Navbar } from "../../components/header/navbar/navbar";
import { Sugestao } from "../../components/sugestao-e-reclamacao/sugestao/sugestao";
import { Reclamacao } from "../../components/sugestao-e-reclamacao/reclamacao/reclamacao";
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-canal-deetica',
  imports: [Footer, Navbar, Sugestao, Reclamacao],
  templateUrl: './canal-deetica.html',
  styleUrl: './canal-deetica.css',
})
export class CanalDEEtica {
  constructor(
  private meta: Meta,
  private titleService: Title
) {}

ngOnInit(): void {
  this.setMetaTags();
}

private setMetaTags(): void {

  // Título
  this.titleService.setTitle('Sugestões e Reclamações | GestDreams');

  // Description
  this.meta.updateTag({
    name: 'description',
    content: 'Envie suas sugestões, elogios ou reclamações à GestDreams. Valorizamos sua opinião para melhorar nossos serviços de saúde mental e produtividade em Angola.'
  });

  // Keywords (sem exagero)
  this.meta.updateTag({
    name: 'keywords',
    content: 'feedback GestDreams, sugestões Angola, reclamações empresa, contacto cliente, saúde mental feedback Luanda'
  });

  // Open Graph
  this.meta.updateTag({
    property: 'og:title',
    content: 'Sugestões e Reclamações | GestDreams'
  });

  this.meta.updateTag({
    property: 'og:description',
    content: 'Partilhe sua experiência com a GestDreams. Sua opinião ajuda-nos a melhorar nossos serviços.'
  });

  this.meta.updateTag({
    property: 'og:image',
    content: 'https://gestdreams.com/imagens/upload/logo/logo-gestdreams-original.svg'
  });

  this.meta.updateTag({
    property: 'og:url',
    content: 'https://gestdreams.com/sugestoes-e-reclamacoes'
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
    content: 'Sugestões e Reclamações | GestDreams'
  });

  this.meta.updateTag({
    name: 'twitter:description',
    content: 'Envie seu feedback e ajude-nos a melhorar nossos serviços de saúde mental.'
  });

  this.meta.updateTag({
    name: 'twitter:image',
    content: 'https://gestdreams.com/imagens/upload/logo/logo-gestdreams-original.svg'
  });

  // ⚠️ Canonical (corrigido, porque antes estava errado)
  const link: HTMLLinkElement = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', 'https://gestdreams.com/sugestoes-e-reclamacoes');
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
    content: 'feedback'
  });

  this.meta.updateTag({
    name: 'content:audience',
    content: 'clientes e público geral'
  });
}
}
